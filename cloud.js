// HaulBook cloud: Firebase sign-in, auto backup, friends (read-only), trades.
// Loaded only on the website build. All access rules live on the server (firestore.rules).
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, signOut } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js';
import { initializeFirestore, persistentLocalCache, persistentSingleTabManager, doc, getDoc, setDoc, deleteDoc, updateDoc, addDoc, collection, query, where, onSnapshot, serverTimestamp } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js';

const app = initializeApp(window.HB_FIREBASE);
const auth = getAuth(app);
let db;
try { db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentSingleTabManager() }) }); }
catch (e) { db = initializeFirestore(app, {}); }

const C = {
  user: null, member: null, ready: false, members: [], cols: {}, pics: {}, trades: [],
  listeners: [], on(fn) { this.listeners.push(fn); }, emit(what) { this.listeners.forEach(f => { try { f(what); } catch (e) { console.error(e); } }); }
};
let unsubs = [];
const stop = () => { unsubs.forEach(u => u()); unsubs = []; };
const errText = e => {
  const c = (e && e.code) || '';
  return c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found') ? 'Email or password is wrong.'
    : c.includes('email-already-in-use') ? 'That email already has an account. Use Sign In.'
    : c.includes('weak-password') ? 'Password needs at least 6 characters.'
    : c.includes('invalid-email') ? 'That email doesn’t look right.'
    : c.includes('too-many-requests') ? 'Too many tries. Wait a minute and try again.'
    : c.includes('network') ? 'No connection. Try again when you’re online.'
    : c.includes('permission-denied') ? 'That group code is wrong. Ask Shaun for it.'
    : 'Something went wrong. Try again.';
};

C.signIn = async (email, pass) => { try { await signInWithEmailAndPassword(auth, email.trim(), pass); return null; } catch (e) { return errText(e); } };
C.signUp = async (name, email, pass, code) => {
  let cred;
  try { cred = await createUserWithEmailAndPassword(auth, email.trim(), pass); } catch (e) { return errText(e); }
  try { await setDoc(doc(db, 'members', cred.user.uid), { name: name.trim().slice(0, 30), code: code.trim().toUpperCase(), t: Date.now() }); C.member = { name: name.trim() }; return null; }
  catch (e) { try { await cred.user.delete(); } catch (x) {} return errText(e); }
};
C.reset = async email => { try { await sendPasswordResetEmail(auth, email.trim()); return null; } catch (e) { return errText(e); } };
C.signOut = async () => { stop(); await signOut(auth); };

// your collection: one document, written a moment after each change
let lastJSON = '', wT = null;
C.saveCol = (S) => {
  if (!C.user || !C.member) return;
  const body = { name: C.member.name, owned: {}, want: S.want, custom: S.custom, pics: {}, n: 0, theme: S.theme || '' };
  body.x = {}; body.wantx = S.wantx || {};
  for (const [id, o] of Object.entries(S.owned)) {
    body.owned[id] = [o.q, o.cond === 'loose' ? 1 : 0, o.t, o.tr ? 1 : 0]; body.n += o.q;
    const x = {}; for (const k of ['paid', 'worth', 'where', 'bought', 'bin', 'note']) if (o[k] != null && o[k] !== '') x[k] = o[k];
    if (Object.keys(x).length) body.x[id] = x;
  }
  for (const id of Object.keys(S.pics)) if (S.pics[id]) body.pics[id] = 1;
  const j = JSON.stringify(body); if (j === lastJSON) return;
  clearTimeout(wT); C.state = 'saving'; C.emit('sync');
  wT = setTimeout(async () => {
    const t = Date.now(); C.lastT = t;
    try { await setDoc(doc(db, 'cols', C.user.uid), { ...body, t, dev: window.HB_DEV || '' }); lastJSON = j; C.state = 'synced'; }
    catch (e) { C.state = 'error'; }
    C.emit('sync');
  }, 700);
};
C.fromDoc = d => {
  const owned = {};
  const xs = (d && d.x) || {};
  for (const [id, a] of Object.entries((d && d.owned) || {})) owned[id] = { q: a[0] || 1, cond: a[1] ? 'loose' : 'carded', t: a[2] || Date.now(), ...(a[3] ? { tr: 1 } : {}), ...(xs[id] || {}) };
  return { owned, want: (d && d.want) || {}, custom: (d && d.custom) || {}, pics: (d && d.pics) || {}, wantx: (d && d.wantx) || {}, theme: (d && d.theme) || '' };
};
C.putPic = async (carId, dataUrl) => { await setDoc(doc(db, 'pics', C.user.uid + '_' + carId), { uid: C.user.uid, car: carId, d: dataUrl, t: Date.now() }); C.pics[C.user.uid + '_' + carId] = dataUrl; };
C.delPic = async carId => { delete C.pics[C.user.uid + '_' + carId]; try { await deleteDoc(doc(db, 'pics', C.user.uid + '_' + carId)); } catch (e) {} };
const picWait = {};
C.getPic = (uid, carId) => {
  const k = uid + '_' + carId; if (k in C.pics) return C.pics[k];
  if (!picWait[k]) picWait[k] = getDoc(doc(db, 'pics', k)).then(s => { C.pics[k] = s.exists() ? s.data().d : ''; C.emit('pics'); }).catch(() => { C.pics[k] = ''; });
  return '';
};

// trades
C.propose = async (to, give, get, note) => {
  const m = C.members.find(x => x.uid === to);
  await addDoc(collection(db, 'trades'), { from: C.user.uid, to, fromName: C.member.name, toName: m ? m.name : '', give, get, note: (note || '').slice(0, 200), status: 'open', appliedFrom: false, appliedTo: false, t: Date.now() });
};
C.answer = (tid, status) => updateDoc(doc(db, 'trades', tid), { status, ...(status === 'accepted' ? { appliedTo: true } : {}), t2: Date.now() });
C.cancel = tid => updateDoc(doc(db, 'trades', tid), { status: 'cancelled', t2: Date.now() });
C.markApplied = tid => updateDoc(doc(db, 'trades', tid), { appliedFrom: true, t2: Date.now() });

onAuthStateChanged(auth, async user => {
  stop(); C.user = user; C.member = null; C.members = []; C.cols = {}; C.trades = []; lastJSON = '';
  if (!user) { C.ready = true; C.emit('auth'); return; }
  try { const m = await getDoc(doc(db, 'members', user.uid)); C.member = m.exists() ? m.data() : null; } catch (e) { C.member = null; }
  C.ready = true; C.emit('auth');
  if (!C.member) return;
  const mine = await getDoc(doc(db, 'cols', user.uid)).catch(() => null);
  C.emit({ first: mine && mine.exists() ? mine.data() : null });
  unsubs.push(onSnapshot(collection(db, 'members'), s => { C.members = s.docs.map(d => ({ uid: d.id, name: d.data().name })); C.emit('members'); }, () => {}));
  unsubs.push(onSnapshot(collection(db, 'cols'), s => { s.docChanges().forEach(ch => { if (ch.type === 'removed') delete C.cols[ch.doc.id]; else C.cols[ch.doc.id] = ch.doc.data(); }); C.emit('cols'); }, () => {}));
  const tq = [];
  const merge = () => { const all = {}; tq.forEach(list => list.forEach(t => all[t.id] = t)); C.trades = Object.values(all).sort((a, b) => b.t - a.t); C.emit('trades'); };
  [['from', 0], ['to', 1]].forEach(([f, k]) => unsubs.push(onSnapshot(query(collection(db, 'trades'), where(f, '==', user.uid)), s => { tq[k] = s.docs.map(d => ({ id: d.id, ...d.data() })); merge(); }, () => {})));
});

window.HBC = C;
window.dispatchEvent(new Event('hbc-ready'));
