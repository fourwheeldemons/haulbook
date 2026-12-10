/* HaulBook v3 prototype */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const APP = $('#app');

/* ---------- icons (stroke style, SF-like weights) ---------- */
const I = {
  chev: '<svg class="chev" viewBox="0 0 8 13"><path d="M1.5 1.5 6.5 6.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back: '<svg viewBox="0 0 13 21"><path d="M11 2 2.5 10.5 11 19" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  plus: '<svg viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  minus: '<svg viewBox="0 0 16 16"><path d="M2 8h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 16 16"><path class="ck" d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  x: '<svg viewBox="0 0 12 12"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  search: '<svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="5.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m11 11 3.6 3.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20.3s-7.8-4.6-7.8-10.4A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.8 2.5c0 5.8-7.8 10.4-7.8 10.4Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
  heartf: '<svg viewBox="0 0 24 24"><path d="M12 20.3s-7.8-4.6-7.8-10.4A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.8 2.5c0 5.8-7.8 10.4-7.8 10.4Z" fill="currentColor"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M12 3.5v11M8 7l4-4 4 4M6 11H5v9h14v-9h-1" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  flash: '<svg viewBox="0 0 16 16"><path d="M9 1 3 9h4l-1 6 6-8H8l1-6Z" fill="currentColor"/></svg>',
  info: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 9v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="10" cy="6.2" r="1.1" fill="currentColor"/></svg>',
  swap: '<svg viewBox="0 0 24 24"><path d="M7 4 3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  car: '<svg viewBox="0 0 48 48"><path d="M8 30h32M11 30l4-9c.7-1.4 2-2.2 3.5-2.2h10.3c1.4 0 2.7.7 3.4 1.9L38 30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15" cy="32" r="3.2" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="33" cy="32" r="3.2" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
  tab: {
    collection: on => `<svg viewBox="0 0 28 26"><rect x="3" y="5" width="22" height="16" rx="3.5" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"/><path d="M3 10.5h22" stroke="${on ? 'var(--bg2)' : 'currentColor'}" stroke-width="1.8"/><path d="M8 15.5h5" stroke="${on ? 'var(--bg2)' : 'currentColor'}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    catalog: on => `<svg viewBox="0 0 28 26"><rect x="3.5" y="3.5" width="9" height="9" rx="2.4" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"/><rect x="15.5" y="3.5" width="9" height="9" rx="2.4" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"/><rect x="3.5" y="15.5" width="9" height="9" rx="2.4" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"/><rect x="15.5" y="15.5" width="9" height="9" rx="2.4" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"/></svg>`,
    scan: () => `<svg viewBox="0 0 24 24"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8 9v6M11 9v6M13.5 9v6M16 9v6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    hunt: on => `<svg viewBox="0 0 28 26"><circle cx="12.5" cy="11.5" r="7.5" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"/><path d="m18.2 17.2 5.3 5.3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>${on ? '<path d="M12.5 8v7M9 11.5h7" stroke="var(--bg2)" stroke-width="1.8" stroke-linecap="round"/>' : ''}</svg>`,
    checklist: on => `<svg viewBox="0 0 28 26"><rect x="5" y="3" width="18" height="21" rx="3.5" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"/><path d="m9.5 10 2 2 3.5-4M9.5 17.5h9" fill="none" stroke="${on ? 'var(--bg2)' : 'currentColor'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    trade: on => `<svg viewBox="0 0 28 26"><circle cx="9.5" cy="8.5" r="3.6" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"/><circle cx="19.5" cy="8.5" r="3.6" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"/><path d="M3 21.5c.5-3.8 3.2-6 6.5-6s6 2.2 6.5 6M13.5 16.6c1.3-.8 3.4-1.1 6-1.1 3.3 0 6 2.2 6.5 6" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`
  }
};

/* ---------- lines ---------- */
const LINES = [
  { id: 'Mainline', short: 'Mainline', blurb: 'The basic $1 cars on every peg. 250 a year.', alias: 'mainline main line basic basics', prem: false },
  { id: 'Boulevard', short: 'Boulevard', blurb: 'Premium singles: metal base, Real Riders.', alias: 'boulevard blvd bvd premium', prem: true },
  { id: 'Car Culture', short: 'Car Culture', blurb: 'Themed premium sets of five.', alias: 'car culture cc premium', prem: true },
  { id: 'Team Transport', short: 'Team Transport', blurb: 'A premium car with its hauler.', alias: 'team transport tt hauler transporter premium car culture', prem: true },
  { id: 'Pop Culture', short: 'Pop Culture', blurb: 'Movies, shows and games, in premium.', alias: 'pop culture premium movie', prem: true },
  { id: 'Red Line Club', short: 'RLC', blurb: 'Collector club exclusives. Spectraflame, limited runs.', alias: 'red line club rlc hwc redline collectors exclusive', prem: true },
  { id: 'Fast & Furious Premium', short: 'Fast & Furious', blurb: 'Premium cars from the films.', alias: 'fast and furious ff fnf f f premium movie', prem: true }
];
const LINE = Object.fromEntries(LINES.map(l => [l.id, l]));
LINE.Other = { id: 'Other', short: 'Other lines', blurb: '5-packs, multipacks, sets, specials and every other series.', alias: 'other lines multipack multi pack 5 pack five pack set special custom mine my cars', prem: false };
const LINEOPTS = [...LINES.map(l => l.id), 'Other'];
const FLAGWORDS = { TH: 'th treasure hunt', STH: 'sth th super treasure hunt treasure hunt super', NM: 'nm new model new casting', TG: 'target exclusive tg', WM: 'walmart exclusive wm', KR: 'kroger exclusive kr', DT: 'dollar tree exclusive dt', DG: 'dollar general exclusive dg', WG: 'walgreens exclusive wg' };
const FLAGNAME = { TH: 'Treasure Hunt', STH: 'Super Treasure Hunt', NM: 'New model', TG: 'Target exclusive', WM: 'Walmart exclusive', KR: 'Kroger exclusive', DT: 'Dollar Tree exclusive', DG: 'Dollar General exclusive', WG: 'Walgreens exclusive' };
const JDM = /\b(nissan|datsun|toyota|honda|acura|mazda|subaru|mitsubishi|lexus|infiniti|nismo|skyline|silvia|supra|celica|corolla|civic|nsx|miata|mx-5|rx-7|gt-r|lancer|wrx|ae86|fairlady|240z|integra|s2000|levin|trueno|suzuki|daihatsu|isuzu)\b/i;
const EURO = /\b(porsche|bmw|mercedes|audi|volkswagen|vw|lamborghini|lancia|alfa romeo|fiat|renault|peugeot|volvo|saab|mini|jaguar|land rover|aston martin|mclaren|bugatti|koenigsegg|pagani|lotus|maserati|bentley|rolls|opel|citro[eë]n|alpine|abarth|ferrari|rimac|polestar|mg|triumph|morris|austin)\b/i;
const USMAKE = /\b(chevy|chevrolet|ford|dodge|plymouth|pontiac|buick|oldsmobile|amc|mercury|shelby|camaro|chevelle|nova|impala|mustang|charger|challenger|cuda|barracuda|gto|firebird|torino|corvette|el camino|road runner|super bee|coronet|cutlass|gsx|olds)\b/i;
const MAKEALIAS = [[/volkswagen|\bvw\b/i, 'vw volkswagen'], [/chevrolet|chevy|camaro|corvette|impala|chevelle|el camino|nova\b/i, 'chevy chevrolet'], [/lamborghini/i, 'lambo'], [/mercedes/i, 'benz merc'], [/porsche/i, 'p car'], [/mitsubishi/i, 'mitsu'], [/nissan|datsun/i, 'nissan datsun'], [/toyota/i, 'yota']];
const SWATCH = [['#1F3A5F', '#0E1B2E'], ['#7A1F2B', '#350B12'], ['#2F4F3A', '#12221A'], ['#4B3A86', '#1F1640'], ['#8A5A1F', '#3B240A'], ['#1E5B66', '#0B282E'], ['#3D3D44', '#141417'], ['#8C2F1B', '#3A1209'], ['#1E5B46', '#0A271E'], ['#5E2C5E', '#280F28'], ['#6B5A16', '#2C2408'], ['#23395B', '#0D1626'], ['#9A3B10', '#401404'], ['#355E3B', '#132616']];

/* ---------- data ---------- */
let CARS = [], BYID = {}, PHOTOS = { cast: {}, scene: null }, SERIES = [], SERIESMAP = {}, RAW = null, WIKI = {}, OTD = {};
const KEY = 'hb3-state';
let S = null;

function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

async function fetchJSON(url, onp) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + ' ' + r.status);
  const len = +r.headers.get('content-length') || 0;
  if (!r.body || !len || !onp) return r.json();
  const rd = r.body.getReader(); const parts = []; let got = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onp(got / len); }
  const b = new Uint8Array(got); let o = 0; for (const p of parts) { b.set(p, o); o += p.length; }
  return JSON.parse(new TextDecoder().decode(b));
}

function prep(raw) {
  const F = raw.fields;
  BYID = {};
  CARS = raw.rows.map((r, i) => { const c = { i }; F.forEach((f, k) => c[f] = r[k]); return c; });
  for (const c of CARS) {
    BYID[c.id] = c;
    c.custom = c.id.startsWith('my-');
    c.flagList = c.flags ? c.flags.split(' ').filter(Boolean) : [];
    c.skey = c.line + '|' + c.series + '|' + c.year;
    const vm = /\s*\((\d+)(?:st|nd|rd|th) Color(?: - ([^)]+))?\)/.exec(c.name);
    c.title = vm ? c.name.replace(vm[0], '').trim() : c.name;
    c.variant = vm ? (vm[2] ? vm[2] : 'Color ' + vm[1]) : '';
    const nm = c.name.replace(/'(\d\d)\b/g, (m, y) => `${y} ${+y > 30 ? 19 : 20}${y}`);
    const L = LINE[c.line];
    const extra = [];
    if (JDM.test(c.name)) extra.push('jdm japanese import');
    if (EURO.test(c.name)) extra.push('euro european');
    const yy = /(?:^|\s)'?(\d\d)\s/.exec(c.name + ' ') || /\b(19\d\d)\b/.exec(c.name);
    const yr = yy ? (+yy[1] > 1900 ? +yy[1] : 1900 + +yy[1]) : 0;
    if (USMAKE.test(c.name) && yr >= 1962 && yr <= 1975) extra.push('muscle muscle car american');
    if (/zamac/i.test(c.name)) extra.push('zamac');
    for (const [re, al] of MAKEALIAS) if (re.test(c.name)) extra.push(al);
    c.nname = norm(c.name); c.nseries = norm(c.series + ' ' + c.theme);
    c.f = {
      name: norm(nm).split(' '),
      series: norm(c.series + ' ' + c.theme).split(' '),
      meta: norm([L.alias, c.line, c.color, c.toy, c.col, c.year, String(c.year).slice(2), c.sn, c.flagList.map(f => FLAGWORDS[f]).join(' '), extra.join(' ')].join(' ')).split(' ')
    };
  }
  const m = {};
  for (const c of CARS) {
    let s = m[c.skey];
    if (!s) s = m[c.skey] = { key: c.skey, line: c.line, name: c.series, year: c.year, cars: [] };
    s.cars.push(c);
  }
  SERIES = Object.values(m);
  for (const s of SERIES) {
    s.cars.sort((a, b) => (parseInt(a.sn) || parseInt(a.col) || 999) - (parseInt(b.sn) || parseInt(b.col) || 999));
    s.tok = norm(s.name + ' ' + s.line + ' ' + LINE[s.line].alias + ' ' + s.year).split(' ');
  }
  SERIESMAP = m;
}

function photoOf(c) { const p = PHOTOS.cast[c.base] || PHOTOS.cast[c.name] || null; return p && p.kind !== 'real' ? p : null; }
function myPic(c, uid) {
  if (uid) { const col = window.HBC && HBC.cols[uid]; return col && col.pics && col.pics[c.id] ? HBC.getPic(uid, c.id) : ''; }
  const v = S && S.pics && S.pics[c.id]; if (!v) return '';
  if (v === 'c') return window.HBC && HBC.user ? HBC.getPic(HBC.user.uid, c.id) : ''; if (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v)) return v; if (/^[A-Za-z0-9_-]+$/.test(v)) return '/_blob/' + v; return ''; }
function wikiUrl(c) {
  const t = !c.custom && WIKI[c.base];
  if (t) return 'https://hotwheels.fandom.com/wiki/' + encodeURIComponent(t.replace(/ /g, '_')).replace(/%2F/g, '/');
  return 'https://hotwheels.fandom.com/wiki/Special:Search?query=' + encodeURIComponent(c.base || c.title || c.name);
}
function customRows() {
  return Object.entries(S.custom || {}).map(([id, u]) => [id, u.toy || '', '', u.name, u.name, LINE[u.line] ? u.line : 'Other', u.series || 'My cars', u.sn || '', +u.year || new Date().getFullYear(), '', u.color || '', '']);
}
function rebuildCatalog() {
  prep({ fields: RAW.fields, rows: RAW.rows.concat(customRows()) }); buildIndex();
  YEARS = [...new Set(CARS.map(c => c.year))].sort((a, b) => b - a);
}

/* ---------- photo bundles: 24 small files, fetched only when a photo in them is on screen ---------- */
const bundles = {}, urlCache = {};
function bundle(n) { return bundles[n] || (bundles[n] = fetch('ph/' + n + '.jpg').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); })); }
async function hydrateImg(img) {
  const key = img.dataset.ph;
  if (urlCache[key]) { img.src = urlCache[key]; return; }
  const [b, o, l] = key.split(',').map(Number);
  try { const buf = await bundle(b); img.src = urlCache[key] = URL.createObjectURL(new Blob([buf.slice(o, o + l)], { type: 'image/jpeg' })); } catch (e) { delete bundles[b]; }
}
const phIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { phIO.unobserve(e.target); hydrateImg(e.target); } }), { rootMargin: '300px' });
new MutationObserver(() => $$('img[data-ph]:not([data-w])').forEach(i => { i.dataset.w = 1; phIO.observe(i); })).observe(document.getElementById('app'), { childList: true, subtree: true });

/* ---------- state: your collection lives in your account (db), cached on this device ---------- */
const KEY4 = 'hb4-state';
let USERS = [];
function blank() { return { v: 4, owned: {}, want: {}, pics: {}, custom: {}, wantx: {} }; }
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY4)); if (s && s.v === 4) { s.pics = s.pics || {}; s.custom = s.custom || {}; s.wantx = s.wantx || {}; return s; } } catch (e) {}
  return blank();
}
// what was last written to the account, per car id, so save() only sends real changes
let synced = {}, DB = null, UID = null, syncState = 'local', pending = new Map(), flushT = null;
const recOf = id => {
  const o = S.owned[id], w = S.want[id], ph = S.pics[id], cu = S.custom[id];
  if (!o && !w && !ph && !cu) return null;
  const r = { o: o ? { q: o.q, cond: o.cond, t: o.t } : null, w: w || null };
  if (ph) r.p = ph; if (cu) r.c = cu;
  return r;
};
function save() {
  try { localStorage.setItem(KEY4, JSON.stringify(S)); } catch (e) {}
  if (WEB && window.HBC && HBC.member) HBC.saveCol(S);
  if (!DB || !UID) return;
  const ids = new Set([...Object.keys(S.owned), ...Object.keys(S.want), ...Object.keys(S.pics), ...Object.keys(S.custom), ...Object.keys(synced)]);
  for (const id of ids) {
    const r = recOf(id), was = synced[id];
    if (JSON.stringify(r) !== JSON.stringify(was ?? null)) pending.set(id, r);
  }
  clearTimeout(flushT); flushT = setTimeout(flush, 350);
}
async function flush() {
  if (!DB || !pending.size) return;
  const batch = [...pending]; pending.clear();
  const col = DB.collection('data/users/' + UID);
  for (const [id, r] of batch) {
    try {
      if (r) await col.doc(id).set(r); else await col.doc(id).delete();
      if (r) synced[id] = r; else delete synced[id];
    } catch (e) { pending.set(id, r); setSync('error'); }
  }
  if (!pending.size) setSync('synced');
}
function setSync(s) { syncState = s; const el = $('#syncline'); if (el) el.textContent = syncText(); }
function syncText() {
  if (WEB) return cloudText();
  return syncState === 'synced' ? 'Saved to your Claude account. Safe across devices and reloads.'
    : syncState === 'loading' ? 'Connecting to your account…'
    : syncState === 'error' ? 'Couldn’t reach your account. Saved on this device; will retry.'
    : 'Saved on this device. Export a backup to be safe.';
}
async function connectAccount() {
  if (!window.claude || !window.claude.use) return;
  setSync('loading');
  let timer = setTimeout(() => setSync('local'), 10000);
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) { clearTimeout(timer); setSync('local'); return; }
    const id = await user.id();
    const snap = await db.collection('data/users/' + id).get();
    clearTimeout(timer);
    if (snap.metadata && snap.metadata.fromCache && !snap.docs.length) { setSync('local'); return; }
    DB = db; UID = id;
    const remote = {};
    snap.docs.forEach(d => { remote[d.id] = d.data(); });
    synced = JSON.parse(JSON.stringify(remote));
    // the account wins for cars it knows; anything only on this device gets uploaded
    for (const [cid, r] of Object.entries(remote)) {
      if (r.o) S.owned[cid] = { q: r.o.q || 1, cond: r.o.cond || 'carded', t: r.o.t || Date.now() }; else delete S.owned[cid];
      if (r.w) S.want[cid] = r.w; else delete S.want[cid];
      if (r.p) S.pics[cid] = r.p; else delete S.pics[cid];
      if (r.c) S.custom[cid] = r.c; else delete S.custom[cid];
    }
    rebuildCatalog();
    save(); setSync(pending.size ? 'loading' : 'synced'); refreshAll();
  } catch (e) { clearTimeout(timer); setSync('error'); }
}
const own = c => S.owned[c.id];
const wanted = c => !!S.want[c.id];
function matchOf() { return { give: [], take: [], score: 0 }; }
function seriesCloseToDone(c) { const s = SERIESMAP[c.skey]; const h = s.cars.filter(own).length; return s.cars.length > 1 && h / s.cars.length >= .5; }

/* ---------- art ---------- */
function swatch(c) { return SWATCH[hash(c.series + c.line) % SWATCH.length]; }
const CARSIL = `<svg class="gcar" viewBox="0 0 200 84" aria-hidden="true"><defs><linearGradient id="gcf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".55"/><stop offset="1" stop-color="currentColor" stop-opacity=".08"/></linearGradient></defs><ellipse cx="100" cy="72" rx="86" ry="5" fill="currentColor" opacity=".22"/><path d="M8 58c3-9 16-13 34-15l26-15c6-4 14-6 24-6h34c10 0 18 3 26 9l16 12c13 2 21 6 23 13v4H8z" fill="url(#gcf)" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M74 42l13-12c3-3 6-4 10-4h25c6 0 12 3 16 7l7 9z" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="50" cy="61" r="11.5" fill="#0b0c10" stroke="currentColor" stroke-width="2.4"/><circle cx="50" cy="61" r="4" fill="currentColor"/><circle cx="153" cy="61" r="11.5" fill="#0b0c10" stroke="currentColor" stroke-width="2.4"/><circle cx="153" cy="61" r="4" fill="currentColor"/></svg>`;
function genArt(c, opts = {}) {
  const [a, b] = swatch(c);
  const L = LINE[c.line];
  const n = (c.line === 'Mainline' && /^\d+$/.test(c.col) ? String(c.col).replace(/^0+/, '') : (c.sn || '').replace(/\/.*/, '').replace('#', '')).slice(0, 4);
  return `<div class="gen g2" style="--ga:${a};--gb:${b}"><span class="gl">${esc(L.short)}<em>${c.year}</em></span>${CARSIL}${n ? `<span class="gn">No. ${esc(n)}</span>` : ''}</div>`;
}
const WEB = !!window.HB_WEB;
function dcUrl(c, w) {
  if (!WEB || !c.img || !/^[0-9a-f]\/[0-9a-f]{2}\/./.test(c.img)) return '';
  return 'https://static.wikia.nocookie.net/hotwheels/images/' + c.img.slice(0, 5) + encodeURIComponent(c.img.slice(5)) + '/revision/latest/scale-to-width-down/' + w;
}
function art(c, opts = {}) {
  const mine = myPic(c, opts.uid);
  if (mine) return `<div class="art mine"><img src="${esc(mine)}" alt="" decoding="async" onload="this.classList.add('ld')" onerror="this.remove()"></div>`;
  const dc = dcUrl(c, opts.eager ? 640 : 240);
  if (dc) return `<div class="art dc${opts.eager ? ' live' : ''}">${genArt(c)}<img src="${esc(dc)}" alt="" referrerpolicy="no-referrer" ${opts.eager ? '' : 'loading="lazy"'} decoding="async" onload="this.classList.add('ld')" onerror="this.remove()"></div>`;
  const p = photoOf(c);
  if (p) return `<div class="art${p.kind === 'real' ? ' real' : ''}" style="background:${swatch(c)[1]}"><img data-ph="${p.ph.join(',')}" alt="" decoding="async" onload="this.classList.add('ld')">${opts.badge && p.kind === 'real' ? '<span class="badge-real">Real car</span>' : ''}</div>`;
  return `<div class="art">${genArt(c)}</div>`;
}
function tags(c) {
  return (c.variant ? `<span class="tag var">${esc(c.variant)}</span>` : '') + c.flagList.map(f => f === 'STH' ? '<span class="tag sth">STH</span>' : f === 'TH' ? '<span class="tag th">TH</span>' : f === 'NM' ? '<span class="tag nm">New</span>' : `<span class="tag ex">${f}</span>`).join('');
}
const sub = c => c.line === 'Mainline' ? [c.series, c.sn, c.col && '#' + c.col].filter(Boolean).join(' · ') : `${LINE[c.line].short} · ${c.series.replace(LINE[c.line].short + ' ', '').replace(c.line + ' ', '')}`;

/* ---------- rows / cards ---------- */
function carRow(c, opts = {}) {
  const o = own(c);
  return `<div class="row carrow tap" data-car="${esc(c.id)}">
    <div class="thumb">${art(c)}</div>
    <div class="rt"><b>${opts.hl ? hl(c.title, opts.hl) : esc(c.title)}${tags(c)}</b><small>${esc(opts.sub || sub(c))} · ${c.year}</small></div>
    ${o && o.q > 1 ? `<span class="qty">×${o.q}</span>` : ''}
    <button class="addbtn${o ? ' on' : ''}" data-add="${esc(c.id)}" aria-label="${o ? 'In collection' : 'Add to collection'}">${o ? I.check : I.plus}</button>
  </div>`;
}
function pcard(c, cls = '', uid = '') {
  const o = uid ? friendOwned(uid)[c.id] : own(c);
  return `<button class="pcard ${cls}" data-car="${esc(c.id)}"><div class="pa">${art(c, { uid })}${o && o.q > 1 ? `<span class="qtag">×${o.q}</span>` : ''}${uid ? (o && o.tr ? '<span class="trtag">Trade</span>' : '') : o ? `<span class="owned-dot" aria-label="In collection">${I.check}</span>` : ''}</div><b>${esc(c.title)}${c.variant ? ` <span class="muted" style="font-weight:400">· ${esc(c.variant)}</span>` : ''}</b><small>${esc(c.line === 'Mainline' ? c.series : LINE[c.line].short)} · ${c.year}</small></button>`;
}
function hl(text, q) {
  const toks = norm(q).split(' ').filter(t => t.length > 1);
  if (!toks.length) return esc(text);
  return text.split(/(\s+)/).map(w => { const n = norm(w); return n && toks.some(t => n.startsWith(t)) ? `<mark class="hl">${esc(w)}</mark>` : esc(w); }).join('');
}

/* ---------- search: token index so 12,000+ cars stay instant ---------- */
function osa(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d = []; for (let i = 0; i <= a.length; i++) { d[i] = [i]; }
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = 99;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}
function wordScore(q, w) {
  if (w === q) return 1;
  if (q.length >= 3 && w.startsWith(q)) return .85;
  if (/^\d+$/.test(q) && q.length >= 2 && w.startsWith(q) && w.length <= 4) return .6;
  if (q.length >= 4 && !/\d/.test(q) && Math.abs(w.length - q.length) <= 2) {
    const max = q.length >= 7 ? 2 : 1;
    const d = osa(q, w.slice(0, q.length + 2), max);
    if (d <= max) return d === 1 ? .55 : .4;
    if (w.length > q.length && osa(q, w.slice(0, q.length), max) <= max) return .45;
  }
  return 0;
}
function tokScore(q, words) { let b = 0; for (const w of words) { if (w) { const s = wordScore(q, w); if (s > b) b = s; if (b === 1) break; } } return b; }
let INDEX = null; // word -> [carIndex, weight, ...]
function buildIndex() {
  const m = new Map();
  const put = (w, i, wt) => { if (!w) return; let a = m.get(w); if (!a) m.set(w, a = []); a.push(i, wt); };
  CARS.forEach((c, i) => {
    const seen = new Map();
    const add = (words, wt) => words.forEach(w => { if (w && (seen.get(w) || 0) < wt) seen.set(w, wt); });
    add(c.f.meta, 1.6); add(c.f.series, 2); add(c.f.name, 3);
    seen.forEach((wt, w) => put(w, i, wt));
  });
  INDEX = m;
}
const PHRASES = [[/\bf ?and ?f\b|\bf f\b|\bfnf\b/g, 'ff'], [/\bsuper treasure hunts?\b|\bsuper ths?\b|\bsths\b|\$th\b/g, 'sth'], [/\btreasure hunts?\b|\bths\b/g, 'th'], [/\bred ?line club\b/g, 'rlc'], [/\bnew models?\b|\bnew castings?\b/g, 'nm']];
function parseQuery(q) {
  let n = ' ' + norm(q.replace(/\$TH/gi, ' sth ')) + ' ';
  for (const [re, to] of PHRASES) n = n.replace(re, ' ' + to + ' ');
  return n.trim().split(/\s+/).filter(Boolean);
}
function search(q, limit = 400) {
  let yr = 0;
  const ym = String(q).match(/(?:^|\s)'?(19[6-9]\d|20[0-3]\d)(?=\s|$)/);
  if (ym && String(q).trim() !== ym[1]) { yr = +ym[1]; q = String(q).replace(ym[0], ' '); }
  const toks = parseQuery(q);
  if (!toks.length) return null;
  const raw = q.trim().toUpperCase().replace(/\s/g, '');
  const toyHit = /^([A-Z]{1,3}\d{2,4}|\d{4,5})$/.test(raw) ? CARS.filter(c => c.toy === raw) : [];
  const lines = LINES.filter(l => toks.every(t => tokScore(t, norm(l.id + ' ' + l.alias).split(' ')) >= .55));
  const lineSet = new Set(lines.map(l => l.id));
  let acc = null;
  for (const t of toks) {
    const cur = new Map();
    for (const [w, post] of INDEX) {
      const s = wordScore(t, w); if (!s) continue;
      for (let k = 0; k < post.length; k += 2) { const i = post[k], v = s * post[k + 1]; if (!(cur.get(i) >= v)) cur.set(i, v); }
    }
    if (!acc) acc = cur;
    else { const nx = new Map(); for (const [i, v] of cur) if (acc.has(i)) nx.set(i, acc.get(i) + v); acc = nx; }
    if (!acc.size) break;
  }
  const nq = norm(q);
  const cars = [];
  for (const [i, v] of acc || []) {
    const c = CARS[i];
    if (yr && c.year !== yr) continue;
    let total = v + (lineSet.has(c.line) ? 6 : 0);
    if (nq.length > 3 && (c.nseries.includes(nq))) total += 4;
    if (nq.length > 3 && c.nname.includes(nq)) total += 5;
    if (c.nname === nq) total += 4;
    if (c.line === 'Other' && !c.custom) total -= 1.5;
    cars.push([total + c.year / 1e5, c]);
  }
  cars.sort((a, b) => b[0] - a[0]);
  const series = SERIES.map(s => {
    let tot = 0;
    for (const t of toks) { const sc = tokScore(t, s.tok); if (sc < .55) return null; tot += sc; }
    return [tot + s.year / 1e5 + (norm(s.name).includes(nq) ? 2 : 0), s];
  }).filter(x => x && (!yr || x[1].year === yr)).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  return { toks, yr, toy: toyHit, lines, series: series.slice(0, 6), seriesCount: series.length, cars: cars.slice(0, limit).map(x => x[1]), total: cars.length };
}

/* ---------- navigation ---------- */
const TABS = ['collection', 'catalog', 'scan', 'checklist', 'hunt'];
const TABNAME = { collection: 'Collection', catalog: 'Catalog', scan: 'Add', checklist: 'Checklist', hunt: 'Hunt' };
const stacks = {}; let curTab = 'collection';
let tindX = null;
function buildTabbar() {
  $('#tabbar').innerHTML = '<span class="tind"></span>' + TABS.map(t => t === 'scan'
    ? `<button class="tab scan" data-tab="scan" aria-label="Scan"><span class="sbtn">${I.tab.scan()}</span>Add</button>`
    : `<button class="tab${t === curTab ? ' on' : ''}" data-tab="${t}">${I.tab[t](t === curTab)}${TABNAME[t]}</button>`).join('');
  requestAnimationFrame(placeTind);
}
function showTab(t) {
  if (t === 'scan') return openScanner();
  if (t === curTab) { // tap again: pop to root, then scroll to top
    const st = stacks[t];
    if (st.length > 1) { while (st.length > 2) { st.splice(st.length - 2, 1)[0].el.remove(); } pop(); }
    else { const sc = $('.scroll', st[0].el); sc && sc.scrollTo({ top: 0, behavior: 'smooth' }); }
    return;
  }
  curTab = t;
  const tb = $(`#tabbar [data-tab="${t}"]`);
  for (const k of TABS) if (stacks[k]) stacks[k].forEach((p, i) => p.el.classList.toggle('hidden', k !== t));
  if (!stacks[t]) { stacks[t] = []; push(ROOT[t](), true); }
  else { const top = stacks[t][stacks[t].length - 1]; top.refresh && top.refresh(); }
  const topEl = stacks[t][stacks[t].length - 1].el;
  topEl.classList.remove('tabin'); void topEl.offsetWidth; topEl.classList.add('tabin');
  buildTabbar();
  const nb = $(`#tabbar [data-tab="${t}"]`); if (nb) nb.classList.add('bump');
  haptic(8);
}
function placeTind() {
  const on = $('#tabbar .tab.on'), ind = $('#tabbar .tind'); if (!ind) return;
  if (!on) { ind.style.opacity = 0; return; }
  const x = on.offsetLeft + on.offsetWidth / 2 - 29;
  ind.style.transition = 'none'; ind.style.left = (tindX ?? x) + 'px'; ind.style.opacity = 1;
  void ind.offsetWidth; ind.style.transition = ''; ind.style.left = x + 'px'; tindX = x;
}
function haptic(ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} }
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
function burstAt(el, color) {
  if (REDUCED || !el) return;
  const r = el.getBoundingClientRect(), b = document.createElement('div');
  b.className = 'burst'; b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = (r.top + r.height / 2) + 'px';
  const cs = [color || 'var(--green)', 'var(--accent)', '#FFC53D', 'var(--green)'];
  b.innerHTML = '<b></b>' + Array.from({ length: 10 }, (_, i) => `<i style="--a:${i * 36}deg;--c:${cs[i % 4]}"></i>`).join('');
  document.body.appendChild(b); setTimeout(() => b.remove(), 700);
}
function confetti() {
  if (REDUCED) return;
  const c = document.createElement('div'); c.className = 'confetti';
  const cs = ['var(--accent)', '#FFC53D', 'var(--green)', '#3D8BFF', '#fff'];
  c.innerHTML = Array.from({ length: 46 }, () => `<i style="left:${Math.random() * 100}%;--c:${cs[Math.floor(Math.random() * 5)]};--x:${Math.round(Math.random() * 160 - 80)}px;--r:${Math.round(Math.random() * 720 - 360)}deg;--t:${(1.3 + Math.random() * .9).toFixed(2)}s;--d:${(Math.random() * .35).toFixed(2)}s"></i>`).join('');
  APP.appendChild(c); setTimeout(() => c.remove(), 2800);
}
function celebrate(c) {
  const s = c && SERIESMAP[c.skey];
  if (s && s.cars.length > 1 && s.cars.every(own)) { confetti(); haptic([12, 40, 12]); setTimeout(() => hud(`Set complete: ${s.name}`), 250); }
}
function stagger(el) { if (REDUCED || !el) return; el.classList.remove('stg'); void el.offsetWidth; el.classList.add('stg'); setTimeout(() => el.classList.remove('stg'), 900); }
function makePage(def) {
  const el = document.createElement('section');
  el.className = 'page' + (def.noTabs ? ' noTabs' : '');
  const back = def.back ? `<button class="back" data-back>${I.back}<span>${esc(def.back)}</span></button>` : '';
  el.innerHTML = `<header class="navbar${def.overlay ? ' overlayed' : ''}${def.large === false && !def.overlay ? ' always' : ''}"><div class="nl">${back}</div><div class="nt">${esc(def.title)}</div><div class="nr">${def.right || ''}</div></header><div class="scroll"></div>`;
  const sc = $('.scroll', el), nb = $('.navbar', el);
  const onScroll = () => {
    const y = sc.scrollTop;
    if (def.overlay) {
      const h = $('.hero', sc);
      const lim = (h ? h.offsetHeight : 300) - (parseInt(getComputedStyle(APP).getPropertyValue('--top')) || 54) - 60;
      nb.classList.toggle('solid', y > lim);
      APP.classList.toggle('dark-chrome', y <= lim && isTop(el));
      if (h) { const a = $('.art', h) || $('.gen', h); if (y < 0) h.style.transform = `translateY(${y}px) scale(${1 + -y / h.offsetHeight})`; else { h.style.transform = ''; if (a) a.style.transform = `translateY(${y * .4}px)`; } }
    } else nb.classList.toggle('solid', y > (def.large === false ? 2 : 44));
    def.onScroll && def.onScroll(y, sc);
  };
  sc.addEventListener('scroll', onScroll, { passive: true });
  const page = { el, def, sc, nb, onScroll, refresh: () => { const y = sc.scrollTop; render(); sc.scrollTop = y; onScroll(); } };
  function render() {
    const large = def.large === false ? '' : `<div class="large"><h1>${esc(def.title)}</h1>${def.largeRight || ''}</div>${def.subtitle ? `<div class="large sub">${esc(def.subtitle)}</div>` : ''}`;
    sc.innerHTML = large + def.render(page);
    def.after && def.after(page);
  }
  render();
  return page;
}
function isTop(el) { const st = stacks[curTab]; return st && st[st.length - 1].el === el; }
function push(def, root) {
  const st = stacks[curTab];
  const prev = st[st.length - 1];
  const page = makePage(def);
  $('#stack').appendChild(page.el);
  if (!root && prev) {
    page.el.classList.add('enter');
    page.el.getBoundingClientRect();
    requestAnimationFrame(() => { page.el.classList.remove('enter'); prev.el.classList.add('under'); });
  }
  st.push(page);
  requestAnimationFrame(page.onScroll);
  if (!def.overlay) APP.classList.remove('dark-chrome');
  return page;
}
function pop() {
  const st = stacks[curTab]; if (st.length < 2) return;
  const p = st.pop(); const prev = st[st.length - 1];
  p.el.classList.add('leave'); prev.el.classList.remove('under');
  setTimeout(() => p.el.remove(), 520);
  prev.refresh(); prev.onScroll();
  if (!prev.def.overlay) APP.classList.remove('dark-chrome');
}
// iOS-style edge swipe to go back
(function edgeSwipe() {
  let sx = 0, sy = 0, dragging = false, page = null, prev = null, w = 0;
  APP.addEventListener('touchstart', e => {
    const t = e.touches[0]; const r = APP.getBoundingClientRect();
    if (t.clientX - r.left > 24) return;
    const st = stacks[curTab]; if (!st || st.length < 2 || $('.overlay').children.length) return;
    page = st[st.length - 1].el; prev = st[st.length - 2].el; sx = t.clientX; sy = t.clientY; w = r.width; dragging = true;
  }, { passive: true });
  APP.addEventListener('touchmove', e => {
    if (!dragging) return; const t = e.touches[0]; const dx = Math.max(0, t.clientX - sx);
    if (Math.abs(t.clientY - sy) > 30 && dx < 20) { dragging = false; return; }
    page.style.transition = prev.style.transition = 'none';
    page.style.transform = `translateX(${dx}px)`; prev.style.transform = `translateX(${-28 + dx / w * 28}%)`;
  }, { passive: true });
  APP.addEventListener('touchend', e => {
    if (!dragging) return; dragging = false;
    const dx = (e.changedTouches[0].clientX - sx);
    page.style.transition = prev.style.transition = ''; page.style.transform = prev.style.transform = '';
    if (dx > w * .33) pop();
  });
})();

/* ---------- HUD ---------- */
let hudT;
function hud(text, kind = 'ok') {
  const h = $('#hud');
  h.innerHTML = `<span class="hi ${kind === 'acc' ? 'acc' : ''}">${kind === 'acc' ? '<svg viewBox="0 0 24 24" style="color:#fff">' + I.heartf.slice(I.heartf.indexOf('>') + 1) : I.check.replace('currentColor', '#fff')}</span><span>${esc(text)}</span>`;
  h.classList.add('on'); clearTimeout(hudT); hudT = setTimeout(() => h.classList.remove('on'), 1900);
}

/* ---------- actions ---------- */
function toggleOwn(id, btn) {
  const c = BYID[id];
  if (S.owned[id]) { delete S.owned[id]; hud('Removed from Collection'); }
  else { S.owned[id] = { q: 1, cond: 'carded', t: Date.now() }; delete S.want[id]; hud('Added to Collection'); }
  save();
  if (btn) { btn.classList.toggle('on', !!S.owned[id]); btn.innerHTML = S.owned[id] ? I.check : I.plus; if (S.owned[id]) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); } }
  if (S.owned[id]) { haptic(10); burstAt(btn); celebrate(c); } else haptic(5);
  return c;
}
function toggleWant(id) {
  if (S.want[id]) { delete S.want[id]; hud('Removed from Hunt list'); }
  else { S.want[id] = Date.now(); hud('On your Hunt list', 'acc'); }
  save();
}
document.addEventListener('click', e => {
  const t = e.target;
  const add = t.closest('[data-add]'); if (add) { e.stopPropagation(); toggleOwn(add.dataset.add, add); return; }
  const back = t.closest('[data-back]'); if (back) { pop(); return; }
  const tab = t.closest('[data-tab]'); if (tab) { showTab(tab.dataset.tab); return; }
  const car = t.closest('[data-car]'); if (car && !t.closest('.overlay .tpick')) { closeSheet(); push(carPage(BYID[car.dataset.car])); return; }
  const ser = t.closest('[data-series]'); if (ser) { push(seriesPage(SERIESMAP[ser.dataset.series])); return; }
  const line = t.closest('[data-line]'); if (line) { push(linePage(LINE[line.dataset.line], +line.dataset.year || 0)); return; }
  const user = t.closest('[data-user]'); if (user) { push(userPage(USERS.find(u => u.id === user.dataset.user))); return; }
});

/* ---------- stats ---------- */
function lineStats(lineId, year) {
  const cs = CARS.filter(c => c.line === lineId && (!year || c.year === year));
  return { total: cs.length, have: cs.filter(own).length };
}
function ring(p, label) {
  const R = 33, C = 2 * Math.PI * R;
  return `<div class="ring"><svg viewBox="0 0 76 76"><defs><linearGradient id="hotring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--h1)"/><stop offset="1" style="stop-color:var(--h2)"/></linearGradient></defs><circle class="tr" cx="38" cy="38" r="${R}"/><circle class="pr" cx="38" cy="38" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-off="${C * (1 - p)}"/></svg><span>${label}</span></div>`;
}
function animateRings(root) { requestAnimationFrame(() => requestAnimationFrame(() => $$('.ring .pr', root).forEach(c => c.style.strokeDashoffset = c.dataset.off))); }
function linePhoto(lineId) {
  const cs = CARS.filter(c => c.line === lineId && photoOf(c));
  const d = cs.find(c => photoOf(c).kind === 'diecast') || cs[hash(lineId) % Math.max(1, cs.length)];
  return d ? photoOf(d).ph.join(',') : null;
}
const LHERO = {};
function lineHero(lineId, year) {
  const k = lineId + '|' + (year || 0); if (k in LHERO) return LHERO[k];
  const cs = CARS.filter(c => c.line === lineId && c.img && (!year || c.year === year)).sort((a, b) => b.year - a.year);
  return LHERO[k] = cs[hash(lineId) % Math.min(6, Math.max(1, cs.length))] || null;
}
function lineCard(L, year) {
  const st = lineStats(L.id, year);
  const src = WEB ? null : linePhoto(L.id);
  const fake = CARS.find(c => c.line === L.id);
  if (WEB) { const hero = lineHero(L.id, year); if (hero) return `<button class="lcard" data-line="${esc(L.id)}" data-year="${year || ''}"><div class="lbg">${art(hero)}</div><div class="lt"><b>${esc(L.short)}</b><small>${year ? year + ' · ' : ''}${st.have} of ${st.total}</small><div class="bar"><i style="width:${st.total ? st.have / st.total * 100 : 0}%"></i></div></div></button>`; }
  return `<button class="lcard" data-line="${esc(L.id)}" data-year="${year || ''}"><div class="lbg">${src ? `<img data-ph="${src}" alt="" onload="this.classList.add('ld')">` : genArt(fake)}</div><div class="lt"><b>${esc(L.short)}</b><small>${year ? year + ' · ' : ''}${st.have} of ${st.total}</small><div class="bar"><i style="width:${st.total ? st.have / st.total * 100 : 0}%"></i></div></div></button>`;
}

/* ---------- Collection ---------- */
const ROOT = {};
ROOT.collection = () => ({
  title: 'Collection',
  largeRight: `<span class="hbtns">${WEB ? `<button class="avatar-btn friends-btn" id="friends" aria-label="Friends and trades"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14.2c2.3.2 4 1.7 4.5 4.3"/></svg><span class="nbadge" id="tbadge"></span></button>` : ''}<button class="avatar-btn" id="me" aria-label="Backup and settings"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg></button></span>`,
  render: () => {
    const ownedIds = Object.keys(S.owned).filter(id => BYID[id]);
    const total = ownedIds.reduce((a, id) => a + S.owned[id].q, 0);
    const bl = lineStats('Boulevard');
    if (!ownedIds.length) {
      return `<div class="emptyhero fadein"><div class="eh-beam"></div><div class="eh-car">${CARSIL}</div><div class="eh-disc"></div><div class="eh-txt"><b>Your garage is empty</b><span>Every car you own, all in one place</span></div></div>
        <div class="summary fadein"><div><div class="big">0<small>cars yet</small></div><div class="muted" style="font-size:15px;margin-top:8px;line-height:1.4">Pick a line and year, tap the ones you own, and HaulBook builds your missing list. No toy # needed.</div></div>${ring(0, '0%')}</div>
        <div class="actions" style="grid-template-columns:1fr"><button class="btn primary" data-tab="checklist">Check Off by Line and Year</button></div>
        <div class="actions" style="grid-template-columns:1fr;padding-top:10px"><button class="btn tinted" data-tab="scan">Quick Add by Name or Color</button></div>
        <div class="actions" style="grid-template-columns:1fr;padding-top:10px"><button class="btn gray" data-own="1">Add Any Car Yourself</button></div>
        <div class="foot" style="padding-top:16px">Loose car? Search its name, then pick the version by year and color. Carded? The toy # on the back works too.</div>
        ${cloudNudge()}<div class="note">${I.info}<div id="syncline">${esc(syncText())}</div></div>`;
    }
    const castings = new Set(ownedIds.map(id => BYID[id].base)).size;
    const dupes = ownedIds.filter(id => S.owned[id].q > 1).length;
    const done = SERIES.filter(s => s.cars.length > 1 && s.cars.every(own)).length;
    const recent = ownedIds.sort((a, b) => S.owned[b].t - S.owned[a].t).slice(0, 12).map(id => BYID[id]);
    const close = SERIES.map(s => ({ s, h: s.cars.filter(own).length })).filter(x => x.s.cars.length > 1 && x.h < x.s.cars.length && x.h / x.s.cars.length >= .6).sort((a, b) => (b.h / b.s.cars.length) - (a.h / a.s.cars.length) || b.s.year - a.s.year).slice(0, 5);
    const years = {}; ownedIds.forEach(id => { const y = BYID[id].year; years[y] = (years[y] || 0) + 1; });
    const star = ownedIds.map(id => BYID[id]).filter(c => myPic(c) || dcUrl(c, 1)).sort((a, b) => S.owned[b.id].t - S.owned[a.id].t)[0];
    return `
      ${star ? `<button class="showroom fadein" data-car="${esc(star.id)}" style="display:block;width:calc(100% - 32px);text-align:left"><div class="stagebox">${art(star, { eager: true })}<span class="tagline">Latest in the garage</span></div><div class="info"><b>${esc(star.title)}</b><small>${esc(LINE[star.line].short)} · ${esc(star.series)} · ${star.year}</small><span class="go">View</span></div></button>` : ''}
      <div class="summary fadein">
        <div><div class="big"><span class="bignum">${total.toLocaleString()}</span><small>cars</small></div><div class="muted" style="font-size:15px;margin-top:6px">${castings} castings · ${new Set(ownedIds.map(id => BYID[id].line)).size} lines</div></div>
        <div class="stats"><div><b>${done}</b>Sets done</div><div><b>${Object.keys(S.want).length}</b>Hunting</div><div><b>${dupes}</b>Spares</div></div>
      </div>
      <div class="actions" style="grid-template-columns:1fr 1fr;padding-top:12px"><button class="btn gray" id="stats">Stats and Value</button><button class="btn gray" id="bins">Storage</button></div>
      <div class="sec"><h2>Recently Added</h2><button class="more" data-act="all">See All</button></div>
      <div class="rail">${recent.map(c => pcard(c)).join('')}</div>
      <div class="sec"><h2>Lines</h2></div>
      <div class="rail">${LINES.map(L => lineCard(L, 0)).join('')}</div>
      ${close.length ? `<div class="sec"><h2>Almost Complete</h2></div>
      <div class="group">${close.map(({ s, h }) => `<button class="row" data-series="${esc(s.key)}" style="--inset:76px"><div class="thumb" style="width:48px;height:48px;border-radius:10px;overflow:hidden;position:relative;flex:none">${art(s.cars.find(c => !own(c)) || s.cars[0])}</div><div class="rt"><b style="font-weight:600">${esc(s.name)}</b><small>${esc(LINE[s.line].short)} ${s.year} · ${s.cars.length - h} to go</small><div class="prog"><i style="width:${h / s.cars.length * 100}%"></i></div></div>${I.chev}</button>`).join('')}</div>` : ''}
      <div class="sec"><h2>By Year</h2></div>
      <div class="group">${Object.keys(years).sort((a, b) => b - a).map(y => `<button class="row" data-year-owned="${y}"><div class="rt"><b>${y}</b></div><span class="rv tnum">${years[y]}</span>${I.chev}</button>`).join('')}</div>
      ${cloudNudge()}<div class="note">${I.info}<div id="syncline">${esc(syncText())}</div></div>`;
  },
  after: p => {
    animateRings(p.el);
    $('#me', p.el).onclick = openMe;
    const fb = $('#friends', p.el); if (fb) fb.onclick = () => (window.HBC && HBC.member ? push(friendsPage()) : openAccount());
    paintBadge();
    $$('[data-own]', p.el).forEach(b => b.onclick = () => openCustom());
    $$('[data-acct]', p.el).forEach(b => b.onclick = openAccount);
    const all = $('[data-act="all"]', p.el); if (all) all.onclick = () => push(ownedPage());
    const st = $('#stats', p.el); if (st) st.onclick = () => push(statsPage());
    const bn = $('#bins', p.el); if (bn) bn.onclick = () => push(binsPage());
    $$('[data-year-owned]', p.el).forEach(b => b.onclick = () => push(ownedPage(+b.dataset.yearOwned)));
  }
});
let OVIEW = 'grid';
function ownedPage(yearF) {
  let mode = 'recent';
  const ownIds = () => Object.keys(S.owned).filter(id => BYID[id] && (!yearF || BYID[id].year === yearF));
  return {
    title: yearF ? `${yearF} Cars` : 'All Cars', back: 'Collection',
    render: () => {
      const ids = ownIds();
      const cs = ids.map(id => BYID[id]);
      const seg = `<div class="seg" id="oseg">${['Recent', 'Line', 'A–Z'].map((n, k) => `<button class="${['recent', 'line', 'az'][k] === mode ? 'on' : ''}" data-m="${['recent', 'line', 'az'][k]}">${n}</button>`).join('')}<span class="thumbk"></span></div>
        <div class="vtabs">${['grid', 'list'].map(v => `<button class="chip${OVIEW === v ? ' on' : ''}" data-ov="${v}">${v === 'grid' ? 'Photos' : 'List'}</button>`).join('')}</div>`;
      let body = '';
      if (mode === 'line') {
        body = LINES.map(L => { const g = cs.filter(c => c.line === L.id).sort((a, b) => b.year - a.year || a.name.localeCompare(b.name)); return g.length ? `<div class="ghead">${esc(L.id)} · ${g.length}</div><div class="group">${g.slice(0, 80).map(c => carRow(c)).join('')}</div>` : ''; }).join('');
      } else {
        cs.sort(mode === 'az' ? (a, b) => a.name.localeCompare(b.name) : (a, b) => S.owned[b.id].t - S.owned[a.id].t);
        body = `<div class="ghead">${cs.length} cars</div><div class="${OVIEW === 'grid' ? 'pgrid' : 'group'}" id="olist"></div>`;
      }
      return seg + body;
    },
    after: p => {
      const seg = $('#oseg', p.el); placeThumb(seg);
      $$('button', seg).forEach(b => b.onclick = () => { mode = b.dataset.m; p.refresh(); });
      $$('[data-ov]', p.el).forEach(b => b.onclick = () => { OVIEW = b.dataset.ov; p.refresh(); });
      const ol = $('#olist', p.el);
      if (ol) { const cs = ownIds().map(id => BYID[id]); cs.sort(mode === 'az' ? (a, b) => a.name.localeCompare(b.name) : (a, b) => S.owned[b.id].t - S.owned[a.id].t); lazyList(ol, cs, p.sc, OVIEW === 'grid' ? { grid: true } : {}); }
    }
  };
}
function placeThumb(seg) {
  const on = $('button.on', seg), k = $('.thumbk', seg); if (!on || !k) return;
  if (!on.offsetWidth) { if ((seg._tries = (seg._tries || 0) + 1) < 20) requestAnimationFrame(() => placeThumb(seg)); return; }
  k.style.width = on.offsetWidth + 'px'; k.style.transform = `translateX(${on.offsetLeft - 2}px)`;
}
function lazyList(container, cars, sc, opts = {}) {
  let n = 0; const step = 40;
  const more = () => { container.insertAdjacentHTML('beforeend', cars.slice(n, n + step).map(c => opts.grid ? pcard(c, '', opts.uid || '') : carRow(c, opts)).join('')); n += step; if (n >= cars.length) io.disconnect(); else { io.disconnect(); io.observe(container.lastElementChild); } };
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) more(); }, { root: sc, rootMargin: '600px' });
  more();
}

/* ---------- Catalog ---------- */
let YEARS = [];
ROOT.catalog = () => {
  let q = '', lineF = '', year = 2026, timer;
  const def = {
    title: 'Catalog',
    subtitle: `${CARS.length.toLocaleString()} cars · ${YEARS[YEARS.length - 1]} to ${YEARS[0]}`,
    render: () => `
      <div class="searchwrap"><label class="search${q ? ' has' : ''}">${I.search}<input id="q" type="text" enterkeyhint="search" placeholder="Cars, series, lines, toy #" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(q)}"><button class="clr" aria-label="Clear">${I.x}</button></label></div>
      <div id="cbody"></div>`,
    after: p => {
      const inp = $('#q', p.el), lab = $('.search', p.el);
      inp.oninput = () => { q = inp.value; lab.classList.toggle('has', !!q); clearTimeout(timer); timer = setTimeout(draw, 120); };
      $('.clr', p.el).onclick = e => { e.preventDefault(); q = ''; inp.value = ''; lab.classList.remove('has'); draw(); inp.focus(); };
      def._draw = draw; draw();
      function draw() {
        const body = $('#cbody', p.el);
        if (!q.trim()) { body.innerHTML = browse(); bindBrowse(); return; }
        const r = search(q);
        let html = '';
        const hits = [];
        r.toy.forEach(c => hits.push(`<button class="hit fadein" data-car="${esc(c.id)}"><div class="ha">${art(c)}</div><div class="ht"><span class="caps">Toy # match</span><b>${esc(c.title)}</b><small>${esc(sub(c))} · ${c.year}</small></div>${I.chev}</button>`));
        r.lines.forEach(L => { const st = lineStats(L.id); const fc = CARS.find(c => c.line === L.id && photoOf(c)) || CARS.find(c => c.line === L.id); hits.push(`<button class="hit fadein" data-line="${esc(L.id)}"><div class="ha">${art(fc)}</div><div class="ht"><span class="caps">Line</span><b>${esc(L.id)}</b><small>${st.total.toLocaleString()} cars · you have ${st.have}</small></div>${I.chev}</button>`); });
        r.series.slice(0, r.lines.length ? 3 : 5).forEach(s => { const h = s.cars.filter(own).length; hits.push(`<button class="hit fadein" data-series="${esc(s.key)}"><div class="ha">${art(s.cars.find(c => photoOf(c)) || s.cars[0])}</div><div class="ht"><span class="caps">${s.line === 'Mainline' ? 'Series' : esc(LINE[s.line].short)} · ${s.year}</span><b>${esc(s.name)}</b><small>${s.cars.length} cars · you have ${h}</small></div>${I.chev}</button>`); });
        if (hits.length) html += `<div class="ghead">Top hits</div><div class="hits">${hits.join('')}</div>`;
        if (r.total) html += `<div class="ghead" style="padding-top:26px">Cars · ${r.total.toLocaleString()}${r.total > 400 ? ' · showing best 400' : ''}</div><div class="group" id="rlist"></div>`;
        if (!hits.length && !r.total) html = `<div class="empty fadein">${I.search.replace('viewBox', 'style="width:54px;height:54px" viewBox')}<b>No results for “${esc(q)}”</b>Try a casting, a series, a line like Boulevard, a year, or a toy number from the card back.<button class="btn tinted" data-own="1" style="margin-top:16px;padding:0 18px">Add It Yourself</button></div>`;
        body.innerHTML = html;
        const rl = $('#rlist', p.el); if (rl) lazyList(rl, r.cars, p.sc, { hl: q });
        $$('[data-own]', body).forEach(b => b.onclick = () => openCustom(null, { name: q }));
      }
      function bindBrowse() {
        $$('.chip[data-l]', p.el).forEach(b => b.onclick = () => { lineF = b.dataset.l; draw(); });
        $$('.chip[data-y]', p.el).forEach(b => b.onclick = () => { year = +b.dataset.y; draw(); });
        const on = $('.chip[data-y].on', p.el); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
      }
    }
  };
  function browse() {
    const lineChips = `<div class="chips">${['', ...LINEOPTS].map(l => `<button class="chip${l === lineF ? ' on' : ''}" data-l="${esc(l)}">${l ? esc(LINE[l].short) : 'All lines'}</button>`).join('')}</div>`;
    const yearChips = `<div class="chips" style="padding-top:4px">${[0, ...YEARS].map(y => `<button class="chip${y === year ? ' on' : ''}" data-y="${y}">${y || 'All years'}</button>`).join('')}</div>`;
    const ss = SERIES.filter(s => (!lineF || s.line === lineF) && (!year || s.year === year)).sort((a, b) => b.year - a.year || LINES.findIndex(l => l.id === a.line) - LINES.findIndex(l => l.id === b.line) || a.name.localeCompare(b.name, undefined, { numeric: true }));
    const nCars = ss.reduce((a, s) => a + s.cars.length, 0);
    let feat = '';
    if (!lineF) feat = `<div class="sec"><h2>Lines</h2></div><div class="rail">${LINES.map(L => lineCard(L, year)).join('')}</div>`;
    const rows = ss.slice(0, 200).map(s => { const h = s.cars.filter(own).length; return `<button class="row" data-series="${esc(s.key)}" style="--inset:76px"><div class="thumb" style="width:48px;height:48px;border-radius:10px;overflow:hidden;position:relative;flex:none">${art(s.cars.find(c => photoOf(c)) || s.cars[0])}</div><div class="rt"><b style="font-weight:600">${esc(s.name)}</b><small>${esc(LINE[s.line].short)} · ${s.year} · ${h} of ${s.cars.length}</small></div>${h === s.cars.length ? `<span style="color:var(--green);display:grid">${I.check.replace('viewBox', 'width="18" height="18" viewBox')}</span>` : ''}${I.chev}</button>`; }).join('');
    return lineChips + yearChips + feat + `<div class="sec"><h2>Series</h2><span class="muted" style="font-size:15px">${ss.length} · ${nCars.toLocaleString()} cars</span></div><div class="group">${rows}</div>${ss.length > 200 ? '<div class="foot">Showing 200. Pick a year or search to narrow it down.</div>' : ''}`;
  }
  return def;
};
function linePage(L, year0) {
  let year = year0 || 0;
  return {
    title: L.id, back: 'Back',
    render: () => {
      const yrs = [0, 2026, 2025, 2024];
      const ss = SERIES.filter(s => s.line === L.id && (!year || s.year === year)).sort((a, b) => b.year - a.year || a.name.localeCompare(b.name, undefined, { numeric: true }));
      const st = lineStats(L.id, year);
      const cars = CARS.filter(c => c.line === L.id && (!year || c.year === year));
      const feat = cars.filter(c => photoOf(c)).slice(0, 10);
      return `<div class="large sub" style="margin-top:2px">${esc(L.blurb)}</div>
        <div class="summary" style="margin-top:14px"><div><div class="big tnum">${st.have}<small>of ${st.total}</small></div><div class="muted" style="font-size:15px;margin-top:6px">${year || 'All years'} · ${ss.length} ${L.id === 'Mainline' ? 'series' : 'sets and mixes'}</div></div>${ring(st.total ? st.have / st.total : 0, Math.round(st.total ? st.have / st.total * 100 : 0) + '%')}</div>
        <div class="seg" id="lyseg">${yrs.map(y => `<button class="${y === year ? 'on' : ''}" data-y="${y}">${y || 'All'}</button>`).join('')}<span class="thumbk"></span></div>
        ${feat.length ? `<div class="sec"><h2>Featured</h2></div><div class="rail">${feat.map(c => pcard(c, 'wide')).join('')}</div>` : ''}
        <div class="sec"><h2>${L.id === 'Mainline' ? 'Series' : 'Sets'}</h2></div>
        <div class="group">${ss.map(s => { const h = s.cars.filter(own).length; return `<button class="row" data-series="${esc(s.key)}" style="--inset:76px"><div class="thumb" style="width:48px;height:48px;border-radius:10px;overflow:hidden;position:relative;flex:none">${art(s.cars.find(c => photoOf(c)) || s.cars[0])}</div><div class="rt"><b style="font-weight:600">${esc(s.name)}</b><small>${s.year} · ${h} of ${s.cars.length}</small><div class="prog${h === s.cars.length ? ' done' : ''}"><i style="width:${h / s.cars.length * 100}%"></i></div></div>${I.chev}</button>`; }).join('')}</div>`;
    },
    after: p => { animateRings(p.el); const seg = $('#lyseg', p.el); placeThumb(seg); $$('button', seg).forEach(b => b.onclick = () => { year = +b.dataset.y; p.refresh(); }); }
  };
}
function seriesPage(s) {
  return {
    title: s.name, back: 'Back',
    render: () => {
      const h = s.cars.filter(own).length;
      return `<div class="large sub" style="margin-top:2px">${esc(LINE[s.line].id)} · ${s.year} · ${h} of ${s.cars.length} collected</div>
        <div style="margin:12px 16px 0"><div class="prog${h === s.cars.length ? ' done' : ''}" style="height:6px;border-radius:3px"><i style="width:${h / s.cars.length * 100}%"></i></div></div>
        <div class="sec" style="padding-top:18px"><h2>${s.cars.length} cars</h2><button class="more" id="addall">${h === s.cars.length ? '' : 'Hunt missing'}</button></div>
        <div class="grid2">${s.cars.map(c => pcard(c)).join('')}</div>`;
    },
    after: p => { const b = $('#addall', p.el); if (b) b.onclick = () => { s.cars.filter(c => !own(c)).forEach(c => S.want[c.id] = Date.now()); save(); hud(`${s.cars.filter(c => !own(c)).length} added to Hunt`, 'acc'); }; }
  };
}

/* ---------- Car page ---------- */
function carPage(c) {
  const L = LINE[c.line];
  return {
    title: c.name, back: 'Back', overlay: true,
    right: `<button class="iconbtn" id="wantbtn" aria-label="Hunt list">${wanted(c) ? I.heartf : I.heart}</button>`,
    render: () => {
      const o = own(c); const p = photoOf(c);
      const s = SERIESMAP[c.skey];
      const others = CARS.filter(x => x.base === c.base && x.id !== c.id);
      const sib = s.cars.filter(x => x.id !== c.id);
      const rows = [
        ['Toy #', c.toy], c.col && ['Collector #', c.col], c.sn && [c.line === 'Mainline' ? 'Series #' : 'Number', c.sn],
        ['Line', L.id], ['Series', c.series], ['Year', c.year], c.color && ['Color', c.color], c.theme && ['From', c.theme],
        ...c.flagList.map(f => ['Note', FLAGNAME[f]]), c.custom && S.custom[c.id] && S.custom[c.id].notes && ['Notes', S.custom[c.id].notes],
        !c.custom && OTD[c.base] && ['Casting debut', OTD[c.base][0]], !c.custom && OTD[c.base] && OTD[c.base][1] && OTD[c.base][1] !== 'Unknown' && ['Designer', OTD[c.base][1]]
      ].filter(r => r && r[1]);
      const otd = !c.custom && OTD[c.base] && /^[a-z0-9-]+$/.test(OTD[c.base][2] || '') ? 'https://orangetrackdiecast.com/tag/' + OTD[c.base][2] + '/' : '';
      const mine = !!myPic(c);
      return `<div class="hero">${art(c, { eager: true, badge: true }).replace('<div class="art', '<div class="art').replace(/<div class="gen"/, '<div class="gen"')}</div>
        ${mine ? `<div class="credit">Your photo</div>` : dcUrl(c, 1) ? `<div class="credit">Photo: <a href="${esc(wikiUrl(c))}" target="_blank" rel="noopener">Hot Wheels Wiki</a></div>` : p ? `<div class="credit">Photo: ${esc(p.by || 'Wikimedia Commons')} · <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.lic)}</a></div>` : ''}
        <div class="dhead"><span class="caps">${esc(L.id)}${c.line === 'Mainline' ? ' · ' + esc(c.series) : ''}</span><h1>${esc(c.title)}${tags(c)}</h1><p>${c.line === 'Mainline' ? esc([c.col && '#' + c.col, c.sn && c.sn + ' in series'].filter(Boolean).join(' · ') || c.series) : esc(c.series)} · ${c.year}</p></div>
        <div id="ownbox">${ownBox(c)}</div>
        <div class="ghead">Details</div>
        <div class="group">${rows.map(([k, v]) => `<div class="row"><div class="rt"><b>${esc(k)}</b></div><span class="rv">${esc(v)}</span></div>`).join('')}</div>
        ${c.custom ? '' : `<div id="specbox">${specSheet(c)}</div>`}
        ${c.custom ? '' : valueBox(c)}
        <div class="ghead">Photos</div>
        <div class="group">
          <label class="row" style="cursor:pointer"><div class="rt"><b style="color:var(--accent)">${mine ? 'Change Your Photo' : 'Add Your Photo'}</b><small>Snap your own car. It shows everywhere in the app.</small></div><input type="file" class="picin" accept="image/*" style="display:none"></label>
          ${mine ? `<button class="row" id="rmpic"><div class="rt"><b style="color:#FF3B30">Remove Your Photo</b></div></button>` : ''}
          <a class="row" href="${esc(wikiUrl(c))}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><div class="rt"><b style="color:var(--accent)">See Diecast Photos on the Wiki</b><small>Every version of this casting, pictured</small></div>${I.chev}</a>
          ${otd ? `<a class="row" href="${esc(otd)}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><div class="rt"><b style="color:var(--accent)">See It on Orange Track Diecast</b><small>Posts and photos for this casting</small></div>${I.chev}</a>` : ''}
        </div>
        ${c.custom ? `<div class="ghead">Your car</div><div class="group"><button class="row" id="editc"><div class="rt"><b style="color:var(--accent)">Edit Details</b></div>${I.chev}</button><button class="row" id="delc"><div class="rt"><b style="color:#FF3B30">Delete This Car</b><small>Tap twice</small></div></button></div>` : ''}
        ${others.length ? `<div class="sec"><h2>Other Releases</h2></div><div class="rail">${others.map(x => pcard(x)).join('')}</div>` : ''}
        ${sib.length ? `<div class="sec"><h2>${esc(c.series)}</h2><button class="more" data-series="${esc(s.key)}">See All</button></div><div class="rail">${sib.slice(0, 12).map(x => pcard(x)).join('')}</div>` : ''}
        <div style="height:12px"></div>`;
    },
    after: p => {
      bindOwn(p, c);
      if (!c.custom && !SPECS) loadSpecs().then(() => { const b = $('#specbox', p.el); if (b) b.innerHTML = specSheet(c); });
      const pi = $('.picin', p.el); if (pi) pi.onchange = async e => { const f = e.target.files[0]; if (f) { await setPhoto(c.id, f); p.refresh(); } };
      const rm = $('#rmpic', p.el); if (rm) rm.onclick = () => { if (S.pics[c.id] === 'c' && window.HBC) HBC.delPic(c.id); delete S.pics[c.id]; save(); refreshAll(); hud('Photo removed'); };
      const ed = $('#editc', p.el); if (ed) ed.onclick = () => openCustom(c.id);
      const dl = $('#delc', p.el); let armed = false;
      if (dl) dl.onclick = () => {
        if (!armed) { armed = true; $('b', dl).textContent = 'Tap Again to Delete'; return; }
        delete S.custom[c.id]; delete S.owned[c.id]; delete S.want[c.id]; delete S.pics[c.id];
        save(); rebuildCatalog(); pop(); refreshAll(); hud('Car deleted');
      };
    }
  };
}
/* ---------- spec sheet (from each casting's wiki page) + check value links ---------- */
let SPECS = null, specP = null;
function loadSpecs() { return specP || (specP = fetchJSON('specs.json').then(j => { SPECS = j; }).catch(() => { SPECS = {}; specP = null; })); }
const WHEELS = { '5SP': '5-Spoke', '3SP': '3-Spoke', '6SP': '6-Spoke', '7SP': '7-Spoke', '10SP': '10-Spoke', RL: 'Redline', BW: 'Blackwall', RR: 'Real Riders', UH: 'Ultra Hots', LW: 'Lace', WW: 'Whitewall' };
function wheelName(w) { const k = w.replace(/^(Gold|Black|White|Red|Chrome|Blue|Silver|Yellow|Green|Orange) /, ''); return WHEELS[k] ? `${w} · ${WHEELS[k]}` : w; }
function specSheet(c) {
  if (!SPECS) return `<div class="ghead">Spec Sheet</div><div class="group"><div class="row"><div class="rt"><small>Loading specs…</small></div></div></div>`;
  const x = SPECS[c.id];
  if (!x) return `<div class="ghead">Spec Sheet</div><div class="group"><div class="row"><div class="rt"><b>No specs listed yet</b><small>The wiki doesn’t list details for this version. Tap “See Diecast Photos on the Wiki” below.</small></div></div></div>`;
  const rows = [['Tampo', x.tampo], ['Base', x.base], ['Windows', x.win], ['Interior', x.int], ['Wheels', x.wheel && wheelName(x.wheel)], ['Made in', x.country], ['Notes', x.notes]].filter(r => r[1]);
  return `<div class="ghead">Spec Sheet</div><div class="group spec">${rows.map(([k, v]) => `<div class="row"><div class="rt"><b>${k}</b></div><span class="rv">${esc(v)}</span></div>`).join('')}
    ${x.var ? `<div class="row"><div class="rt"><small>This release has known variations (wheels, base, tampo). Check the wiki for the full list.</small></div></div>` : ''}</div><div class="credit">Specs: Hot Wheels Wiki</div>`;
}
function valueQuery(c) { return ['Hot Wheels', c.base || c.name, c.line === 'Mainline' ? c.year : '', c.line === 'Mainline' || c.line === 'Other' ? '' : c.line, c.line === 'Mainline' && c.color ? c.color.split(/[&/,]| w\/| with /)[0].trim() : ''].filter(Boolean).join(' '); }
function valueBox(c) {
  const q = encodeURIComponent(valueQuery(c)), q2 = encodeURIComponent((c.base || c.name) + ' ' + c.year);
  const links = [
    ['eBay Sold Listings', 'What it actually sold for lately', `https://www.ebay.com/sch/i.html?_nkw=${q}&LH_Sold=1&LH_Complete=1&_sop=13`],
    ['hobbyDB', 'Value from verified sales (may ask you to verify you’re human)', `https://www.hobbydb.com/marketplaces/hobbydb/catalog_items?filters%5Bq%5D%5B0%5D=${q2}`],
    ['HW Price Guide', 'Few free searches a day; some prices need their paid plan', `https://hwpriceguide.com/search/?q=${encodeURIComponent(c.base || c.name).replace(/%20/g, '+')}`]
  ];
  return `<div class="ghead">Value</div><div class="group">
    ${c.year === 1968 ? `<a class="row" href="https://www.npr.org/2022/12/16/1143282569/why-hot-wheels-are-one-of-the-most-inflation-proof-toys-in-american-history" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><div class="rt"><b>Price new</b><small>1968 launch price, per NPR</small></div><span class="rv">69¢ to 89¢</span></a>` : ''}
    ${links.map(([n, d, u]) => `<a class="row" href="${esc(u)}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><div class="rt"><b style="color:var(--accent)">Check Value: ${n}</b><small>${d}</small></div>${I.chev}</a>`).join('')}
  </div>`;
}
function ownBox(c) {
  const o = own(c);
  if (!o) { const wx = S.wantx[c.id] || {}; return `<div class="actions"><button class="btn primary" id="addc">${I.plus.replace('viewBox', 'width="18" height="18" viewBox')}Add to Collection</button><button class="btn sq ${wanted(c) ? 'on' : 'gray'}" id="wantc" aria-label="Hunt list">${wanted(c) ? I.heartf : I.heart}</button></div>
    ${wanted(c) ? `<div class="ghead">On your hunt list</div><div class="group"><div class="row"><div class="rt"><b>Priority</b></div><div class="segmini">${[[1, 'Must'], [2, 'Want'], [3, 'Maybe']].map(([k, n]) => `<button class="${(wx.pr || 2) === k ? 'on' : ''}" data-pr="${k}">${n}</button>`).join('')}</div></div><label class="row"><div class="rt"><b>Max I’ll pay</b></div><input class="inl" id="maxp" inputmode="decimal" placeholder="$" value="${wx.max != null ? esc(wx.max) : ''}"></label></div>` : ''}`; }
  return `<div class="ghead">In your collection</div><div class="group fadein">
    <div class="row"><div class="rt"><b>Quantity</b></div><span class="rv tnum" style="margin-right:8px">${o.q}</span><div class="stepper"><button id="qm" aria-label="One less">${I.minus}</button><i></i><button id="qp" aria-label="One more">${I.plus}</button></div></div>
    <div class="row"><div class="rt"><b>Condition</b></div><div class="segmini">${['carded', 'loose'].map(k => `<button class="${o.cond === k ? 'on' : ''}" data-cond="${k}">${k === 'carded' ? 'Carded' : 'Loose'}</button>`).join('')}</div></div>
    ${WEB ? `<div class="row"><div class="rt"><b>Up for Trade</b><small>Friends see it in your trade list</small></div><button class="switch${o.tr ? ' on' : ''}" id="trsw" aria-label="Up for trade"><i></i></button></div>` : ''}
    <div class="row"><div class="rt"><b>Added</b></div><span class="rv">${new Date(o.t).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span></div>
  </div>
  <div class="ghead">Purchase and storage</div><div class="group">
    ${[['Paid', o.paid != null ? money(o.paid) : ''], ['Worth', o.worth != null ? money(o.worth) : ''], ['Bought at', o.where], ['Date bought', o.bought ? fmtDate(o.bought) : ''], ['Stored in', o.bin], ['Notes', o.note]].map(([k, v]) => `<div class="row"><div class="rt"><b>${k}</b></div><span class="rv${v ? '' : ' faint'}">${v ? esc(v) : 'Add'}</span></div>`).join('')}
    <button class="row" id="editx"><div class="rt"><b style="color:var(--accent)">Edit Purchase and Storage</b></div>${I.chev}</button>
  </div>`;
}
function bindOwn(p, c) {
  const box = $('#ownbox', p.el);
  const redraw = () => { box.innerHTML = ownBox(c); bindOwn(p, c); };
  const add = $('#addc', box); if (add) add.onclick = () => { toggleOwn(c.id); redraw(); };
  $$('[data-pr]', box).forEach(b => b.onclick = () => { S.wantx[c.id] = { ...(S.wantx[c.id] || {}), pr: +b.dataset.pr }; save(); redraw(); });
  const mp = $('#maxp', box); if (mp) mp.onchange = () => { const v = parseMoney(mp.value); S.wantx[c.id] = { ...(S.wantx[c.id] || {}) }; if (v == null) delete S.wantx[c.id].max; else S.wantx[c.id].max = v; save(); };
  const w = $('#wantc', box); if (w) w.onclick = () => { toggleWant(c.id); redraw(); $('#wantbtn', p.el).innerHTML = wanted(c) ? I.heartf : I.heart; };
  const wb = $('#wantbtn', p.el); if (wb) wb.onclick = () => { toggleWant(c.id); wb.innerHTML = wanted(c) ? I.heartf : I.heart; redraw(); };
  const qm = $('#qm', box), qp = $('#qp', box);
  if (qp) qp.onclick = () => { S.owned[c.id].q++; save(); redraw(); };
  if (qm) qm.onclick = () => { if (S.owned[c.id].q > 1) S.owned[c.id].q--; else { delete S.owned[c.id]; hud('Removed from Collection'); } save(); redraw(); };
  $$('[data-cond]', box).forEach(b => b.onclick = () => { S.owned[c.id].cond = b.dataset.cond; save(); redraw(); });
  const ex = $('#editx', box); if (ex) ex.onclick = () => openOwnDetails(c, redraw);
  const tr = $('#trsw', box); if (tr) tr.onclick = () => { if (S.owned[c.id].tr) delete S.owned[c.id].tr; else S.owned[c.id].tr = 1; save(); redraw(); hud(S.owned[c.id].tr ? 'Up for trade' : 'Not for trade'); };
}

/* ---------- Checklist: every line, every year; list or tap-grid ---------- */
const CL = (() => { try { return JSON.parse(localStorage.getItem('hb-cl')) || {}; } catch (e) { return {}; } })();
function clSave() { try { localStorage.setItem('hb-cl', JSON.stringify(CL)); } catch (e) {} }
ROOT.checklist = () => {
  let show = 'all';
  const num = c => parseInt(c.sn) || parseInt(c.col) || 999;
  const lineOpts = () => LINEOPTS.filter(l => l !== 'Other' || CARS.some(c => c.line === 'Other'));
  const pool = () => CARS.filter(c => !CL.line || c.line === CL.line);
  const pick = () => {
    if (CL.line && !LINE[CL.line]) CL.line = '';
    const ys = [...new Set(pool().map(c => c.year))].sort((a, b) => b - a);
    const big = pool().length > 900;
    if (CL.yr && !ys.includes(CL.yr)) CL.yr = 0;
    if (!CL.yr && big) CL.yr = ys.find(y => y <= new Date().getFullYear()) || ys[0];
    return { ys, big };
  };
  const cur = () => pool().filter(c => !CL.yr || c.year === CL.yr);
  return {
    title: 'Checklist',
    largeRight: `<button class="btn tinted" id="storemode" style="height:34px;padding:0 14px;font-size:15px;border-radius:17px;margin-bottom:4px">Store List</button>`,
    render: () => {
      if (CL.line === undefined) CL.line = 'Mainline';
      const { ys, big } = pick();
      const all = cur();
      const have = all.filter(own).length;
      const list = all.filter(c => show === 'all' || (show === 'missing' ? !own(c) : own(c)));
      const lchips = `<div class="chips">${['', ...lineOpts()].map(l => `<button class="chip${l === CL.line ? ' on' : ''}" data-cl="${esc(l)}">${l ? esc(LINE[l].short) : 'All lines'}</button>`).join('')}</div>`;
      const ychips = `<div class="chips" style="padding-top:4px">${(big ? ys : [0, ...ys]).map(y => { const n = y ? pool().filter(c => c.year === y) : pool(); const h = n.filter(own).length; return `<button class="chip${y === CL.yr ? ' on' : ''}" data-cy="${y}">${y ? `${y} · ${h}/${n.length}` : `All years · ${h}/${n.length}`}</button>`; }).join('')}</div>`;
      const seg = `<div class="seg" id="bseg">${[['all', 'All ' + all.length], ['missing', 'Missing ' + (all.length - have)], ['have', 'Have ' + have]].map(([k, n]) => `<button class="${k === show ? 'on' : ''}" data-m="${k}">${n}</button>`).join('')}<span class="thumbk"></span></div>`;
      const vt = `<div class="vtog"><button class="${CL.view !== 'grid' ? 'on' : ''}" data-v="list">List</button><button class="${CL.view === 'grid' ? 'on' : ''}" data-v="grid">Tap Grid</button></div>`;
      const groups = {};
      list.forEach(c => { const k = c.year + '|' + c.line + '|' + c.series; (groups[k] = groups[k] || []).push(c); });
      const keys = Object.keys(groups).sort((a, b) => { const [ya, la, sa] = a.split('|'), [yb, lb, sb] = b.split('|'); return yb - ya || LINEOPTS.indexOf(la) - LINEOPTS.indexOf(lb) || sa.localeCompare(sb, undefined, { numeric: true }); });
      const tile = c => { const o = own(c); return `<button class="gtile${o ? ' on' : ''}" data-tog="${esc(c.id)}" aria-pressed="${o ? 'true' : 'false'}"><div class="pa">${art(c)}<span class="ck">${I.check}</span></div><b>${esc(c.title)}</b><small>${esc([c.sn && '#' + c.sn, c.col && !c.sn && '#' + c.col, c.color].filter(Boolean).join(' · ') || c.series)}</small></button>`; };
      const body = keys.map(k => {
        const cs = groups[k].sort((a, b) => num(a) - num(b));
        const [y, l, sname] = k.split('|');
        const full = SERIESMAP[l + '|' + sname + '|' + y]; const h = full ? full.cars.filter(own).length : 0;
        const head = `<div class="ghead">${esc(y)} · ${esc(CL.line ? sname.replace(l + ' ', '').replace(/^\d{4} /, '') : LINE[l].short + ' · ' + sname.replace(/^\d{4} /, ''))}<span style="float:right" data-sk="${esc(l + '|' + sname + '|' + y)}">${h} of ${full ? full.cars.length : cs.length}</span></div>`;
        return head + (CL.view === 'grid' ? `<div class="tgrid">${cs.map(tile).join('')}</div>` : `<div class="group">${cs.map(c => carRow(c, { sub: `${c.sn ? '#' + c.sn + ' · ' : c.col ? '#' + c.col + ' · ' : ''}${c.color || c.series}` })).join('')}</div>`);
      }).join('');
      const pct = all.length ? have / all.length : 0;
      return `<div class="large sub" style="margin-top:2px">Pick a line and year. ${CL.view === 'grid' ? 'Tap a tile to mark it owned.' : 'Tap + when you have one.'}</div>
        ${lchips}${ychips}
        <div class="summary" style="margin-top:10px"><div><div class="big tnum">${have}<small>of ${all.length}</small></div><div class="muted" style="font-size:15px;margin-top:6px">${esc(CL.line ? LINE[CL.line].short : 'All lines')} · ${CL.yr || 'all years'} · ${all.length - have} to find</div></div>${ring(pct, Math.round(pct * 100) + '%')}</div>
        ${seg}${vt}
        ${body || `<div class="empty"><b>${show === 'missing' ? 'Nothing missing here' : 'None yet'}</b>${show === 'missing' ? 'You have every one in this view.' : 'Switch to All and mark the ones you own.'}</div>`}
        <div class="foot" style="padding-top:18px">${CL.line === 'Boulevard' ? '2014 to 2019 had no Boulevard line. ' : ''}List: Hot Wheels Wiki. Missing a car? Add it yourself from the Add button.</div>`;
    },
    after: p => {
      animateRings(p.el);
      const seg = $('#bseg', p.el); placeThumb(seg);
      $$('button', seg).forEach(b => b.onclick = () => { show = b.dataset.m; p.refresh(); });
      $$('[data-cl]', p.el).forEach(b => b.onclick = () => { CL.line = b.dataset.cl; CL.yr = 0; clSave(); p.refresh(); stagger(p.sc); haptic(6); });
      $$('[data-cy]', p.el).forEach(b => b.onclick = () => { CL.yr = +b.dataset.cy; clSave(); p.refresh(); stagger(p.sc); haptic(6); });
      $$('[data-v]', p.el).forEach(b => b.onclick = () => { CL.view = b.dataset.v; clSave(); p.refresh(); stagger(p.sc); haptic(6); });
      $$('[data-tog]', p.el).forEach(b => b.onclick = e => {
        e.stopPropagation(); const id = b.dataset.tog; toggleOwn(id, null); if (S.owned[id]) burstAt($('.ck', b));
        const o = !!S.owned[id]; b.classList.toggle('on', o); b.setAttribute('aria-pressed', o);
        const all = cur(), h = all.filter(own).length, pct = all.length ? h / all.length : 0;
        const st = $('.summary .big', p.el); if (st) st.innerHTML = `${h}<small>of ${all.length}</small>`;
        const mu = $('.summary .muted', p.el); if (mu) mu.textContent = `${CL.line ? LINE[CL.line].short : 'All lines'} · ${CL.yr || 'all years'} · ${all.length - h} to find`;
        const rg = $('.summary .ring', p.el); if (rg) { rg.outerHTML = ring(pct, Math.round(pct * 100) + '%'); animateRings(p.el); }
        const sb = $$('#bseg button', p.el); if (sb.length === 3) { sb[1].textContent = 'Missing ' + (all.length - h); sb[2].textContent = 'Have ' + h; }
        const sk = BYID[id] && BYID[id].skey, sp = sk && $$('[data-sk]', p.el).find(x => x.dataset.sk === sk); if (sp) { const ss = SERIESMAP[sk]; sp.textContent = ss.cars.filter(own).length + ' of ' + ss.cars.length; }
        const yc = $('[data-cy].on', p.el); if (yc) { const n = +yc.dataset.cy ? pool().filter(c => c.year === +yc.dataset.cy) : pool(); yc.textContent = `${+yc.dataset.cy || 'All years'} · ${n.filter(own).length}/${n.length}`; }
      });
      const on = $('[data-cy].on', p.el); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
      const onl = $('[data-cl].on', p.el); if (onl) onl.scrollIntoView({ inline: 'center', block: 'nearest' });
      $('#storemode', p.el).onclick = () => storeList(cur(), (CL.line ? LINE[CL.line].short : 'All lines') + (CL.yr ? ' ' + CL.yr : ''));
    }
  };
};
function storeList(scope, label) {
  const miss = (scope || CARS.filter(c => c.line === 'Boulevard')).filter(c => !own(c)).sort((a, b) => b.year - a.year || (parseInt(a.sn) || parseInt(a.col) || 999) - (parseInt(b.sn) || parseInt(b.col) || 999)).slice(0, 600);
  const ids = new Set(miss.map(c => c.id));
  const wants = Object.keys(S.want).map(id => BYID[id]).filter(c => c && !ids.has(c.id) && !own(c));
  const row = c => `<div class="srow" data-sid="${esc(c.id)}"><span class="snum">${esc(c.sn || c.col || '–')}</span><span class="sname"><b>${esc(c.title)}</b><small>${c.year} · ${esc(LINE[c.line].short)} · ${esc(c.series.replace(c.line + ' ', ''))}${c.color ? ' · ' + esc(c.color) : ''}${c.toy && !c.custom ? ' · ' + esc(c.toy) : ''}</small></span><button class="sgot" data-got="${esc(c.id)}">Got it</button></div>`;
  const sh = openSheet(`Missing · ${miss.length} · ${label || 'Boulevard'}`, `<div class="slist">${miss.map(row).join('')}${wants.length ? `<div class="ghead">Also hunting</div>${wants.map(row).join('')}` : ''}</div>`);
  sh.classList.add('tall');
  $$('[data-got]', sh).forEach(b => b.onclick = e => {
    e.stopPropagation(); const id = b.dataset.got;
    S.owned[id] = { q: 1, cond: 'carded', t: Date.now() }; delete S.want[id]; save(); haptic(10); burstAt(b); celebrate(BYID[id]);
    const r = b.closest('.srow'); r.classList.add('gone'); setTimeout(() => r.remove(), 380); hud('Got it'); refreshAll();
  });
}

/* ---------- Hunt ---------- */
ROOT.hunt = () => {
  let mode = 'list';
  return {
    title: 'Hunt',
    render: () => {
      const seg = `<div class="seg" id="hseg"><button class="${mode === 'list' ? 'on' : ''}" data-m="list">Hunt List</button><button class="${mode === 'sets' ? 'on' : ''}" data-m="sets">Finish Sets</button><button class="${mode === 'chase' ? 'on' : ''}" data-m="chase">Chase</button><span class="thumbk"></span></div>`;
      let body = '';
      if (mode === 'list') {
        const pr = id => (S.wantx[id] && S.wantx[id].pr) || 2;
        const ws = Object.keys(S.want).filter(id => BYID[id]).map(id => BYID[id]).sort((a, b) => pr(a.id) - pr(b.id) || S.want[b.id] - S.want[a.id]);
        body = `<div class="group" style="margin-top:14px"><button class="row" data-tab="checklist"><div class="rt"><b style="font-weight:600">Missing from your checklists</b><small>Any line, any year, plus a store list</small></div>${I.chev}</button></div>` +
          (ws.length ? [1, 2, 3].map(k => { const g = ws.filter(c => pr(c.id) === k); return g.length ? `<div class="ghead">${['', 'Must have', 'Want', 'Maybe'][k]} · ${g.length}</div><div class="group">${g.map(c => carRow(c, { sub: [sub(c), S.wantx[c.id] && S.wantx[c.id].max != null ? 'max ' + money(S.wantx[c.id].max) : ''].filter(Boolean).join(' · ') })).join('')}</div>` : ''; }).join('')
          : `<div class="empty" style="padding-top:40px">${I.heart.replace('viewBox', 'style="width:54px;height:54px" viewBox')}<b>Nothing else on your list</b>Tap the heart on any car to hunt for it.</div>`);
      } else if (mode === 'sets') {
        const close = SERIES.map(s => ({ s, h: s.cars.filter(own).length })).filter(x => x.s.cars.length > 1 && x.h && x.h < x.s.cars.length && x.h / x.s.cars.length >= .5).sort((a, b) => (a.s.cars.length - a.h) - (b.s.cars.length - b.h) || b.s.year - a.s.year).slice(0, 12);
        body = close.length ? close.map(({ s, h }) => `<div class="ghead"><button data-series="${esc(s.key)}" style="text-transform:uppercase;letter-spacing:.02em;font-size:13px;color:var(--label2)">${esc(s.name)} · ${s.year} · ${s.cars.length - h} to go</button></div><div class="group">${s.cars.filter(c => !own(c)).map(c => carRow(c)).join('')}</div>`).join('')
          : `<div class="empty"><b>No sets half done yet</b>Sets show up here once you own half of one.</div>`;
      } else {
        const yMax = 2026;
        const ch = CARS.filter(c => (c.flagList.includes('STH') || c.flagList.includes('TH')) && c.year === yMax).sort((a, b) => (b.flagList.includes('STH') - a.flagList.includes('STH')) || a.name.localeCompare(b.name));
        body = `<div class="note">${I.info}<div>Treasure Hunts carry a low-production flame symbol on the card. Super Treasure Hunts have Spectraflame paint, Real Riders tires, “TH” on the car and a gold flame on the card.</div></div><div class="ghead">${yMax} Treasure Hunts · ${ch.filter(own).length} of ${ch.length}</div><div class="group">${ch.map(c => carRow(c)).join('')}</div>`;
      }
      return seg + body;
    },
    after: p => { const seg = $('#hseg', p.el); placeThumb(seg); $$('button', seg).forEach(b => b.onclick = () => { mode = b.dataset.m; p.refresh(); }); }
  };
};

/* ---------- sheets ---------- */
function openSheet(title, html) {
  const ov = $('#overlay');
  ov.innerHTML = `<div class="scrim"></div><div class="sheet" role="dialog" aria-label="${esc(title)}"><div class="grab"></div><div class="sh"><h3>${esc(title)}</h3><button class="x" aria-label="Close">${I.x}</button></div><div class="sb">${html}</div></div>`;
  const sh = $('.sheet', ov), sc = $('.scrim', ov);
  requestAnimationFrame(() => requestAnimationFrame(() => { sh.classList.add('on'); sc.classList.add('on'); }));
  sc.onclick = closeSheet; $('.x', sh).onclick = closeSheet;
  // drag down to dismiss
  let y0 = null, dy = 0;
  $('.grab', sh).parentElement.addEventListener('touchstart', e => { if ($('.sb', sh).scrollTop > 0) return; y0 = e.touches[0].clientY; sh.style.transition = 'none'; }, { passive: true });
  sh.addEventListener('touchmove', e => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transform = `translateY(${dy}px)`; }, { passive: true });
  sh.addEventListener('touchend', () => { if (y0 == null) return; sh.style.transition = ''; sh.style.transform = ''; if (dy > 120) closeSheet(); y0 = null; dy = 0; });
  return sh;
}
function closeSheet() {
  const ov = $('#overlay'); const sh = $('.sheet', ov), sc = $('.scrim', ov);
  if (!sh) return; sh.classList.remove('on'); sc.classList.remove('on');
  setTimeout(() => { if (!$('.sheet.on', ov)) ov.innerHTML = ''; }, 450);
}
function openMe() {
  const credits = Object.entries(PHOTOS.cast).filter(([k, p]) => p.kind !== 'real');
  const n = Object.keys(S.owned).length;
  const who = WEB && window.HBC && HBC.member ? HBC.member.name : '';
  const sh = openSheet('Your Data', `
    <div class="acard"><span class="av">${who ? esc(who[0].toUpperCase()) : I.car}</span><div><b>${who ? esc(who) : 'Your Garage'}</b><small>${Object.values(S.owned).reduce((a, o) => a + o.q, 0).toLocaleString()} cars · ${Object.keys(S.want).length} on the hunt</small></div></div>
    <div class="note" style="margin-top:4px">${I.info}<div id="syncline">${esc(syncText())}</div></div>
    <div class="ghead" style="padding-left:16px">Theme</div>
    <div class="themes">${THEMES.map(([k, n, a, b]) => `<button class="theme${curTheme() === k ? ' on' : ''}" data-theme-pick="${k}"><i style="background:linear-gradient(135deg,${a},${b});box-shadow:0 0 14px ${a}88"></i>${n}</button>`).join('')}</div>
    ${WEB ? `<div class="group" style="margin-top:14px">${window.HBC && HBC.member
      ? `<div class="row"><div class="rt"><b>Signed in as ${esc(HBC.member.name)}</b><small>${esc(HBC.user.email || '')}</small></div></div><button class="row" id="signout"><div class="rt"><b style="color:#FF3B30">Sign Out</b><small>Your collection stays safe in the cloud</small></div></button>`
      : `<button class="row" id="acct2"><div class="rt"><b style="color:var(--accent)">Turn On Cloud Backup</b><small>Sign in once. Every change saves itself. New phone? Sign in, it’s all back.</small></div>${I.chev}</button>`}</div>` : ''}
    <div class="group" style="margin-top:14px"><button class="row" id="ownadd2"><div class="rt"><b style="color:var(--accent)">Add Any Car Yourself</b><small>Customs, store finds, anything not in the catalog</small></div>${I.chev}</button></div>
    ${WEB && !standalone() ? `<div class="group" style="margin-top:14px"><button class="row" id="inst2"><div class="rt"><b style="color:var(--accent)">Add to Home Screen</b><small>Opens like a real app, works offline</small></div>${I.chev}</button></div>` : ''}
    <div class="ghead">Backup</div>
    <div class="group">
      <button class="row" id="bk"><div class="rt"><b style="color:var(--accent)">Save Backup File</b><small>Everything: ${n} cars, quantities, hunt list, cars you added</small></div></button>
      <button class="row" id="csv"><div class="rt"><b style="color:var(--accent)">Export Spreadsheet (CSV)</b><small>Opens in Excel or Google Sheets</small></div></button>
      <label class="row" style="cursor:pointer"><div class="rt"><b style="color:var(--accent)">Import Spreadsheet (CSV)</b><small>From Excel, Google Sheets or another app</small></div><input type="file" id="csvin" accept=".csv,text/csv,text/plain" style="display:none"></label>
      <label class="row" style="cursor:pointer"><div class="rt"><b style="color:var(--accent)">Restore From Backup</b><small>Adds a backup file's cars to this collection</small></div><input type="file" id="restore" accept=".json,application/json" style="display:none"></label>
    </div>
    <div class="ghead">Danger zone</div>
    <div class="group"><button class="row" id="wipe"><div class="rt"><b style="color:#FF3B30">Erase Collection</b><small>Tap twice. Save a backup first.</small></div></button></div>
    <div class="ghead">Sources</div>
    <div class="group">
      <div class="row"><div class="rt"><b>Catalog</b><small>Hot Wheels Wiki · CC BY-SA 3.0 · ${CARS.length.toLocaleString()} cars</small></div></div>
      <div class="row"><div class="rt"><b>Casting debut and designer</b><small>Orange Track Diecast casting database</small></div></div>
      <div class="row"><div class="rt"><b>Diecast photos</b><small>Your own, plus a link to the Hot Wheels Wiki on every car</small></div></div>
      ${credits.length ? `<button class="row" id="credits"><div class="rt"><b>Photo Credits</b><small>${credits.length} photos · Wikimedia Commons</small></div>${I.chev}</button>` : ''}
    </div>
    <div class="foot" style="text-align:center;padding-top:18px">HaulBook · personal build · not affiliated with Mattel.</div>`);
  const dl = async (filename, data, type) => {
    try {
      const d = await claude.use('downloads');
      if (d) { await d.save({ filename, data: new Blob([data], { type }) }); hud('Saved ' + filename); return; }
    } catch (e) { if (e && /declin|cancel|abort/i.test(String(e.message || e))) return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = filename; document.body.appendChild(a); a.click(); a.remove(); hud('Saved ' + filename);
  };
  const stamp = new Date().toISOString().slice(0, 10);
  $('#bk', sh).onclick = () => dl(`haulbook-backup-${stamp}.json`, JSON.stringify({ app: 'HaulBook', v: 4, saved: new Date().toISOString(), owned: S.owned, want: S.want, wantx: S.wantx, custom: S.custom, pics: S.pics, cars: Object.keys({ ...S.owned, ...S.want }).filter(id => BYID[id]).map(id => ({ id, toy: BYID[id].toy, name: BYID[id].name, year: BYID[id].year })) }, null, 1), 'application/json');
  $('#csv', sh).onclick = () => {
    const head = 'toy,name,line,series,number,year,collector_no,color,qty,condition,added,paid,worth,bought_at,date_bought,storage,notes\n';
    const body = Object.keys(S.owned).filter(id => BYID[id]).map(id => { const c = BYID[id], o = S.owned[id]; return [c.toy, c.name, c.line, c.series, c.sn, c.year, c.col, c.color, o.q, o.cond, new Date(o.t).toISOString().slice(0, 10), o.paid ?? '', o.worth ?? '', o.where || '', o.bought || '', o.bin || '', o.note || ''].map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','); }).join('\n');
    dl(`haulbook-collection-${stamp}.csv`, head + body, 'text/csv');
  };
  $('#restore', sh).onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text()); let k = 0;
      for (const [id, o] of Object.entries(j.owned || {})) if (BYID[id] && o && typeof o === 'object') { S.owned[id] = { q: Math.max(1, +o.q || 1), cond: o.cond === 'loose' ? 'loose' : 'carded', t: +o.t || Date.now(), ...(o.tr ? { tr: 1 } : {}), ...cleanX(o) }; k++; }
      for (const [id, u] of Object.entries(j.custom || {})) if (/^my-[a-z0-9]+$/.test(id) && u && typeof u.name === 'string') S.custom[id] = cleanCustom(u);
      for (const [id, v] of Object.entries(j.pics || {})) if (typeof v === 'string') S.pics[id] = v;
      rebuildCatalog();
      for (const [id, o] of Object.entries(j.owned || {})) if (BYID[id] && !S.owned[id] && o && typeof o === 'object') { S.owned[id] = { q: Math.max(1, +o.q || 1), cond: o.cond === 'loose' ? 'loose' : 'carded', t: +o.t || Date.now() }; k++; }
      for (const [id, t] of Object.entries(j.want || {})) if (BYID[id] && !S.owned[id]) S.want[id] = +t || Date.now();
      for (const [id, w] of Object.entries(j.wantx || {})) if (S.want[id] && w && typeof w === 'object') S.wantx[id] = { ...(w.pr ? { pr: Math.min(3, Math.max(1, +w.pr)) } : {}), ...(parseMoney(w.max) != null ? { max: parseMoney(w.max) } : {}) };
      save(); refreshAll(); closeSheet(); hud(`Restored ${k} cars`);
    } catch (err) { hud('That file isn’t a HaulBook backup', 'acc'); }
  };
  $('#csvin', sh).onchange = async e => { const f = e.target.files[0]; if (!f) return; closeSheet(); setTimeout(async () => openImport(await f.text()), 380); };
  $$('[data-theme-pick]', sh).forEach(b => b.onclick = () => { setTheme(b.dataset.themePick); $$('[data-theme-pick]', sh).forEach(x => x.classList.toggle('on', x === b)); haptic(8); });
  const a2 = $('#acct2', sh); if (a2) a2.onclick = () => { closeSheet(); setTimeout(openAccount, 380); };
  const so = $('#signout', sh); if (so) so.onclick = async () => { await HBC.signOut(); closeSheet(); refreshAll(); hud('Signed out'); };
  const i2 = $('#inst2', sh); if (i2) i2.onclick = () => { closeSheet(); setTimeout(openInstall, 380); };
  $('#ownadd2', sh).onclick = () => { closeSheet(); setTimeout(() => openCustom(), 380); };
  let armed = false;
  $('#wipe', sh).onclick = () => {
    if (!armed) { armed = true; $('#wipe b', sh).textContent = 'Tap Again to Erase Everything'; setTimeout(() => { armed = false; const b = $('#wipe b', sh); if (b) b.textContent = 'Erase Collection'; }, 4000); return; }
    S.owned = {}; S.want = {}; S.pics = {}; S.custom = {}; save(); rebuildCatalog(); closeSheet(); refreshAll(); hud('Collection erased');
  };
  const crb = $('#credits', sh); if (crb) crb.onclick = () => {
    $('.sb', sh).innerHTML = `<div class="group">${credits.sort((a, b) => a[0].localeCompare(b[0])).map(([k, p]) => `<a class="row" href="${esc(p.url)}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><div class="rt"><b>${esc(k)}</b><small>${esc(p.by || 'Unknown')} · ${esc(p.lic)}${p.kind === 'real' ? ' · real car' : ''}</small></div>${I.chev}</a>`).join('')}</div>`;
  };
}
/* ---------- your photos: stored in your account (assets), or shrunk and kept with the car if that's not available ---------- */
async function shrink(file, max, q) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  return cv;
}
let ASSETS;
async function assetsNs() {
  if (ASSETS !== undefined) return ASSETS;
  if (!window.claude || !claude.use) return (ASSETS = null);
  ASSETS = await Promise.race([claude.use('assets').catch(() => null), sleep(8000).then(() => null)]);
  return ASSETS;
}
async function setPhoto(id, file) {
  hud('Saving photo…');
  if (WEB) {
    try {
      const cv = await shrink(file, 720, .72); const d = cv.toDataURL('image/jpeg', .72);
      if (window.HBC && HBC.member) { await HBC.putPic(id, d); S.pics[id] = 'c'; }
      else S.pics[id] = d;
      save(); refreshAll(); hud(window.HBC && HBC.member ? 'Photo saved and backed up' : 'Photo saved on this phone');
    } catch (e) { hud('Couldn’t save that photo', 'acc'); }
    return;
  }
  try {
    const a = await assetsNs();
    if (a) {
      const cv = await shrink(file, 1000, .85);
      const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', .85));
      const up = await a.upload(blob);
      if (up && /^[A-Za-z0-9_-]+$/.test(up.id)) { S.pics[id] = up.id; save(); refreshAll(); hud('Photo saved'); return; }
    }
  } catch (e) {}
  try {
    const cv = await shrink(file, 420, .72);
    S.pics[id] = cv.toDataURL('image/jpeg', .72); save(); refreshAll(); hud('Photo saved');
  } catch (e) { hud('Couldn’t read that photo', 'acc'); }
}

/* ---------- add any car yourself ---------- */
function cleanCustom(u) {
  const t = (v, n) => String(v ?? '').trim().slice(0, n);
  return { name: t(u.name, 80), line: LINE[u.line] ? u.line : 'Other', year: Math.min(2100, Math.max(1968, parseInt(u.year) || new Date().getFullYear())), series: t(u.series, 60), sn: t(u.sn, 12), toy: t(u.toy, 10).toUpperCase().replace(/[^A-Z0-9]/g, ''), color: t(u.color, 40), notes: t(u.notes, 300) };
}
function openCustom(editId, pre = {}) {
  const u = editId ? S.custom[editId] : { name: pre.name || '', toy: pre.toy || '', line: 'Mainline', year: new Date().getFullYear() };
  const f = (id, label, val, attrs = '') => `<label class="fld"><span>${label}</span><input id="${id}" value="${esc(val ?? '')}" ${attrs}></label>`;
  const sh = openSheet(editId ? 'Edit Car' : 'Add Any Car', `
    <div class="form">
      ${f('cu-name', 'Name', u.name, 'placeholder="Like ’69 Camaro custom" maxlength="80" autocomplete="off"')}
      <label class="fld"><span>Line</span><select id="cu-line">${LINEOPTS.map(l => `<option value="${esc(l)}"${l === u.line ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
      <div class="two">${f('cu-year', 'Year', u.year, 'inputmode="numeric" maxlength="4"')}${f('cu-toy', 'Toy #', u.toy, 'placeholder="Optional" maxlength="10" autocapitalize="characters"')}</div>
      <div class="two">${f('cu-series', 'Series or set', u.series, 'placeholder="Optional" maxlength="60"')}${f('cu-sn', 'Number', u.sn, 'placeholder="Like 3/5" maxlength="12"')}</div>
      ${f('cu-color', 'Color', u.color, 'placeholder="Optional" maxlength="40"')}
      <label class="fld"><span>Notes</span><textarea id="cu-notes" rows="2" maxlength="300" placeholder="Where you found it, what you paid, anything">${esc(u.notes || '')}</textarea></label>
      ${editId ? '' : `<label class="fld pick"><span>Photo</span><input type="file" id="cu-pic" accept="image/*"></label>
      <label class="chk"><input type="checkbox" id="cu-own" checked> I have this one</label>`}
      <div class="err" id="cu-err"></div>
      <button class="btn primary" id="cu-save" style="width:100%;margin-top:6px">${editId ? 'Save Changes' : 'Add Car'}</button>
    </div>`);
  setTimeout(() => { const n = $('#cu-name', sh); if (n && !n.value) n.focus(); }, 450);
  $('#cu-save', sh).onclick = async () => {
    const v = id => $('#' + id, sh).value;
    const rec = cleanCustom({ name: v('cu-name'), line: v('cu-line'), year: v('cu-year'), series: v('cu-series'), sn: v('cu-sn'), toy: v('cu-toy'), color: v('cu-color'), notes: v('cu-notes') });
    if (!rec.name) { $('#cu-err', sh).textContent = 'Give it a name first.'; return; }
    const id = editId || 'my-' + Date.now().toString(36);
    S.custom[id] = rec;
    if (!editId && $('#cu-own', sh).checked) { S.owned[id] = { q: 1, cond: 'carded', t: Date.now() }; }
    save(); rebuildCatalog();
    const file = !editId && $('#cu-pic', sh).files[0];
    closeSheet();
    if (file) await setPhoto(id, file);
    refreshAll(); hud(editId ? 'Saved' : 'Car added');
    if (editId) { const st = stacks[curTab]; const top = st[st.length - 1]; if (top) { pop(); setTimeout(() => push(carPage(BYID[id])), 380); } }
    else push(carPage(BYID[id]));
  };
}
/* ---------- website build: keep data, install help ---------- */
let instEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instEvt = e; });
function standalone() { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }
function webSetup() {
  try { const jc = new URLSearchParams(location.search).get('join'); if (jc) { localStorage.setItem('hb-join', jc.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 20)); history.replaceState(null, '', location.pathname); } } catch (e) {}
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (standalone()) return;
  let seen = 0; try { seen = +localStorage.getItem('hb-inst') || 0; } catch (e) {}
  if (Date.now() - seen < 3 * 864e5) return;
  setTimeout(() => { try { localStorage.setItem('hb-inst', Date.now()); } catch (e) {} openInstall(); }, seen ? 2600 : 1400);
}
function joinCode() { try { return localStorage.getItem('hb-join') || ''; } catch (e) { return ''; } }
function openInstall() {
  const ua = navigator.userAgent;
  const ios = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /android/i.test(ua);
  const inApp = /FBAN|FBAV|Instagram|Snapchat|Line\/|MicroMessenger|TikTok|; wv\)/i.test(ua);
  const iosOther = ios && /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
  const share = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/></svg>';
  const plus = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
  const dots = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
  const step = (n, ic, html) => `<li class="istep"><span class="inum">${n}</span><span class="iic">${ic}</span><span class="itx">${html}</span></li>`;
  let steps, title = ios ? 'Install on your iPhone' : android ? 'Install on your Android' : 'Install on your phone';
  if (inApp) steps = `<p class="iwarn">You opened this inside another app. Install only works from ${ios ? 'Safari' : 'Chrome'}.</p><ol class="isteps">${step(1, dots, `Tap the <b>⋯</b> or <b>⋮</b> menu in this app`)}${step(2, share, `Tap <b>Open in ${ios ? 'Safari' : 'Chrome'}</b> (or Open in Browser)`)}${step(3, plus, 'Then follow the steps that pop up there')}</ol>`;
  else if (ios) steps = `<ol class="isteps">${step(1, share, iosOther ? 'Tap the <b>Share</b> button (top right or bottom of the browser)' : 'Tap the <b>Share</b> button at the bottom of Safari')}${step(2, plus, 'Scroll down and tap <b>Add to Home Screen</b>')}${step(3, '<img src="icon-192.png" alt="" width="22" height="22" style="border-radius:6px">', 'Tap <b>Add</b>, then open HaulBook from your home screen')}</ol>`;
  else if (instEvt) steps = `<button class="btn primary" id="instgo" style="width:100%">Install HaulBook</button><p class="foot" style="padding:10px 4px 0">One tap. It lands on your home screen like any app.</p>`;
  else if (android) steps = `<ol class="isteps">${step(1, dots, 'Tap the <b>⋮</b> menu at the top right of Chrome')}${step(2, plus, 'Tap <b>Install app</b> or <b>Add to Home screen</b>')}${step(3, '<img src="icon-192.png" alt="" width="22" height="22" style="border-radius:6px">', 'Tap <b>Install</b>, then open HaulBook from your home screen')}</ol>`;
  else steps = `<p class="foot" style="padding:0 4px 10px">HaulBook is made for your phone. Open this same link on your iPhone (in Safari) or Android (in Chrome), and the steps will show up there.</p>`;
  const code = joinCode();
  const sh = openSheet(title, `
    <div class="inst">
      <div class="inst-ic"><img src="icon-192.png" alt=""></div>
      <p>Free, no app store. It opens full screen like a real app and works offline.</p>
      ${steps}
      ${code ? `<div class="icode">Your group code: <b>${esc(code)}</b><small>You’ll type it once when you make your account in the app.</small></div>` : ''}
      <button class="btn gray" id="instno" style="width:100%;margin-top:12px">${ios || android ? 'Not now' : 'Got it'}</button>
    </div>`);
  const go = $('#instgo', sh); if (go) go.onclick = async () => { instEvt.prompt(); await instEvt.userChoice.catch(() => {}); instEvt = null; closeSheet(); };
  $('#instno', sh).onclick = closeSheet;
}
function refreshAll() { for (const k of TABS) if (stacks[k]) stacks[k].forEach(p => p.refresh()); }

/* ---------- Scanner: type the toy # (works now) + camera demo ---------- */
function openScanner() {
  const ov = $('#overlay');
  const scene = PHOTOS.scene ? PHOTOS.scene.src : '';
  ov.innerHTML = `<div class="scanner" role="dialog" aria-label="Add a car">
    <div class="feed" style="background-image:url('${esc(scene)}')"></div><div class="vign"></div>
    <div class="top"><button class="cbtn" id="sclose" aria-label="Close">${I.x}</button><div class="mode"><button class="on" data-sm="name">Name</button><button data-sm="type">Toy #</button><button data-sm="cam">Camera</button></div><span style="width:36px"></span></div>
    <div class="typebox namebox" id="namebox">
      <div class="tb-label">Type the casting name, color, year or series<span class="qa-count" id="qacount"></span></div>
      <input id="namein" type="text" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Like “nova red 1985” or “twin mill”" maxlength="60" enterkeyhint="search">
      <div class="tb-hint">Loose car? Find the casting, then tap + on the version that matches its color and year. The box stays open so you can keep adding.</div>
      <div id="nameres" class="nameres"></div>
      <button class="tb-own" id="ownadd0">Can’t find it? Add any car yourself</button>
    </div>
    <div class="typebox" id="typebox" hidden>
      <div class="tb-label">Type the toy # from the back of the card</div>
      <input id="toyin" type="text" inputmode="text" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="HRT64" maxlength="7">
      <div class="tb-hint">Usually 5 characters near the barcode, like HRT64 or JJM06. Older cards use numbers.</div>
      <div id="toyres"></div>
      <button class="tb-own" id="ownadd">Not in the catalog? Add any car yourself</button>
    </div>
    <div class="camwrap" id="camwrap" hidden>
      <div class="vf idle" id="vf"><i></i><i></i><i></i><i></i><div class="sweep"></div></div>
      <div class="hint" id="shint">Live camera scanning comes with the phone app. A web page can't open your camera here.</div>
    </div>
  </div>`;
  APP.classList.add('dark-chrome'); $('#tabbar').classList.add('hide');
  const sc = $('.scanner', ov);
  requestAnimationFrame(() => requestAnimationFrame(() => { sc.classList.add('on'); $('#namein', sc).focus(); }));
  $('#sclose', sc).onclick = closeScanner;
  $$('.mode button', sc).forEach(b => b.onclick = () => {
    $$('.mode button', sc).forEach(x => x.classList.toggle('on', x === b));
    const m = b.dataset.sm; $('#namebox', sc).hidden = m !== 'name'; $('#typebox', sc).hidden = m !== 'type'; $('#camwrap', sc).hidden = m !== 'cam';
    const f = m === 'name' ? $('#namein', sc) : m === 'type' ? $('#toyin', sc) : null; if (f) f.focus();
  });
  // quick add by name/color: results stay, + adds, count shows progress, undo last
  const nin = $('#namein', sc), nres = $('#nameres', sc), added = [];
  let nT;
  const qaCount = () => { $('#qacount', sc).innerHTML = added.length ? ` · <b>${added.length} added</b> <button class="qa-undo" id="qaundo">Undo</button>` : ''; const u = $('#qaundo', sc); if (u) u.onclick = () => { const id = added.pop(); if (id && S.owned[id]) { if (S.owned[id].q > 1) S.owned[id].q--; else delete S.owned[id]; save(); refreshAll(); hud('Undone'); } qaCount(); drawNames(); }; };
  function drawNames() {
    const q = nin.value.trim();
    if (q.length < 2) { nres.innerHTML = ''; return; }
    const r = search(q, 60);
    if (!r || !r.cars.length) { nres.innerHTML = `<div class="tb-none">Nothing matches “${esc(q)}”. Try fewer words, or add it yourself below.</div>`; return; }
    nres.innerHTML = r.cars.map(c => {
      const o = own(c);
      return `<div class="qarow"><div class="thumb">${art(c)}</div><div class="rt"><b>${esc(c.title)}${tags(c)}</b><small>${c.year} · ${esc(LINE[c.line].short)} · ${esc(c.color || c.series)}</small>${c.line !== 'Mainline' || c.color ? `<small>${esc(c.series)}</small>` : ''}</div>${o ? `<span class="qa-have">×${o.q}</span>` : ''}<button class="qa-add${o ? ' on' : ''}" data-qa="${esc(c.id)}" aria-label="Add">${I.plus}</button></div>`;
    }).join('') + (r.total > 60 ? `<div class="tb-hint" style="text-align:center">Showing 60 of ${r.total}. Add a color or year to narrow it.</div>` : '');
    $$('[data-qa]', nres).forEach(b => b.onclick = () => {
      const id = b.dataset.qa;
      if (S.owned[id]) { S.owned[id].q++; hud('Spare added'); } else { S.owned[id] = { q: 1, cond: 'loose', t: Date.now() }; delete S.want[id]; hud('Added'); }
      added.push(id); save(); refreshAll(); qaCount();
      const row = b.closest('.qarow'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('on', 'pop'); haptic(10); burstAt(b); celebrate(BYID[id]);
      let h = $('.qa-have', row); if (!h) { h = document.createElement('span'); h.className = 'qa-have'; b.before(h); } h.textContent = '×' + S.owned[id].q;
    });
  }
  nin.oninput = () => { clearTimeout(nT); nT = setTimeout(drawNames, 140); };
  $('#ownadd0', sc).onclick = () => { const t = nin.value; closeScanner(); setTimeout(() => openCustom(null, { name: t }), 380); };
  const inp = $('#toyin', sc), res = $('#toyres', sc);
  $('#ownadd', sc).onclick = () => { const t = inp.value; closeScanner(); setTimeout(() => openCustom(null, { toy: t }), 380); };
  inp.oninput = () => {
    const v = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); inp.value = v;
    if (v.length < 4) { res.innerHTML = ''; return; }
    const hits = CARS.filter(c => c.toy === v).concat(v.length >= 4 ? CARS.filter(c => c.toy.startsWith(v) && c.toy !== v) : []).slice(0, 6);
    res.innerHTML = hits.length ? hits.map(c => {
      const o = own(c), w = wanted(c);
      const v = o ? `<span class="verdict dupe" style="position:static;animation:none">You have ${o.q}</span>` : w ? `<span class="verdict want" style="position:static;animation:none">On your Hunt list</span>` : `<span class="verdict new" style="position:static;animation:none">New to you</span>`;
      return `<div class="tbcard"><div class="thumb">${art(c)}</div><div class="rt"><b>${esc(c.title)}</b><small>${esc(c.line)} · ${esc(c.series.replace('Boulevard ', ''))} · ${c.year}${c.color ? ' · ' + esc(c.color) : ''}</small>${v}</div><button class="btn primary" data-tadd="${esc(c.id)}">${o ? '+1' : 'Add'}</button></div>`;
    }).join('') : `<div class="tb-none">No car with toy # ${esc(v)} in the catalog yet. Search the Catalog by name, or add it yourself below.</div>`;
    $$('[data-tadd]', res).forEach(b => b.onclick = () => {
      const id = b.dataset.tadd;
      if (S.owned[id]) { S.owned[id].q++; hud('Spare added'); } else { S.owned[id] = { q: 1, cond: 'carded', t: Date.now() }; delete S.want[id]; hud('Added to Collection'); }
      save(); refreshAll(); inp.value = ''; res.innerHTML = ''; inp.focus();
    });
  };
}
function closeScanner() {
  const sc = $('.scanner'); if (!sc) return;
  sc.classList.remove('on'); $('#tabbar').classList.remove('hide');
  const top = stacks[curTab][stacks[curTab].length - 1];
  if (!top.def.overlay) APP.classList.remove('dark-chrome'); else top.onScroll();
  setTimeout(() => { $('#overlay').innerHTML = ''; }, 400);
}

/* ---------- boot ---------- */
(async function boot() {
  const bar = $('#bootbar'), T0 = performance.now();
  const pct = v => { bar.style.width = v + '%'; const e = $('#bootpct'); if (e) e.textContent = Math.round(v) + '%'; };
  const msg = t => { const e = $('#bootmsg'); if (e) e.textContent = t; };
  try {
    const [raw, ph, wk, od] = await Promise.all([fetchJSON('cars.json', p => pct(p * 80)), fetchJSON('photos.json').catch(() => ({ cast: {}, scene: null })), fetchJSON('wiki.json').catch(() => ({})), fetchJSON('otd.json').catch(() => ({}))]);
    pct(84); msg(`Indexing ${raw.rows.length.toLocaleString()} cars`); await sleep(30);
    PHOTOS = ph; RAW = raw; WIKI = wk; OTD = od; S = load(); rebuildCatalog(); setTheme(S.theme || (function () { try { return localStorage.getItem('hb-theme'); } catch (e) { return ''; } })() || 'arc', true);
  } catch (e) {
    $('#boot').innerHTML = `<div class="empty"><b>Couldn't load the catalog</b>${esc(e.message)}</div>`; return;
  }
  pct(100); msg('Ready');
  buildTabbar();
  stacks.collection = []; push(ROOT.collection(), true);
  const wait = Math.max(200, (REDUCED ? 300 : 1500) - (performance.now() - T0)); await sleep(wait);
  const bt = $('#boot'); bt.classList.add('go'); await sleep(REDUCED ? 0 : 380);
  APP.classList.add('intro'); bt.classList.add('gone'); setTimeout(() => bt.remove(), 750); setTimeout(() => APP.classList.remove('intro'), 1300);
  placeTind();
  connectAccount();
  if (WEB) { webSetup(); cloudSetup(); }
  hudFx(); tiltSetup();
  window.HB = { search, CARS, SERIES, S: () => S, showTab, push, carPage, BYID };
})();

/* ---------- cloud backup, friends and trades (website build; rules enforced by Firebase) ---------- */
let cloudOK = false, refreshT = null;
const softRefresh = () => { clearTimeout(refreshT); refreshT = setTimeout(refreshAll, 250); };
function cloudSetup() {
  if (!window.HB_FIREBASE) return;
  const s = document.createElement('script'); s.type = 'module'; s.src = 'cloud.js?v=' + (window.HB_VER || 1);
  s.onerror = () => setSync('error');
  window.addEventListener('hbc-ready', () => { cloudOK = true; HBC.on(onCloud); }, { once: true });
  document.head.appendChild(s);
}
function cloudText() {
  const C = window.HBC;
  if (!C || !C.ready) return 'Saved on this phone.';
  if (!C.member) return 'Saved on this phone only. Turn on Cloud Backup so a lost or new phone gets it all back.';
  return C.state === 'error' ? 'Couldn’t reach the cloud. Saved on this phone; it will retry.'
    : C.state === 'saving' ? 'Backing up…'
    : `Backed up to the cloud as ${C.member.name}. Every change saves itself.`;
}
function cloudNudge() {
  if (!WEB || (window.HBC && HBC.member) || !(window.HBC && HBC.ready)) return '';
  return `<button class="cloudcard" data-acct="1"><span class="cc-ic">${I.swap}</span><span><b>Back up and trade with friends</b><small>Sign in once and every change saves to the cloud. See your crew’s collections and swap cars.</small></span>${I.chev}</button>`;
}
function onCloud(what) {
  const C = HBC;
  if (what === 'sync') { setSync(C.state); return; }
  if (what === 'pics') { softRefresh(); return; }
  if (what && what.first !== undefined) {
    // first sign-in on this phone: combine what's here with what's in the cloud
    const r = C.fromDoc(what.first);
    for (const [id, o] of Object.entries(r.owned)) { const m = S.owned[id]; S.owned[id] = m ? { ...o, q: Math.max(o.q, m.q), t: Math.min(o.t, m.t) } : o; }
    Object.assign(S.want, r.want); Object.assign(S.custom, r.custom); S.wantx = { ...(r.wantx || {}), ...S.wantx }; if (r.theme && !S.theme) setTheme(r.theme, true);
    for (const id of Object.keys(r.pics)) if (!S.pics[id] || S.pics[id] === 'c') S.pics[id] = 'c';
    for (const id of Object.keys(S.want)) if (S.owned[id]) delete S.want[id];
    rebuildCatalog();
    const local = Object.entries(S.pics).filter(([, v]) => typeof v === 'string' && v.startsWith('data:'));
    (async () => { for (const [id, d] of local) { try { await C.putPic(id, d); S.pics[id] = 'c'; } catch (e) {} } save(); })();
    C.lastT = Date.now(); save(); refreshAll(); return;
  }
  if (what === 'cols') {
    // a change made on another phone of yours comes in here
    const mine = C.user && C.cols[C.user.uid];
    if (mine && mine.t && C.lastT && mine.t > C.lastT && mine.dev !== DEV) {
      const r = C.fromDoc(mine); S.owned = r.owned; S.want = r.want; S.custom = r.custom; S.wantx = r.wantx || {}; if (r.theme) setTheme(r.theme, true);
      S.pics = Object.fromEntries(Object.keys(r.pics).map(id => [id, 'c']));
      try { localStorage.setItem(KEY4, JSON.stringify(S)); } catch (e) {}
      rebuildCatalog();
    }
    if (mine && mine.t) C.lastT = Math.max(C.lastT || 0, mine.t);
    softRefresh(); return;
  }
  if (what === 'trades') { applyTrades(); paintBadge(); softRefresh(); return; }
  if (what === 'auth' || what === 'members') { softRefresh(); setSync(C.state || 'synced'); }
}
const DEV = window.HB_DEV = Math.random().toString(36).slice(2, 10);
function friendOwned(uid) { const d = window.HBC && HBC.cols[uid]; if (!d) return {}; return d._o || (d._o = HBC.fromDoc(d).owned); }
function friendName(uid) { const m = window.HBC && HBC.members.find(x => x.uid === uid); return m ? m.name : 'Friend'; }
const forTrade = (owned) => Object.keys(owned).filter(id => BYID[id] && (owned[id].tr || owned[id].q > 1));
function paintBadge() {
  const n = window.HBC && HBC.user ? HBC.trades.filter(t => t.to === HBC.user.uid && t.status === 'open').length : 0;
  $$('#tbadge').forEach(b => { b.textContent = n || ''; b.classList.toggle('on', n > 0); });
}
function addCar(id, by = 1) { if (!BYID[id]) return; const o = S.owned[id]; if (o) o.q += by; else { S.owned[id] = { q: by, cond: 'carded', t: Date.now() }; delete S.want[id]; } }
function takeCar(id) { const o = S.owned[id]; if (!o) return; if (o.q > 1) o.q--; else delete S.owned[id]; }
function applyTrades() {
  const C = HBC; if (!C.user) return;
  // trades you offered that your friend accepted: move your side now
  C.trades.filter(t => t.from === C.user.uid && t.status === 'accepted' && !t.appliedFrom && !t._doing).forEach(async t => {
    t._doing = true;
    try { t.give.forEach(takeCar); t.get.forEach(id => addCar(id)); save(); await C.markApplied(t.id); refreshAll(); hud(`${t.toName || 'Your friend'} accepted your trade`); }
    catch (e) { t._doing = false; }
  });
}

/* account: sign in or join with the group code */
function openAccount() {
  if (!window.HBC) { hud('Still connecting. Try again in a second.', 'acc'); return; }
  let mode = 'join';
  const sh = openSheet('Cloud Backup', '<div id="acctbody"></div>');
  const draw = () => {
    $('#acctbody', sh).innerHTML = `
      <div class="seg" id="aseg" style="margin:4px 0 14px">${[['join', 'New Here'], ['in', 'Sign In']].map(([k, n]) => `<button class="${mode === k ? 'on' : ''}" data-am="${k}">${n}</button>`).join('')}<span class="thumbk"></span></div>
      <div class="form">
        ${mode === 'join' ? `<label class="fld"><span>Your name</span><input id="an" maxlength="30" autocomplete="nickname" placeholder="What friends see"></label>` : ''}
        <label class="fld"><span>Email</span><input id="ae" type="email" autocomplete="email" inputmode="email" placeholder="you@email.com"></label>
        <label class="fld"><span>Password</span><input id="ap" type="password" autocomplete="${mode === 'join' ? 'new-password' : 'current-password'}" placeholder="${mode === 'join' ? '6 or more characters' : ''}"></label>
        ${mode === 'join' ? `<label class="fld"><span>Group code</span><input id="ac" autocapitalize="characters" autocomplete="off" placeholder="From Shaun" value="${esc(joinCode())}"></label>` : ''}
      </div>
      <div id="aerr" class="aerr"></div>
      <button class="btn primary" id="ago" style="width:100%;margin-top:12px">${mode === 'join' ? 'Create Account' : 'Sign In'}</button>
      ${mode === 'in' ? `<button class="btn gray" id="aforgot" style="width:100%;margin-top:10px">Forgot Password</button>` : ''}
      <div class="foot" style="padding-top:14px">Your collection, quantities, hunt list and your own photos back up by themselves after every change. Friends in your group can see your collection, but only you can change it.</div>`;
    placeThumb($('#aseg', sh));
    $$('[data-am]', sh).forEach(b => b.onclick = () => { mode = b.dataset.am; draw(); });
    const err = t => { $('#aerr', sh).textContent = t || ''; };
    $('#ago', sh).onclick = async () => {
      const v = id => ($('#' + id, sh) || {}).value || '';
      if (mode === 'join' && !v('an').trim()) return err('Add your name.');
      if (!v('ae').trim() || !v('ap')) return err('Add your email and password.');
      if (mode === 'join' && !v('ac').trim()) return err('Add the group code.');
      const b = $('#ago', sh); b.disabled = true; b.textContent = 'One sec…';
      const e = mode === 'join' ? await HBC.signUp(v('an'), v('ae'), v('ap'), v('ac')) : await HBC.signIn(v('ae'), v('ap'));
      if (e) { err(e); b.disabled = false; b.textContent = mode === 'join' ? 'Create Account' : 'Sign In'; return; }
      closeSheet(); hud(mode === 'join' ? 'You’re in. Backing up now.' : 'Signed in. Loading your collection.');
    };
    const fg = $('#aforgot', sh); if (fg) fg.onclick = async () => { const e = await HBC.reset(($('#ae', sh) || {}).value || ''); err(e || 'Check your email for a reset link.'); };
  };
  draw();
}

/* friends */
function friendsPage() {
  return {
    title: 'Friends', back: 'Collection',
    render: () => {
      const C = HBC, me = C.user.uid;
      const others = C.members.filter(m => m.uid !== me).map(m => ({ ...m, d: C.cols[m.uid] })).sort((a, b) => ((b.d && b.d.n) || 0) - ((a.d && a.d.n) || 0));
      const inc = C.trades.filter(t => t.to === me && t.status === 'open').length;
      const myNeed = id => !S.owned[id];
      return `<div class="group" style="margin-top:8px"><button class="row" id="trades"><div class="rt"><b style="color:var(--accent);font-weight:600">Trades</b><small>${inc ? `${inc} waiting on you` : 'Offers you sent and got'}</small></div>${inc ? `<span class="nbadge on" style="position:static">${inc}</span>` : ''}${I.chev}</button></div>
        <div class="ghead">Your group · ${others.length + 1} collectors</div>
        ${others.length ? `<div class="group">${others.map(m => { const o = friendOwned(m.uid); const ids = Object.keys(o).filter(id => BYID[id]); const tr = forTrade(o).filter(myNeed).length; const star = ids.map(id => BYID[id]).find(c => c.img); return `<button class="row" data-friend="${esc(m.uid)}" style="--inset:76px"><div class="thumb" style="width:52px;height:52px;border-radius:14px;overflow:hidden;position:relative;flex:none">${star ? art(star) : `<div class="art"><div class="gen" style="background:var(--hot)"><span class="gi">${I.car}</span></div></div>`}</div><div class="rt"><b style="font-weight:600">${esc(m.name)}</b><small>${((m.d && m.d.n) || 0).toLocaleString()} cars${tr ? ` · ${tr} for trade you need` : ''}</small></div>${I.chev}</button>`; }).join('')}</div>`
          : `<div class="empty"><b>Nobody else yet</b>Send your friends the link and the group code. Once they join, their collections show up here.</div>`}
        <div class="foot" style="padding-top:14px">You can look at anyone’s collection. Only the owner can change it, and a trade only goes through when both of you say yes.</div>`;
    },
    after: p => {
      $('#trades', p.el).onclick = () => push(tradesPage());
      $$('[data-friend]', p.el).forEach(b => b.onclick = () => push(friendPage(b.dataset.friend)));
    }
  };
}
function friendPage(uid) {
  let tab = 'trade';
  return {
    title: friendName(uid), back: 'Friends',
    render: () => {
      const o = friendOwned(uid), ids = Object.keys(o).filter(id => BYID[id]);
      const total = ids.reduce((a, id) => a + o[id].q, 0);
      const tr = forTrade(o), need = tr.filter(id => !S.owned[id]);
      const have = ids.filter(id => !S.owned[id] && S.want[id]);
      const lists = { trade: tr, need: ids.filter(id => !S.owned[id]), all: ids };
      return `<div class="summary fadein"><div><div class="big"><span class="bignum">${total.toLocaleString()}</span><small>cars</small></div><div class="muted" style="font-size:15px;margin-top:6px">${new Set(ids.map(id => BYID[id].base)).size} castings · view only</div></div>
          <div class="stats"><div><b>${tr.length}</b>For trade</div><div><b>${need.length}</b>Trade, you need</div><div><b>${have.length}</b>On your hunt</div></div></div>
        <div class="actions" style="grid-template-columns:1fr"><button class="btn primary" id="propose">${I.swap.replace('<svg', '<svg width="18" height="18"')}Propose a Trade</button></div>
        <div class="vtabs" style="padding-top:18px">${[['trade', 'For Trade'], ['need', 'You Need'], ['all', 'Everything']].map(([k, n]) => `<button class="chip${tab === k ? ' on' : ''}" data-ft="${k}">${n} · ${lists[k].length}</button>`).join('')}</div>
        <div class="pgrid" id="flist" style="padding-top:12px"></div>
        ${lists[tab].length ? '' : `<div class="empty" style="padding-top:10px"><b>${tab === 'trade' ? 'Nothing marked for trade yet' : 'Nothing here'}</b>${tab === 'trade' ? 'Spares (2 or more of a car) and cars they mark Up for Trade show here.' : ''}</div>`}`;
    },
    after: p => {
      const o = friendOwned(uid), ids = Object.keys(o).filter(id => BYID[id]);
      const lists = { trade: forTrade(o), need: ids.filter(id => !S.owned[id]), all: ids };
      const cs = lists[tab].map(id => BYID[id]).sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));
      lazyList($('#flist', p.el), cs, p.sc, { grid: true, uid });
      $$('[data-ft]', p.el).forEach(b => b.onclick = () => { tab = b.dataset.ft; p.refresh(); });
      $('#propose', p.el).onclick = () => push(tradeBuilder(uid));
    }
  };
}
function tradeBuilder(uid) {
  const give = new Set(), get = new Set(); let allMine = false;
  const tile = (c, on, side, u) => `<button class="gtile${on ? ' on' : ''}" data-pick="${side}" data-id="${esc(c.id)}"><div class="pa">${art(c, { uid: u })}<span class="ck">${I.check}</span></div><b>${esc(c.title)}</b><small>${esc(LINE[c.line].short)} · ${c.year}</small></button>`;
  return {
    title: 'New Trade', back: friendName(uid),
    render: () => {
      const theirs = forTrade(friendOwned(uid)).map(id => BYID[id]).sort((a, b) => (S.owned[a.id] ? 1 : 0) - (S.owned[b.id] ? 1 : 0) || b.year - a.year);
      const mineIds = allMine ? Object.keys(S.owned).filter(id => BYID[id]) : forTrade(S.owned);
      const mine = mineIds.map(id => BYID[id]).sort((a, b) => b.year - a.year);
      return `<div class="ghead">You get from ${esc(friendName(uid))} · ${get.size} picked</div>
        ${theirs.length ? `<div class="tgrid">${theirs.map(c => tile(c, get.has(c.id), 'get', uid)).join('')}</div>` : `<div class="empty"><b>They haven’t marked anything for trade</b>Ask them to flip Up for Trade on a car, or have spares.</div>`}
        <div class="ghead" style="padding-top:26px">You give · ${give.size} picked</div>
        <div class="vtabs" style="padding:0 16px 12px"><button class="chip${allMine ? '' : ' on'}" data-mine="0">Spares + For Trade</button><button class="chip${allMine ? ' on' : ''}" data-mine="1">All My Cars</button></div>
        ${mine.length ? `<div class="tgrid">${mine.slice(0, 300).map(c => tile(c, give.has(c.id), 'give', '')).join('')}</div>` : `<div class="empty"><b>No spares yet</b>Tap All My Cars, or mark cars Up for Trade on their page.</div>`}
        <div class="form" style="margin:22px 16px 0"><label class="fld"><span>Note (optional)</span><input id="tnote" maxlength="200" placeholder="Meet up Saturday?"></label></div>
        <div class="actions" style="grid-template-columns:1fr"><button class="btn primary" id="send"${give.size || get.size ? '' : ' disabled'}>Send Offer: ${give.size} for ${get.size}</button></div>
        <div class="foot">Nothing moves until ${esc(friendName(uid))} accepts. Then both collections update on their own.</div>`;
    },
    after: p => {
      $$('[data-pick]', p.el).forEach(b => b.onclick = () => { const set = b.dataset.pick === 'give' ? give : get; const id = b.dataset.id; set.has(id) ? set.delete(id) : set.add(id); haptic(6); const n = $('#tnote', p.el).value; p.refresh(); $('#tnote', p.el).value = n; });
      $$('[data-mine]', p.el).forEach(b => b.onclick = () => { allMine = b.dataset.mine === '1'; p.refresh(); });
      $('#send', p.el).onclick = async () => {
        const b = $('#send', p.el); b.disabled = true; b.textContent = 'Sending…';
        try { await HBC.propose(uid, [...give], [...get], $('#tnote', p.el).value); hud('Offer sent'); pop(); }
        catch (e) { hud('Couldn’t send. Try again.', 'acc'); b.disabled = false; }
      };
    }
  };
}
function tradesPage() {
  const thumbs = (ids, uid) => `<div class="tthumbs">${ids.slice(0, 6).map(id => BYID[id] ? `<div class="tth">${art(BYID[id], { uid })}</div>` : '').join('')}${ids.length > 6 ? `<span class="more">+${ids.length - 6}</span>` : ''}</div>`;
  const names = ids => ids.map(id => BYID[id] ? BYID[id].title : '').filter(Boolean).join(', ');
  return {
    title: 'Trades', back: 'Friends',
    render: () => {
      const me = HBC.user.uid, ts = HBC.trades;
      if (!ts.length) return `<div class="empty"><b>No trades yet</b>Open a friend’s collection and tap Propose a Trade.</div>`;
      const label = { open: 'Waiting', accepted: 'Done', declined: 'Declined', cancelled: 'Cancelled' };
      return ts.map(t => {
        const inc = t.to === me, other = inc ? t.fromName : t.toName;
        const youGive = inc ? t.get : t.give, youGet = inc ? t.give : t.get;
        return `<div class="tcard fadein"><div class="thd"><b>${inc ? `${esc(other)} offers you` : `You offered ${esc(other)}`}</b><span class="tst ${t.status}">${label[t.status] || t.status}</span></div>
          <div class="tside"><small>You get ${youGet.length}</small>${thumbs(youGet, inc ? t.from : t.to)}<p>${esc(names(youGet))}</p></div>
          <div class="tside"><small>You give ${youGive.length}</small>${thumbs(youGive, '')}<p>${esc(names(youGive))}</p></div>
          ${t.note ? `<div class="tnote">“${esc(t.note)}”</div>` : ''}
          ${t.status === 'open' ? (inc ? `<div class="actions" style="padding:12px 0 0"><button class="btn gray" data-dec="${esc(t.id)}">Decline</button><button class="btn primary" data-acc="${esc(t.id)}">Accept</button></div>` : `<div class="actions" style="grid-template-columns:1fr;padding:12px 0 0"><button class="btn gray" data-can="${esc(t.id)}">Cancel Offer</button></div>`) : ''}
        </div>`;
      }).join('');
    },
    after: p => {
      const find = id => HBC.trades.find(t => t.id === id);
      $$('[data-acc]', p.el).forEach(b => b.onclick = async () => {
        const t = find(b.dataset.acc); if (!t) return;
        const missing = t.get.filter(id => !S.owned[id]);
        if (missing.length) { hud(`You don’t have ${BYID[missing[0]] ? BYID[missing[0]].title : 'one of those'} anymore`, 'acc'); return; }
        b.disabled = true;
        try { await HBC.answer(t.id, 'accepted'); t.get.forEach(takeCar); t.give.forEach(id => addCar(id)); save(); refreshAll(); hud('Trade done. Your collection is updated.'); confetti(); }
        catch (e) { b.disabled = false; hud('Couldn’t accept. Try again.', 'acc'); }
      });
      $$('[data-dec]', p.el).forEach(b => b.onclick = async () => { try { await HBC.answer(b.dataset.dec, 'declined'); hud('Declined'); } catch (e) { hud('Try again', 'acc'); } });
      $$('[data-can]', p.el).forEach(b => b.onclick = async () => { try { await HBC.cancel(b.dataset.can); hud('Offer cancelled'); } catch (e) { hud('Try again', 'acc'); } });
    }
  };
}

/* ---------- collector essentials: purchase info, storage, stats, CSV import ---------- */
const money = v => '$' + (+v).toLocaleString(undefined, { minimumFractionDigits: +v % 1 ? 2 : 0, maximumFractionDigits: 2 });
function parseMoney(v) { const n = parseFloat(String(v ?? '').replace(/[^0-9.]/g, '')); return isFinite(n) && n >= 0 && n < 1e7 ? Math.round(n * 100) / 100 : null; }
function fmtDate(d) { const t = new Date(d + 'T12:00:00'); return isNaN(t) ? d : t.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }); }
function cleanX(o) {
  const x = {}, t = (v, n) => String(v ?? '').trim().slice(0, n);
  const p = parseMoney(o.paid), w = parseMoney(o.worth);
  if (o.paid !== '' && p != null) x.paid = p; if (o.worth !== '' && w != null) x.worth = w;
  if (t(o.where, 60)) x.where = t(o.where, 60); if (/^\d{4}-\d{2}-\d{2}$/.test(o.bought || '')) x.bought = o.bought;
  if (t(o.bin, 40)) x.bin = t(o.bin, 40); if (t(o.note, 300)) x.note = t(o.note, 300);
  return x;
}
function openOwnDetails(c, done) {
  const o = S.owned[c.id]; if (!o) return;
  const bins = [...new Set(Object.values(S.owned).map(x => x.bin).filter(Boolean))].sort();
  const places = [...new Set(Object.values(S.owned).map(x => x.where).filter(Boolean))].sort();
  const sh = openSheet(c.title, `
    <div class="form" style="padding:0 0 10px">
      <div class="two"><label class="fld"><span>Paid</span><input id="xp" inputmode="decimal" placeholder="$1.25" value="${o.paid != null ? o.paid : ''}"></label>
      <label class="fld"><span>Worth to you</span><input id="xw" inputmode="decimal" placeholder="$" value="${o.worth != null ? o.worth : ''}"></label></div>
      <div class="two"><label class="fld"><span>Bought at</span><input id="xs" list="xsl" maxlength="60" placeholder="Walmart, show, eBay…" value="${esc(o.where || '')}"><datalist id="xsl">${places.map(v => `<option value="${esc(v)}">`).join('')}</datalist></label>
      <label class="fld"><span>Date bought</span><input id="xd" type="date" value="${esc(o.bought || '')}"></label></div>
      <label class="fld"><span>Stored in</span><input id="xb" list="xbl" maxlength="40" placeholder="Bin 3, Case A, shelf…" value="${esc(o.bin || '')}"><datalist id="xbl">${bins.map(v => `<option value="${esc(v)}">`).join('')}</datalist></label>
      <label class="fld"><span>Notes</span><textarea id="xn" maxlength="300" placeholder="Soft corner, error wheels, gift from…">${esc(o.note || '')}</textarea></label>
      ${o.q > 1 ? `<div class="foot" style="padding:0 4px">You have ${o.q} of these. Paid and Worth are per car.</div>` : ''}
      <button class="btn primary" id="xsave" style="width:100%">Save</button>
    </div>`);
  $('#xsave', sh).onclick = () => {
    const v = id => $('#' + id, sh).value;
    const keep = { q: o.q, cond: o.cond, t: o.t, ...(o.tr ? { tr: 1 } : {}) };
    S.owned[c.id] = { ...keep, ...cleanX({ paid: v('xp'), worth: v('xw'), where: v('xs'), bought: v('xd'), bin: v('xb'), note: v('xn') }) };
    save(); closeSheet(); hud('Saved'); done && done();
  };
}
function statsPage() {
  return {
    title: 'Stats', back: 'Collection',
    render: () => {
      const ids = Object.keys(S.owned).filter(id => BYID[id]), cs = ids.map(id => BYID[id]);
      const q = id => S.owned[id].q;
      const total = ids.reduce((a, id) => a + q(id), 0);
      const spent = ids.reduce((a, id) => a + (S.owned[id].paid || 0) * q(id), 0);
      const worth = ids.reduce((a, id) => a + (S.owned[id].worth != null ? S.owned[id].worth : S.owned[id].paid || 0) * q(id), 0);
      const priced = ids.filter(id => S.owned[id].paid != null).length;
      const valued = ids.filter(id => S.owned[id].worth != null).length;
      const by = f => { const m = {}; ids.forEach(id => { const k = f(BYID[id], S.owned[id]); if (k != null) m[k] = (m[k] || 0) + q(id); }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
      const bars = (rows, max) => { const top = Math.max(1, ...rows.map(r => r[1])); return `<div class="group bars">${rows.slice(0, max).map(([k, n]) => `<div class="row"><div class="rt"><b>${esc(k)}</b><div class="bar2"><i style="width:${n / top * 100}%"></i></div></div><span class="rv tnum">${n.toLocaleString()}</span></div>`).join('')}</div>`; };
      const th = cs.filter(c => c.flagList.includes('TH')).length, sth = cs.filter(c => c.flagList.includes('STH')).length;
      const carded = ids.filter(id => S.owned[id].cond !== 'loose').reduce((a, id) => a + q(id), 0);
      const castings = by(c => c.name).filter(r => r[1] > 1);
      const where = by((c, o) => o.where || null);
      const decade = by(c => Math.floor(c.year / 10) * 10 + 's');
      decade.sort((a, b) => parseInt(b[0]) - parseInt(a[0]));
      if (!total) return `<div class="empty"><b>No cars yet</b>Stats fill in as you add cars.</div>`;
      return `<div class="summary fadein"><div><div class="big"><span class="bignum">${total.toLocaleString()}</span><small>cars</small></div><div class="muted" style="font-size:15px;margin-top:6px">${new Set(cs.map(c => c.base)).size} castings · ${new Set(cs.map(c => c.line)).size} lines</div></div>
          <div class="stats"><div><b>${money(spent)}</b>Spent</div><div><b>${money(worth)}</b>Worth</div><div><b class="${worth - spent >= 0 ? 'up' : 'down'}">${worth - spent >= 0 ? '+' : '−'}${money(Math.abs(worth - spent))}</b>Gain</div></div></div>
        <div class="foot" style="padding-top:10px">${priced} of ${ids.length} cars have a price, ${valued} have a value. Cars without a value count at what you paid. Add both on any car’s page.</div>
        <div class="ghead">The good stuff</div>
        <div class="group"><div class="row"><div class="rt"><b>Super Treasure Hunts</b></div><span class="rv tnum">${sth}</span></div><div class="row"><div class="rt"><b>Treasure Hunts</b></div><span class="rv tnum">${th}</span></div><div class="row"><div class="rt"><b>Carded / Loose</b></div><span class="rv tnum">${carded} / ${total - carded}</span></div><div class="row"><div class="rt"><b>Spares (for trade)</b></div><span class="rv tnum">${ids.reduce((a, id) => a + Math.max(0, q(id) - 1), 0)}</span></div><div class="row"><div class="rt"><b>Hunt list</b></div><span class="rv tnum">${Object.keys(S.want).length}</span></div></div>
        <div class="ghead">By line</div>${bars(by(c => LINE[c.line].short), 10)}
        <div class="ghead">By decade</div>${bars(decade, 8)}
        ${castings.length ? `<div class="ghead">Most-owned castings</div>${bars(castings, 8)}` : ''}
        ${where.length ? `<div class="ghead">Where you buy</div>${bars(where, 8)}` : ''}`;
    }
  };
}
function binsPage(bin) {
  return {
    title: bin || 'Storage', back: bin ? 'Storage' : 'Collection',
    render: () => {
      const ids = Object.keys(S.owned).filter(id => BYID[id]);
      if (bin !== undefined) { const nb = ids.filter(id => (S.owned[id].bin || '') === bin).length; return `<div class="ghead">${nb} ${nb === 1 ? 'car' : 'cars'}</div><div class="pgrid" id="blist"></div>`; }
      const m = {}; ids.forEach(id => { const k = S.owned[id].bin || ''; m[k] = (m[k] || 0) + S.owned[id].q; });
      const rows = Object.entries(m).sort((a, b) => (a[0] === '') - (b[0] === '') || a[0].localeCompare(b[0], undefined, { numeric: true }));
      return `<div class="foot" style="padding-top:8px">Set where a car lives on its page (Edit Purchase and Storage). Then find any car fast.</div>
        <div class="group" style="margin-top:12px">${rows.map(([k, n]) => `<button class="row" data-bin="${esc(k)}"><div class="rt"><b style="font-weight:600">${k ? esc(k) : 'No spot set'}</b></div><span class="rv tnum">${n}</span>${I.chev}</button>`).join('')}</div>`;
    },
    after: p => {
      $$('[data-bin]', p.el).forEach(b => b.onclick = () => push(binsPage(b.dataset.bin)));
      const bl = $('#blist', p.el); if (bl) lazyList(bl, Object.keys(S.owned).filter(id => BYID[id] && (S.owned[id].bin || '') === bin).map(id => BYID[id]).sort((a, b) => a.name.localeCompare(b.name)), p.sc, { grid: true });
    }
  };
}

/* CSV import: match by toy #, else name + year (+ color) */
function parseCSV(text) {
  const rows = []; let row = [], f = '', q = false;
  text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',' || ch === '\t' || ch === ';') { row.push(f); f = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(f); f = ''; if (row.some(x => x.trim())) rows.push(row); row = []; }
    else f += ch;
  }
  row.push(f); if (row.some(x => x.trim())) rows.push(row);
  return rows;
}
const COLS = { toy: /^(toy|toy ?#|toy ?no|toy ?number|sku|item ?#?|code|casting ?#)$/, name: /^(name|model|car|casting|title|description)$/, year: /^(year|yr|release ?year)$/, color: /^(color|colour|paint)$/, qty: /^(qty|quantity|count|#|owned|have)$/, cond: /^(condition|cond|carded|packaging|state)$/, paid: /^(paid|price|cost|purchase ?price)$/, worth: /^(worth|value|est\.? ?value|market)$/, where: /^(where|store|bought ?at|source|seller)$/, bought: /^(date|date ?bought|purchased|purchase ?date|bought)$/, bin: /^(storage|bin|location|box|case|shelf)$/, note: /^(notes?|comments?)$/, series: /^(series|set)$/ };
function matchRow(r) {
  if (r.toy) { const t = r.toy.toUpperCase().replace(/[^A-Z0-9]/g, ''); const hit = CARS.filter(c => c.toy === t); if (hit.length === 1) return hit[0]; if (hit.length) return hit.find(c => !r.year || c.year === +r.year) || hit[0]; }
  if (!r.name) return null;
  const n = r.name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  let pool = CARS.filter(c => c.name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() === n && (!r.year || c.year === +r.year));
  if (!pool.length) { const hits = search(r.name + (r.year ? ' ' + r.year : ''), 20); pool = ((hits && hits.cars) || []).filter(c => !r.year || c.year === +r.year); }
  if (r.color && pool.length > 1) { const col = r.color.toLowerCase(); const byCol = pool.filter(c => (c.color || '').toLowerCase().includes(col)); if (byCol.length) pool = byCol; }
  if (r.series && pool.length > 1) { const se = r.series.toLowerCase(); const bs = pool.filter(c => c.series.toLowerCase().includes(se)); if (bs.length) pool = bs; }
  return pool[0] || null;
}
function openImport(text) {
  const rows = parseCSV(text);
  if (rows.length < 2) { hud('That file has no rows', 'acc'); return; }
  const head = rows[0].map(h => h.trim().toLowerCase());
  const idx = {}; for (const [k, re] of Object.entries(COLS)) { const i = head.findIndex(h => re.test(h)); if (i >= 0) idx[k] = i; }
  if (idx.toy == null && idx.name == null) { hud('Need a “name” or “toy #” column', 'acc'); return; }
  const items = rows.slice(1, 5001).map(cells => { const r = {}; for (const [k, i] of Object.entries(idx)) r[k] = (cells[i] || '').trim(); return r; }).filter(r => r.toy || r.name);
  const res = items.map(r => ({ r, c: matchRow(r) }));
  const ok = res.filter(x => x.c), miss = res.filter(x => !x.c);
  const sh = openSheet('Import Spreadsheet', `
    <div class="summary" style="margin:0 0 12px"><div><div class="big"><span class="bignum">${ok.length}</span><small>of ${res.length} matched</small></div><div class="muted" style="font-size:14px;margin-top:6px">Columns found: ${Object.keys(idx).join(', ')}</div></div></div>
    ${ok.length ? `<div class="ghead" style="padding-left:16px">Will add</div><div class="group">${ok.slice(0, 8).map(({ r, c }) => `<div class="row"><div class="thumb" style="width:56px;height:42px;border-radius:8px;overflow:hidden;position:relative;flex:none">${art(c)}</div><div class="rt"><b>${esc(c.title)}</b><small>${esc(LINE[c.line].short)} · ${c.year}${r.qty && +r.qty > 1 ? ' · ×' + (+r.qty) : ''}</small></div></div>`).join('')}${ok.length > 8 ? `<div class="row"><div class="rt"><small>+ ${ok.length - 8} more</small></div></div>` : ''}</div>` : ''}
    ${miss.length ? `<div class="ghead" style="padding-left:16px">No match · ${miss.length}</div><div class="group">${miss.slice(0, 6).map(({ r }) => `<div class="row"><div class="rt"><b>${esc(r.name || r.toy)}</b><small>${esc([r.year, r.color].filter(Boolean).join(' · '))}</small></div></div>`).join('')}${miss.length > 6 ? `<div class="row"><div class="rt"><small>+ ${miss.length - 6} more</small></div></div>` : ''}</div>
      <label class="row chk" style="margin-top:10px"><input type="checkbox" id="impcustom" checked> <span>Add the ones with no match as your own cars</span></label>` : ''}
    <button class="btn primary" id="impgo" style="width:100%;margin-top:14px">Import</button>
    <div class="foot" style="padding:10px 4px 0">Cars you already have get their quantity raised, not doubled up. Prices, store, date, storage and notes come along if those columns exist.</div>`);
  $('#impgo', sh).onclick = () => {
    const custom = $('#impcustom', sh) && $('#impcustom', sh).checked;
    let added = 0;
    const put = (id, r) => {
      const q = Math.max(1, parseInt(r.qty) || 1), cond = /loose|open|no/i.test(r.cond || '') ? 'loose' : 'carded';
      const x = cleanX({ paid: r.paid, worth: r.worth, where: r.where, bought: /^\d{4}-\d{2}-\d{2}$/.test(r.bought || '') ? r.bought : (r.bought && !isNaN(new Date(r.bought)) ? new Date(r.bought).toISOString().slice(0, 10) : ''), bin: r.bin, note: r.note });
      const o = S.owned[id];
      S.owned[id] = o ? { ...o, q: Math.max(o.q, q), ...x } : { q, cond, t: Date.now(), ...x };
      delete S.want[id]; added++;
    };
    ok.forEach(({ r, c }) => put(c.id, r));
    const newIds = [];
    if (custom) miss.forEach(({ r }) => { const id = 'my-' + Math.random().toString(36).slice(2, 10); S.custom[id] = cleanCustom({ name: r.name || r.toy, year: r.year, color: r.color, toy: r.toy, series: r.series, line: 'Other' }); newIds.push([id, r]); });
    if (newIds.length) { rebuildCatalog(); newIds.forEach(([id, r]) => BYID[id] && put(id, r)); }
    save(); rebuildCatalog(); refreshAll(); closeSheet(); hud(`Imported ${added} cars`); confetti();
  };
}

/* ---------- themes + HUD effects ---------- */
const THEMES = [['arc', 'Arc Reactor', '#3EE8FF', '#2F6BFF'], ['stark', 'Stark', '#FF3346', '#F2B13A'], ['synth', 'Synthwave', '#D650FF', '#FF4FA8'], ['toxic', 'Toxic', '#8CFF4F', '#10C98A'], ['garage', 'Garage', '#FF7A2F', '#D61F69'], ['ice', 'Ice', '#E8F1FF', '#8FA8C8']];
function curTheme() { return (S && S.theme) || document.documentElement.dataset.theme || 'arc'; }
function setTheme(t, fromCloud) {
  if (!THEMES.some(x => x[0] === t)) t = 'arc';
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('hb-theme', t); } catch (e) {}
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = '#04060A';
  if (S && S.theme !== t) { S.theme = t; if (!fromCloud) save(); }
}
function hudFx() {
  const cv = document.createElement('canvas'); cv.id = 'hudfx'; APP.appendChild(cv);
  if (REDUCED) return;
  const ctx = cv.getContext('2d'); let W, H, dpr, col = '62,232,255';
  const fit = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); col = getComputedStyle(document.documentElement).getPropertyValue('--hr').trim() || col; };
  fit(); addEventListener('resize', fit); new MutationObserver(fit).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const P = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + .4, v: Math.random() * .00025 + .00008, a: Math.random() * .5 + .15, w: Math.random() * 6.28 }));
  let last = 0;
  const tick = t => {
    requestAnimationFrame(tick);
    if (document.hidden || t - last < 33) return; last = t;     // ~30fps is plenty for drifting dust
    ctx.clearRect(0, 0, W, H);
    for (const p of P) {
      p.y -= p.v * 33; p.w += .02; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
      const x = (p.x + Math.sin(p.w) * .004) * W, y = p.y * H;
      ctx.beginPath(); ctx.arc(x, y, p.r, 0, 6.283); ctx.fillStyle = `rgba(${col},${p.a * (.5 + .5 * Math.sin(p.w * 2))})`; ctx.fill();
    }
  };
  requestAnimationFrame(tick);
}
function tiltSetup() {
  if (REDUCED) return;
  let el = null;
  const off = () => { if (el) { el.classList.remove('tilting'); el.style.transform = ''; el = null; } };
  document.addEventListener('pointerdown', e => { off(); el = e.target.closest('.showroom, .pcard .pa, .lcard, .gtile .pa'); if (el) el.classList.add('tilt'); }, { passive: true });
  document.addEventListener('pointermove', e => {
    if (!el) return; const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.classList.add('tilting'); el.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(.98)`;
  }, { passive: true });
  ['pointerup', 'pointercancel', 'scroll'].forEach(ev => document.addEventListener(ev, off, { passive: true, capture: true }));
}
