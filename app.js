'use strict';
/* NIGHT — Bourke Street night shift PWA (C2 Mission Control design).
   All data lives in localStorage on this device. */

// ---------- Catalog (store lists) ----------
const CLICK_COLLECT = 'Click & Collect';
const SECURITY_PRESETS = [0, 15, 30];
const APP_VERSION = '0.2.0-beta.2';
const CATALOG = {
  night: ['Disp ledge/Pods/Mesh','Gondolas','Mesh','Tills/Fridge','Clip Strips','Podiums','Top seller','Low levels','Batwings','Sunglasses','Catalogue Stands'],
  aisles: ['FC','Baby','Haircare','Cosmetics','Skincare','Vitamins','Fragrance','PSA','Sports & Nutrition','Parameter'],
  clean: ['Sweeping','Changing bins'],
  checks: [
    {k:'Free Trolleys',t:'qty'},{k:'Free Cages',t:'qty'},{k:CLICK_COLLECT,t:'status'},
    {k:'Outstanding Click & Collect',t:'qty'},{k:'Catalogue Bundles',t:'qtyna'},{k:'Magazine Bundles',t:'qtyna'},
    {k:'MyPals on charge',t:'target',target:6,show:true},{k:'Perfume keys',t:'target',target:2,show:true},
    {k:'Lift Passes in dispensary',t:'target',target:2,show:false},{k:'3PL Enquiries left',t:'qty'},
    {k:'A Frame Signs',t:'status'},{k:'Sunglasses & Baskets inside',t:'status'}
  ],
  duties: ['3PL','Fragrance','Filling fragrance','Scan & print tickets','Click & Collect','Stock sorting','Off Locations'],
  shifts: ['1-9pm','2-9pm','3-9pm','4-9pm','5-9pm'],
  staff: [],
  crew: []
};
const SECTIONS = [
  ['deliveries', 'Deliveries'],
  ['night', 'Night tasks'],
  ['aisles', 'Aisles faced'],
  ['cleaning', 'Cleaning'],
  ['checks', 'General checks'],
  ['trolleys', 'Trolley allocation']
];
// Inline copies of the supplied assets keep section icons available with the app shell.
const SECTION_ICONS = {
  deliveries: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" color="#D98A49" fill="currentColor" role="img" aria-label="Deliveries">
  <title>Deliveries</title>
  <g>
<path d="M5 16 12 6h5v4l-9 12H5z"/>
    <path d="M20 6h16l2 3-5 3H22l-3-3z"/>
    <circle cx="40" cy="7.5" r="2.5"/>
    <path fill-rule="evenodd" d="M7 24 18 13l5 4v25H14L7 35zM11 26v3h8v-3z"/>
    <path fill-rule="evenodd" d="M26 17 32 13l11 11v11l-7 7H26zM30 26v3h8v-3z"/>
    <path d="m5 35 10 9h-4L5 39zM18 44h16l-2 2H16zM39 41l5-7v3l-5 6z"/>
  </g>
</svg>`,
  night: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" color="#D98A49" fill="currentColor" role="img" aria-label="Night tasks">
  <title>Night tasks</title>
  <g>
<path d="M24 4h5l-8 5-5 7-2 5H5v-4L16 7z"/>
    <path d="M5 24h8l1 7 5 5-6 6-7-7z"/>
    <path d="m21 38 8 3 8-1 8-4-6 7-9 3-10-1-5-3z"/>
    <path d="M27 10h6v2.5h-3.5V16H27zM39 10h6v6h-2.5v-3.5H39zM27 22h2.5v3.5H33V28h-6zM42.5 22H45v6h-6v-2.5h3.5z"/>
    <circle cx="36" cy="19" r="2.35"/>
  </g>
</svg>`,
  aisles: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" color="#D98A49" fill="currentColor" role="img" aria-label="Aisles faced">
  <title>Aisles faced</title>
  <g>
<path d="m4 15 12-12h5L4 20zM4 22l4-4v26H4z"/>
    <path fill-rule="evenodd" d="M13 12h16l-8 9H9zM15 16l-2 2h7l2-2zM32 12h14l-7 9H24zM33 16l-2 2h7l2-2z
    M13 24h16l-8 9H9zM15 28l-2 2h7l2-2zM32 24h14l-7 9H24zM33 28l-2 2h7l2-2z
    M13 36h16l-8 9H9zM15 40l-2 2h7l2-2zM32 36h14l-7 9H24zM33 40l-2 2h7l2-2z"/>
  </g>
</svg>`,
  cleaning: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" color="#D98A49" fill="currentColor" role="img" aria-label="Cleaning">
  <title>Cleaning</title>
  <g>
<path d="m34 3 6 0-8 16h-6zM24 22h6l-4 8h-6zM15 31h15l3 4H11z"/>
    <path fill-rule="evenodd" d="M9 37h25l5 9H3zM15 39l-4 5h3l4-5zM23 39l-4 5h3l4-5zM31 39l-4 5h3l3-5z"/>
    <path d="M39 36h4v4h-4zM44 42h4v4h-4z"/>
  </g>
</svg>`,
  checks: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" color="#D98A49" fill="currentColor" role="img" aria-label="General checks">
  <title>General checks</title>
  <g>
<path d="M5 12 12 5h17l-4 4H14l-5 5v23l-4 4zM33 5h7l7 7v5l-9-8h-9z"/>
    <path d="M10 41h31v4H5z"/>
    <path d="m13 20 4-3 4 4 8-8 3 3-11 11zM13 32l4-3 4 4 8-8 3 3-11 11z"/>
    <path d="M34 19h9v3H34zM34 31h9v3H34z"/>
    <circle cx="45" cy="43" r="2.5"/>
  </g>
</svg>`,
  trolleys: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" color="#D98A49" fill="currentColor" role="img" aria-label="Trolley allocation">
  <title>Trolley allocation</title>
  <g>
<path d="m6 25 6-8h7l-6 8zM16 25l6-8h7l-6 8zM26 25l6-8h4l6-13h6v3h-4L35 25z"/>
    <path d="M3 28h40v5H3zM38 25l4-7 2 15h-6z"/>
    <path fill-rule="evenodd" d="m8 37 5-3 5 3v6l-5 3-5-3zM11 39v2l2 1.2 2-1.2v-2l-2-1.2zM29 37l5-3 5 3v6l-5 3-5-3zM32 39v2l2 1.2 2-1.2v-2l-2-1.2z"/>
  </g>
</svg>`,
};
const PHASES = [['night','Night','moon'],['aisles','Aisles','grid'],['cleaning','Clean','bin'],['trolleys','Trolley','cart'],['deliveries','Deliv.','box'],['checks','Checks','tick'],['report','Report','doc']];
const ICON = {
  moon:'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z', grid:'M4 4h16v16H4zM9.5 4v16M14.5 4v16', bin:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
  cart:'M2 3h3l2.5 12.5h11L21 7H6.2M9 20.5h.5M17 20.5h.5', box:'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10', tick:'M4 12.5l5 5L20 6.5',
  doc:'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h4', copy:'M8 8h12v12H8zM16 8V4H4v12h4', close:'M6 6l12 12M18 6L6 18', share:'M12 15V3M8 7l4-4 4 4M5 12v8h14v-8', arrow:'M5 12h14M13 6l6 6-6 6', check:'M8 12.5l3 3 5-6'
};
const svg = (name, size = 16, sw = 1.8) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[name]}"/></svg>`;
const MARK = (size = 22) => `<svg class="mark" width="${size}" height="${size}" viewBox="0 0 24 24" aria-label="NIGHT"><path d="M12 1.8l8.8 5.1v10.2L12 22.2l-8.8-5.1V6.9z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M14.6 7.2a5.2 5.2 0 1 0 0 9.6 4.2 4.2 0 0 1 0-9.6z" fill="var(--orange)"/></svg>`;

// ---------- Data ----------
const KEY = 'night.v1';
const MELBOURNE = 'Australia/Melbourne';
const shiftDateFormatter = new Intl.DateTimeFormat('en-AU', {
  timeZone: MELBOURNE, weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric'
});
const shiftMonthFormatter = new Intl.DateTimeFormat('en-AU', { timeZone: MELBOURNE, month: 'long' });
const blankShift = (crew = CATALOG.crew.slice()) => ({ id: uid(), date: new Date().toISOString(), team: [], crew, delivery: '', remaining: null, remainingNote: '', off: '8:00pm',
  night: {}, aisles: {}, taskNA: { night: [], aisles: [] }, clean: {}, notes: {}, bins: null, checks: {}, workers: {} });
function uid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36); }
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.current) return d; } catch (e) {}
  return { current: blankShift(), history: [], appearance: 'auto', extraStaff: [], extraCrew: [], targets: { 'MyPals on charge': 6, 'Perfume keys': 2, 'Lift Passes in dispensary': 2 } };
}
let db = load();
let saveTimer;
function save() { clearTimeout(saveTimer); saveTimer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} }, 250); }
const S = () => db.current;
function melbourneDate(value) {
  const date = new Date(value);
  if (!value || !Number.isFinite(date.getTime())) {
    return { day: '—', heading: '—', month: '—', report: '—', code: 'BKS-N' };
  }
  const parts = Object.fromEntries(shiftDateFormatter.formatToParts(date).map(({type, value}) => [type, value]));
  const { day, month, year, weekday } = parts;
  return {
    day,
    heading: `${weekday.toUpperCase()} ${day}.${month}.${year}`,
    month: shiftMonthFormatter.format(date).toUpperCase(),
    report: `${day}/${month}/${year}`,
    code: `BKS-N${year.slice(-2)}${month}${day}`
  };
}
function syncShiftDate() {
  if (db.currentFromHistory) return;
  const now = new Date().toISOString();
  const shift = S();
  if (melbourneDate(shift.date).report === melbourneDate(now).report) return;
  shift.date = now;
  save();
}
const W = n => Object.assign({ shift: '3-9pm', t: 0, fc: 0, sec: 0, bins: 0, compactor: 0, duties: [], notes: '' }, S().workers[n] || {});
const storeWorker = (name, worker, shift = S()) => Object.defineProperty(shift.workers, name, {
  value: worker, enumerable: true, writable: true, configurable: true
});
const setW = (n, f) => { const w = W(n); f(w); storeWorker(n, w); };
const target = k => (db.targets && db.targets[k] != null) ? db.targets[k] : (CATALOG.checks.find(c => c.k === k) || {}).target;

// ---------- UI state ----------
const ui = { open: null, row: null, sheet: null, who: null, editingCrew: null, renaming: null };

// ---------- Helpers ----------
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const two = n => String(n).padStart(2, '0');
const decimalInput = /^(?:\d+(?:[.,]\d*)?|[.,]\d+)$/;
function decimalText(value) {
  let text = String(value ?? 0);
  if (typeof value === 'number' && Number.isFinite(value) && value >= 0 && text.includes('e')) {
    const [mantissa, exponent] = text.split('e');
    const [whole, fraction = ''] = mantissa.split('.');
    const digits = whole + fraction;
    const point = whole.length + Number(exponent);
    text = point <= 0 ? '0.' + '0'.repeat(-point) + digits
      : point >= digits.length ? digits.padEnd(point, '0')
      : digits.slice(0, point) + '.' + digits.slice(point);
  }
  if (!decimalInput.test(text)) return '0';
  const [whole, fraction = ''] = text.split(/[.,]/);
  const integer = whole.replace(/^0+/, '') || '0';
  const decimals = fraction.replace(/0+$/, '');
  return decimals ? integer + '.' + decimals : integer;
}
function sumDecimals(values) {
  const parts = values.map(value => decimalText(value).split('.'));
  const places = parts.reduce((max, [, fraction = '']) => Math.max(max, fraction.length), 0);
  // Add scaled decimal digits exactly, including values that need text storage.
  const total = parts.reduce((sum, [whole, fraction = '']) =>
    sum + BigInt(whole + fraction.padEnd(places, '0')), 0n);
  if (!places) return String(total);
  const digits = String(total).padStart(places + 1, '0');
  return decimalText(digits.slice(0, -places) + '.' + digits.slice(-places));
}
const assigned = (g, k) => S()[g][k] || [];
const startsAtZero = check => check.t === 'qty' || check.t === 'qtyna';
const checkValue = (shift, check) => shift.checks[check.k] ?? (startsAtZero(check) ? 0 : undefined);
const taskNA = (shift, group, task) => shift.taskNA?.[group]?.includes(task) || false;
const taskOpen = (shift, group, task) => !shift[group][task]?.length && !taskNA(shift, group, task);
function setTaskNA(group, tasks) {
  (S().taskNA ??= {})[group] = tasks;
}
const uniq = a => [...new Set(a)];
const crewRosterKey = which => which === 'crew' ? 'extraCrew' : 'extraStaff';
const crewNames = which => uniq((db[crewRosterKey(which)] || []).concat(S()[which]));
const nameKey = name => name.trim().normalize('NFC').toLowerCase();
const shiftCrew = shift => uniq(shift.team.concat(shift.crew));

function updateCrewName(which, oldName, replacement) {
  const change = names => {
    const remaining = replacement == null
      ? names.filter(name => name !== oldName)
      : names.map(name => name === oldName ? replacement : name);
    return uniq(remaining);
  };
  const roster = crewRosterKey(which);
  db[roster] = change(crewNames(which));
  S()[which] = change(S()[which]);
  if (S().clickCollectStaff === oldName && !shiftCrew(S()).includes(oldName)) {
    if (replacement == null) delete S().clickCollectStaff;
    else S().clickCollectStaff = replacement;
  }
  const groups = which === 'crew' ? ['night'] : ['aisles', 'clean'];
  groups.forEach(group => {
    Object.entries(S()[group]).forEach(([task, names]) => {
      if (names.includes(oldName)) S()[group][task] = change(names);
    });
  });
  if (which === 'team' && Object.prototype.hasOwnProperty.call(S().workers, oldName)) {
    if (replacement != null) storeWorker(replacement, S().workers[oldName]);
    delete S().workers[oldName];
  }
}
function haptic() {
  // Clicking the label transfers focus to the hidden switch.
  document.getElementById('hapticSwitch')?.click();
  if (navigator.vibrate) navigator.vibrate(8);
}
function toast(m) { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 1700); }

// ---------- Report ----------
function report(s = S()) {
  const date = melbourneDate(s.date).report, sep = '➖'.repeat(12);
  const st = x => x === 'Done' ? '✅' : (x || '');
  const line = (g, k) => taskNA(s, g, k) ? '' : [(s[g][k] || []).join(', '), s.notes[g + '|' + k] || ''].filter(Boolean).join(' — ');
  const b = s.bins;
  const bins = b == null ? '' : b === 0 ? '✅ Done' : b === 1 ? '1 bin needs to be done' : b + ' bins need to be done';
  const checks = CATALOG.checks.map(c => {
    const v = checkValue(s, c);
    if (c.k === CLICK_COLLECT && v === 'Done' && s.clickCollectStaff) {
      return CLICK_COLLECT + ': Done (' + s.clickCollectStaff + ')';
    }
    if (startsAtZero(c) && v === 0) return c.k + ': ';
    const val = v == null ? '' : (c.t === 'status' ? st(v) : String(v));
    return c.k + ': ' + val + (c.show && v != null ? '/' + target(c.k) : '');
  }).join('\n');
  const tro = s.team.map(n => {
    const w = Object.assign({ shift: '3-9pm', t: 0, fc: 0, sec: 0, bins: 0, compactor: 0, duties: [], notes: '' }, s.workers[n] || {});
    const trolleys = decimalText(w.t), fcHours = decimalText(w.fc);
    return '•' + n + ' (' + w.shift + ')\n' + [
      trolleys === '0' ? '' : trolleys + (trolleys === '1' ? ' trolley' : ' trolleys'),
      fcHours === '0' ? '' : fcHours + ' hrs FC',
      w.sec ? w.sec + ' minutes security cover' : '',
      w.bins ? w.bins + ' bin ' + (w.bins === 1 ? 'run' : 'runs') : '',
      w.compactor ? w.compactor + ' compactor ' + (w.compactor === 1 ? 'run' : 'runs') : ''
    ].concat(w.duties, [w.notes]).filter(Boolean).join('\n');
  }).join('\n\n');
  return [
    '😴 Bourke Street Night Report 🌃 —' + date,
    '🚚 DELIVERIES:\n\n' + s.delivery + '\n\n📦Remaining Stocks: ' + st(s.remaining) + ' ' + (s.remainingNote || ''),
    '✨ 📋NIGHT TASKS:\n•Off Locations (Fill & Face) @ ' + s.off + '\n' + CATALOG.night.map(k => '•' + k + ': ' + line('night', k)).join('\n'),
    '🪟AISLES FACED:\n' + CATALOG.aisles.map(k => '•' + k + ': ' + line('aisles', k)).join('\n'),
    '🧹CLEANING:\nBin Run: ' + bins + '\n' + CATALOG.clean.map(k => k + ': ' + (s.clean[k] || []).join(', ')).join('\n'),
    '📋GENERAL CHECKS:\n' + checks,
    '🛷TROLLEY ALLOCATION (' + date + ')\n\n' + tro
  ].join('\n' + sep + '\n');
}

// ---------- Metrics ----------
function metrics(s = S()) {
  const night = CATALOG.night.filter(task => !taskOpen(s, 'night', task)).length;
  const aisles = CATALOG.aisles.filter(task => !taskOpen(s, 'aisles', task)).length;
  const clean = CATALOG.clean.filter(task => s.clean[task]?.length).length;
  const wk = n => Object.assign({ t: 0, fc: 0, sec: 0, bins: 0, compactor: 0, duties: [], notes: '' }, s.workers[n] || {});
  const workers = s.team.map(wk);
  const idle = workers.filter(w => decimalText(w.t) === '0' && decimalText(w.fc) === '0' && !w.sec && !w.bins && !w.compactor && !w.duties.length && !w.notes).length;
  const checks = CATALOG.checks.filter(c => checkValue(s, c) != null).length;
  const miss = [];
  if (night < CATALOG.night.length) miss.push(['night', 'NIGHT TASKS ×' + (CATALOG.night.length - night)]);
  if (aisles < CATALOG.aisles.length) miss.push(['aisles', 'AISLES ×' + (CATALOG.aisles.length - aisles)]);
  if (!s.delivery.trim()) miss.push(['deliveries', 'DELIVERY LIST']);
  if (!s.remaining) miss.push(['deliveries', 'STOCK STATUS']);
  if (s.bins == null) miss.push(['cleaning', 'BINS']);
  if (checks < CATALOG.checks.length) miss.push(['checks', 'CHECKS ×' + (CATALOG.checks.length - checks)]);
  if (idle) miss.push(['trolleys', 'IDLE STAFF ×' + idle]);
  const totT = sumDecimals(workers.map(w => w.t)), totF = sumDecimals(workers.map(w => w.fc));
  const cleanSteps = (s.bins != null ? 1 : 0) + clean;
  const delivStarted = !!(s.delivery.trim() || s.remaining), delivDone = !!(s.delivery.trim() && s.remaining);
  const tri = (d, p) => d ? 'done' : p ? 'active' : 'open';
  const state = {
    night: tri(night === CATALOG.night.length, night > 0), aisles: tri(aisles === CATALOG.aisles.length, aisles > 0),
    cleaning: tri(cleanSteps === 3, cleanSteps > 0), trolleys: tri(s.team.length > 0 && idle === 0, totT !== '0'),
    deliveries: tri(delivDone, delivStarted), checks: tri(checks === CATALOG.checks.length, checks > 0), report: miss.length ? 'blocking' : 'done'
  };
  return { night, aisles, clean, done: night + aisles + clean, total: CATALOG.night.length + CATALOG.aisles.length + CATALOG.clean.length, checks, idle, miss, totT, totF, state };
}
function meta(id, m) {
  const s = S();
  switch (id) {
    case 'deliveries': { const l = s.delivery.split('\n').filter(x => x.trim()).length; return [l ? l + ' LINES PASTED' : 'NO LIST PASTED YET', s.remaining ? s.remaining.toUpperCase() : 'OPEN', s.remaining === 'Outstanding']; }
    case 'night': { const left = CATALOG.night.length - m.night; return [`${m.night}/${CATALOG.night.length} RESOLVED · OFF @ ${s.off.toUpperCase()}`, left ? left + ' OPEN' : 'DONE', false]; }
    case 'aisles': { const left = CATALOG.aisles.length - m.aisles; return [`${m.aisles}/${CATALOG.aisles.length} RESOLVED`, left ? left + ' OPEN' : 'DONE', false]; }
    case 'cleaning': { const b = s.bins; return [(b == null ? 'BINS NOT RECORDED' : b === 0 ? 'ALL BINS DONE' : b + ' BINS LEFT') + ` · ${m.clean}/2 DUTIES`, b > 0 ? b + ' LEFT' : b == null ? 'OPEN' : (m.clean === 2 ? 'DONE' : (2 - m.clean) + ' OPEN'), b > 0]; }
    case 'checks': { const left = CATALOG.checks.length - m.checks; return [`${m.checks}/${CATALOG.checks.length} RECORDED`, left ? left + ' OPEN' : 'DONE', false]; }
    case 'trolleys': return [`${m.totT} TROLLEYS · ${m.totF}H FC · ${s.team.length} STAFF`, m.idle ? m.idle + ' IDLE' : (s.team.length ? 'DONE' : 'NO TEAM'), m.idle > 0];
  }
}

// ---------- DOM rendering ----------
const renderedViews = new WeakMap();

function nodeKey(node) {
  if (node.nodeType !== 1) return String(node.nodeType);
  const { dataset } = node;
  const identity = node.id || dataset.uiKey ||
    (dataset.a && JSON.stringify([dataset.a, dataset.g, dataset.k, dataset.n, dataset.v])) ||
    (dataset.in && JSON.stringify([dataset.in, dataset.n, dataset.key]));
  return JSON.stringify([node.namespaceURI, node.localName, identity || '']);
}

function patchChildren(parent, template) {
  const available = new Map();
  for (const child of parent.childNodes) {
    const key = nodeKey(child);
    if (!available.has(key)) available.set(key, []);
    available.get(key).push(child);
  }

  const children = Array.from(template.childNodes, next => {
    const current = available.get(nodeKey(next))?.shift();
    return { current, next };
  });
  // Remove obsolete nodes first so deletions don't move surviving controls.
  for (const unmatched of available.values()) {
    for (const child of unmatched) child.remove();
  }

  let cursor = parent.firstChild;
  for (const { current, next } of children) {
    const node = current || next.cloneNode(true);
    if (node !== cursor) parent.insertBefore(node, cursor);
    if (current) patchNode(current, next);
    cursor = node.nextSibling;
  }
}

function patchNode(current, next) {
  if (current.isEqualNode(next)) return;
  if (current.nodeType !== 1) {
    current.nodeValue = next.nodeValue;
    return;
  }
  const textControl = current.localName === 'input' || current.localName === 'textarea';
  const modelChanged = textControl && current.defaultValue !== next.defaultValue;
  for (const attribute of Array.from(current.attributes)) {
    if (!next.hasAttribute(attribute.name)) current.removeAttribute(attribute.name);
  }
  for (const { name, value } of next.attributes) {
    if (current.getAttribute(name) !== value) current.setAttribute(name, value);
  }
  if (textControl) {
    // Unchanged defaults leave unsaved drafts, caret and IME composition alone.
    if (modelChanged && current.type !== 'file') {
      if (current.defaultValue !== next.defaultValue) current.defaultValue = next.defaultValue;
      if (current.value !== next.value) current.value = next.value;
    }
    return;
  }
  patchChildren(current, next);
  if (current.localName === 'select' && current.value !== next.value) current.value = next.value;
}

function patchMarkup(root, html, view = '') {
  const previous = renderedViews.get(root);
  if (previous?.html === html && previous.view === view) return;
  const template = document.createElement('template');
  template.innerHTML = html;
  if (previous && previous.view === view) patchChildren(root, template.content);
  else root.replaceChildren(template.content);
  renderedViews.set(root, { html, view });
}

// ---------- Render: home ----------
function render() {
  const s = S(), m = metrics(), date = melbourneDate(s.date);
  const onShift = uniq(s.team.concat(s.crew)).length;
  const pct = Math.round(m.done / m.total * 100);
  patchMarkup(document.getElementById('app'), `
  <header class="top">
    <div class="topbar">
      <div class="topbar-brand">${MARK()}<span class="vbar"></span><span class="word">NIGHT</span></div>
      <button class="outline topbar-new-shift" data-a="newShift">+ NEW SHIFT</button>
      <div class="topbar-tools"><span class="mono muted">${date.heading}</span>
        <button class="iconbtn menu" data-a="sheet" data-v="menu" aria-label="Menu"><span></span><span></span></button>
      </div>
    </div>
    <div class="rule sage"></div>
    <div class="hero">
      <span class="giant" aria-hidden="true">${date.day}</span>
      <div class="hero-r"><span class="tag">NIGHT HUB</span><h1>Bourke St</h1><span class="mono muted">NIGHT SHIFT · ${date.month}</span></div>
    </div>
    <div class="rule thick"></div>
    <div class="codeline"><div><span class="mono xs muted">SHIFT CODE</span><b class="mono">${date.code}</b></div>
      <div class="barcode" aria-hidden="true">${barcode(date.code)}</div>
      <div class="r"><span class="mono xs muted">ON SHIFT</span><b class="mono">${two(onShift)}</b></div></div>
  </header>
  <section class="panel timeline" aria-label="Shift timeline">
    <div class="phases"><div class="ph p1"><span>Phase 1 · Floor allocation</span><i></i></div><div class="ph p2"><span>Phase 2 · Close-out</span><i></i></div></div>
    <div class="blocks">${PHASES.map(([id, label, ic], i) => { const st = m.state[id];
      return `<button class="blk ${st}" data-a="${id === 'report' ? 'sheet' : 'openSec'}" data-v="${id === 'report' ? 'report' : id}" aria-label="${label}, ${st}">
        <span class="face"><span class="row"><span>${two(i + 1)}</span>${st === 'done' ? '<span>✓</span>' : ''}</span>${svg(ICON[ic] ? ic : 'doc', 14, 2)}</span>
        <span class="lbl">${label}</span></button>`; }).join('')}</div>
    <div class="legend"><span><i class="sw done"></i>DONE</span><span><i class="sw active"></i>ACTIVE</span><span><i class="sw open"></i>OPEN</span><span><i class="sw blocking"></i>BLOCKS REPORT</span></div>
  </section>
  <div class="stats">
    <div class="stat cov"><div class="row"><b class="big">${two(m.done)}/${m.total}</b>${svg('check', 18, 2)}</div><div class="foot"><span>DUTIES RESOLVED</span><span>${pct}%</span></div></div>
    <button class="stat rep" data-a="sheet" data-v="report"><div class="row"><b class="big ${m.miss.length ? 'warn' : ''}">${m.miss.length || 'Ready'}</b>${svg('doc', 18, 2)}</div>
      <div class="foot"><span>${m.miss.length ? 'REPORT FIELDS OPEN' : 'REPORT READY'}</span><span>OPEN →</span></div></button>
  </div>
  <div class="rulelabel"><span>Shift log</span><i></i><span class="mono xs muted">6 SECTIONS · ${SECTIONS.filter(([id]) => m.state[id] === 'done').length} DONE</span></div>
  <div class="log">${SECTIONS.map(([id, title]) => { const [line, tag, warn] = meta(id, m), open = ui.open === id, done = m.state[id] === 'done';
    return `<div class="sec" id="sec-${id}">
      <button class="secrow ${open ? 'open' : ''}" data-a="toggleSec" data-v="${id}" aria-expanded="${open}">
        <span class="t"><span class="section-icon" aria-hidden="true">${SECTION_ICONS[id]}</span><b>${title}</b><span class="mono xs">${esc(line)}</span></span>
        <span class="chip ${done ? 'done' : warn ? 'warn' : ''}">${tag}</span><span class="arr">${svg('arrow', 18, 2)}</span></button>
      ${open ? `<div class="body">${sectionBody(id)}</div>` : ''}</div>`; }).join('')}</div>
  <footer class="foot2"><span>${MARK(14)} BOURKE ST · NIGHT ARCHIVE</span><span>${date.code} · v${APP_VERSION}</span></footer>
  <nav class="bar">
    <div class="status mono xs"><span>${two(m.done)}/${m.total} RESOLVED</span><span class="${m.miss.length ? 'warn' : 'muted'}">${m.miss.length ? m.miss.length + ' REPORT FIELDS OPEN' : 'REPORT READY'}</span></div>
    <button class="round" data-a="copy" aria-label="Copy and share report">${svg('copy', 18)}</button>
    <button class="pill" data-a="sheet" data-v="crew">CREW</button>
    <button class="pill solid" data-a="sheet" data-v="report">REPORT<span class="badge ${m.miss.length ? '' : 'ok'}">${m.miss.length || '✓'}</span></button>
  </nav>`);
  applyTheme();
  renderLayer();
}
function barcode(code) {
  return [...(code + 'NIGHT')].flatMap(ch => { const v = ch.charCodeAt(0); return [[1 + v % 3, 1 + (v >> 2) % 2], [1 + (v >> 3) % 2, 2 + v % 2]]; })
    .map(([w, g]) => `<i style="width:${w}px;margin-right:${g}px"></i>`).join('');
}

// ---------- Section bodies ----------
function sectionBody(id) {
  const s = S();
  if (id === 'deliveries') return `
    <span class="mono xs muted">DELIVERY LIST</span>
    <textarea data-in="delivery" placeholder="Paste tonight's delivery list" rows="5">${esc(s.delivery)}</textarea>
    <span class="mono xs muted">REMAINING STOCK</span>
    <div class="scale c3">${['Pending', 'Done', 'Outstanding'].map(o => `<button class="cell ${s.remaining === o ? (o === 'Done' ? 'zero' : 'on') : ''}" data-a="remaining" data-v="${o}">${o.toUpperCase()}</button>`).join('')}</div>
    <input data-in="remainingNote" placeholder="Stock note" value="${esc(s.remainingNote)}">`;
  if (id === 'night') return `
    <div class="offrow"><label for="off">Off Locations, fill &amp; face</label><input id="off" class="mono" data-in="off" value="${esc(s.off)}"></div>
    ${matrix('night', CATALOG.night, s.crew, 'TASK')}`;
  if (id === 'aisles') return matrix('aisles', CATALOG.aisles, s.team, 'AISLE');
  if (id === 'cleaning') { const b = s.bins; return `
    <div class="binhead"><b class="bigbin ${b > 0 ? 'warn' : ''}">${b == null ? '—' : two(b)}</b><span><b>${b == null ? 'Not recorded yet' : b === 0 ? 'All bins done' : (b === 1 ? '1 bin' : b + ' bins') + ' still to run'}</b><span class="mono xs muted">BIN RUN</span></span></div>
    <div class="scale c7">${['DONE', 1, 2, 3, 4, 5, 6].map((v, i) => `<button class="cell ${b === i ? (i ? 'on' : 'zero') : ''}" data-a="bins" data-v="${i}">${v}</button>`).join('')}</div>
    ${matrix('clean', CATALOG.clean, s.team, 'DUTY')}`; }
  if (id === 'checks') return `<div class="tiles">${CATALOG.checks.map(tile).join('')}</div>
    <p class="hint">Tap to count up. Equipment fills to its target on the first tap. Status tiles cycle Done, Out, N/A. Open corners with a + mean not recorded yet.</p>`;
  if (id === 'trolleys') return s.team.length ? s.team.map(trolleyCard).join('') + `<p class="hint">Tap a value to set it. The last cell takes any number. Tap the shift to cycle it; ••• opens shift, security, bin and compactor runs, duties and notes.</p>`
    : `<p class="empty">No team selected. Tap CREW to choose tonight's team.</p>`;
  return '';
}
function matrix(g, rows, pool, head) {
  const shift = S(), flexible = g !== 'clean';
  const emptyCrew = !pool.length ? `<p class="empty">${g === 'night' ? "No night crew selected. Tap CREW to choose who's on." : "No team selected. Tap CREW to choose tonight's team."}</p>` : '';
  if (!flexible && !pool.length) return emptyCrew;
  const loads = pool.map(n => rows.filter(k => !taskNA(shift, g, k) && assigned(g, k).includes(n)).length), max = Math.max(0, ...loads);
  const cols = `minmax(0,1fr)${flexible ? ' 44px' : ''}${pool.length ? ` repeat(${pool.length}, 40px)` : ''}`;
  const minWidth = flexible ? 144 + pool.length * 40 : pool.length > 6 ? 150 + pool.length * 40 : 0;
  return `${emptyCrew}<div class="panel matrix ${flexible || pool.length > 6 ? 'wide' : ''}"><div class="mx" style="--cols:${cols};min-width:${minWidth}px">
    <div class="mrow head"><span class="mono xs muted">${head}</span>${flexible ? '<span class="mono xs muted task-na-head">N/A</span>' : ''}${pool.map(n => `<span class="who"><b>${esc(n.slice(0, 2).toUpperCase())}</b>${flexible ? `<small>${esc(n.length > 6 ? n.slice(0, 5) + '.' : n)}</small>` : ''}</span>`).join('')}</div>
    ${rows.map(k => { const a = assigned(g, k), key = g + '|' + k, note = shift.notes[key], skipped = taskNA(shift, g, k);
      return `<div class="mrow${skipped ? ' task-skipped' : ''}" data-ui-key="${esc(key)}"><button class="task ${a.length ? '' : 'muted'}" data-a="${flexible ? 'noteRow' : 'noop'}" data-v="${esc(key)}">${esc(k)}${note ? '<i class="dot">•</i>' : ''}</button>
        ${flexible ? `<button class="mc task-na" data-a="toggleTaskNA" data-g="${g}" data-k="${esc(k)}" aria-label="N/A for ${esc(k)}" aria-pressed="${skipped}"><span>${skipped ? 'N/A' : '—'}</span></button>` : ''}
        ${pool.map(n => { const on = a.includes(n); return `<button class="mc ${on ? 'on' : ''}" data-a="assign" data-g="${g}" data-k="${esc(k)}" data-n="${esc(n)}" aria-label="${on ? 'Remove' : 'Assign'} ${esc(n)} ${on ? 'from' : 'to'} ${esc(k)}"><span>${on ? esc(n.slice(0, 2).toUpperCase()) : '+'}</span></button>`; }).join('')}</div>
        ${ui.row === key ? `<input class="note" data-in="note" data-key="${esc(key)}" placeholder="Note for ${esc(k)}" value="${esc(note || '')}">` : ''}`; }).join('')}
    ${flexible && pool.length ? `<div class="mrow load"><span class="mono xs muted">LOAD</span><span></span>${loads.map(l => `<span class="lbar"><small class="mono">${l}</small><i style="height:${l ? Math.round(l / Math.max(1, max) * 30) + 2 : 2}px" class="${l && l === max ? 'max' : l ? 'some' : ''}"></i></span>`).join('')}</div>` : ''}
  </div></div>${flexible ? `<p class="hint">Tap a name’s column to assign, or use N/A for duties you’re skipping. Tap a task name to add a note.</p>
    <button class="outline" data-a="bulkTaskNA" data-v="${g}"${rows.some(task => taskOpen(shift, g, task)) ? '' : ' disabled'}>Mark remaining as N/A</button>` : ''}`;
}
function tile(c) {
  const s = S(), v = checkValue(s, c), n = typeof v === 'number' ? v : 0;
  let cls = '', val = '+', minus = false;
  if (v == null) cls = 'unrecorded';
  else if (c.t === 'status') { val = v === 'Outstanding' ? 'Out' : v; cls = v === 'Done' ? 'done' : v === 'Outstanding' ? 'out' : ''; }
  else if (c.t === 'target') { val = n + '/' + target(c.k); cls = n === target(c.k) ? 'done' : 'short'; minus = true; }
  else { val = v === 'N/A' ? 'N/A' : String(v); minus = n > 0; }
  const staffPicker = c.k === CLICK_COLLECT && v === 'Done' ? clickCollectPicker(s) : '';
  return `<div class="tile ${cls}${c.t !== 'status' ? ' tile-count' : ''}${c.t === 'qtyna' ? ' tile-na' : ''}${staffPicker ? ' tile-attributed' : ''}" data-ui-key="${esc(c.k)}"><button class="tbody" data-a="check" data-v="${esc(c.k)}"><span class="tk">${esc(c.k)}</span><b>${val}</b></button>
    ${minus ? `<button class="minus" data-a="checkMinus" data-v="${esc(c.k)}" aria-label="Decrease ${esc(c.k)}">−</button>` : ''}
    ${c.t === 'qtyna' ? `<button class="na ${v === 'N/A' ? 'on' : ''}" data-a="checkNA" data-v="${esc(c.k)}" aria-label="N/A for ${esc(c.k)}" aria-pressed="${v === 'N/A'}">N/A</button>` : ''}
    ${staffPicker}</div>`;
}
function clickCollectPicker(shift) {
  const names = shiftCrew(shift), selected = shift.clickCollectStaff;
  if (!names.length && !selected) return '';
  // A person deselected from tonight's crew can still have completed the check.
  const previous = selected && !names.includes(selected)
    ? `<option selected disabled value="${esc(selected)}">${esc(selected)}</option>` : '';
  return `<select class="check-staff" data-in="clickCollectStaff" aria-label="Click &amp; Collect completed by">
    <option value="">${selected ? 'Clear attribution' : 'Completed by…'}</option>${previous}
    ${names.map(name => `<option value="${esc(name)}"${name === selected ? ' selected' : ''}>${esc(name)}</option>`).join('')}
  </select>`;
}
function trolleyCard(n) {
  const w = W(n), trolleyVals = [0, 1, 2, 3, 4, 5], fcVals = [0, 0.5, 1, 1.5, 2, 3];
  const trolleys = decimalText(w.t), fcHours = decimalText(w.fc);
  const extras = [w.sec ? 'SEC ' + w.sec + 'M' : '', w.bins ? 'BIN ×' + w.bins : '', w.compactor ? 'COMP ×' + w.compactor : '', w.duties.join(' · ').toUpperCase(), w.notes ? 'NOTE' : ''].filter(Boolean).join(' · ') || 'NO EXTRAS';
  const tCustom = !trolleyVals.some(value => String(value) === trolleys);
  const fCustom = !fcVals.some(value => String(value) === fcHours);
  return `<div class="panel card" data-ui-key="${esc(n)}"><div class="cardhead"><span class="who2"><b>${esc(n)}</b><span class="mono xs muted">${esc(extras)}</span></span>
    <button class="outline mono" data-a="cycleShift" data-v="${esc(n)}">${esc(w.shift.toUpperCase())}</button>
    <button class="outline sq" data-a="extras" data-v="${esc(n)}" aria-label="More for ${esc(n)}">•••</button></div>
    <div class="scale c7 lab"><span class="mono xs muted">TR</span>${trolleyVals.map(v => `<button class="cell ${trolleys === String(v) ? (v ? 'on' : 'zero') : ''}" data-a="setT" data-n="${esc(n)}" data-v="${v}">${v}</button>`).join('')}
      <input class="cell custom ${tCustom ? 'on' : ''}" inputmode="decimal" enterkeyhint="done" placeholder="…" data-in="customT" data-n="${esc(n)}" value="${tCustom ? trolleys : ''}" aria-label="Custom trolleys"></div>
    <div class="scale c7 lab"><span class="mono xs muted">FC</span>${fcVals.map(v => `<button class="cell ${fcHours === String(v) ? (v ? 'on' : 'zero') : ''}" data-a="setF" data-n="${esc(n)}" data-v="${v}">${v === 0.5 ? '.5' : v}</button>`).join('')}
      <input class="cell custom ${fCustom ? 'on' : ''}" inputmode="decimal" enterkeyhint="done" placeholder="…" data-in="customF" data-n="${esc(n)}" value="${fCustom ? fcHours : ''}" aria-label="Custom FC hours"></div></div>`;
}

// ---------- Layer: sheets ----------
function renderCrewRoster(which, title, duties) {
  const names = crewNames(which), editing = ui.editingCrew === which;
  const toggle = which === 'crew' ? 'toggleCrew' : 'toggleTeam';
  const input = which === 'crew' ? 'addCrew' : 'addTeam';
  return `
    <div class="rulelabel crew-label"><span>${title}</span><i></i><span class="mono xs muted">${duties}</span>
      ${names.length ? `<button class="crew-edit mono" data-a="editCrew" data-v="${which}" aria-label="${editing ? 'Finish editing' : 'Edit'} ${title}" aria-pressed="${editing}">${editing ? 'DONE' : 'EDIT'}</button>` : ''}</div>
    <div class="chips">${names.map(name => {
      const safe = esc(name), active = S()[which].includes(name) ? 'on' : '';
      if (!editing) return `<button class="chip2 ${active}" data-a="${toggle}" data-v="${safe}">${safe}</button>`;
      if (ui.renaming === name) return `<div class="addrow crew-rename" data-ui-key="${safe}">
        <input id="renameCrewName" aria-label="New name for ${safe}" value="${safe}" enterkeyhint="done">
        <button class="outline" data-a="saveCrewName">SAVE</button>
        <button class="iconbtn" data-a="cancelCrewRename" aria-label="Cancel rename">${svg('close')}</button></div>`;
      return `<div class="crew-member" data-ui-key="${safe}"><button class="chip2 ${active}" data-a="renameCrew" data-v="${safe}" aria-label="Rename ${safe}">${safe}</button>
        <button class="iconbtn crew-delete" data-a="deleteCrew" data-v="${safe}" aria-label="Delete ${safe}">${svg('bin', 15)}</button></div>`;
    }).join('')}</div>
    <div class="addrow"><input id="${input}" aria-label="Add a name to ${title}" placeholder="Add a name" enterkeyhint="done"><button class="outline" data-a="addName" data-v="${which}">ADD</button></div>`;
}

function renderLayer() {
  const L = document.getElementById('layer'), s = S();
  if (!ui.sheet) {
    patchMarkup(L, '');
    if (L.className) L.className = '';
    return;
  }
  let html = '';
  if (ui.sheet === 'report') {
    const m = metrics(s);
    const date = melbourneDate(s.date);
    html = `<div class="full sheetbg"><div class="shead"><span class="mono">NIGHT REPORT · ${date.report.replaceAll('/', '.')}</span><button class="iconbtn sqb" data-a="close" aria-label="Close">${svg('close', 16, 2)}</button></div>
      <div class="rule sage"></div>
      <div class="hero small"><span class="giant ${m.miss.length ? 'warn' : ''}" aria-hidden="true">${m.miss.length ? two(m.miss.length) : 'OK'}</span>
        <div class="hero-r"><h1>Report</h1><b class="${m.miss.length ? 'warn' : ''}">${m.miss.length ? m.miss.length + (m.miss.length === 1 ? ' field' : ' fields') + ' still empty' : 'Ready to send'}</b></div></div>
      <div class="rule thick"></div>
      ${m.miss.length ? `<div class="tags" data-ui-key="report-tags">${m.miss.map(([sec, lbl]) => `<button class="mtag" data-ui-key="${esc(lbl)}" data-a="jump" data-v="${sec}"><i></i>${lbl} →</button>`).join('')}</div>` : ''}
      <div class="reptext" data-ui-key="report-text"><pre>${esc(report())}</pre></div>
      <button class="primary" data-a="copy">Copy Report ${svg('share', 18, 2)}</button></div>`;
  } else if (ui.sheet === 'menu') {
    html = `<div class="full menu"><div class="shead"><span class="mono">NIGHT · INDEX</span><button class="iconbtn sqb" data-a="close" aria-label="Close menu">${svg('close', 16, 2)}</button></div><div class="rule ink"></div>
      <div class="mlist">${[['01', 'Tonight', 'close'], ['02', 'Crew', 'crew'], ['03', 'Report', 'report'], ['04', 'History', 'history'], ['05', 'Settings', 'settings']].map(([n, l, v], i) =>
        `<button data-a="${v === 'close' ? 'close' : 'sheet'}" data-v="${v}"><small class="mono">${n}</small><b>${l}</b>${i === 0 ? '<i></i>' : ''}</button>`).join('')}</div>
      <div class="appear"><span class="mono xs">APPEARANCE</span><div class="seg">${['auto', 'graphite', 'sage'].map(a => `<button class="${db.appearance === a ? 'on' : ''}" data-a="appearance" data-v="${a}">${a.toUpperCase()}</button>`).join('')}</div></div>
      <div class="wordmark" aria-hidden="true"><span>NIGHT</span></div></div>`;
  } else if (ui.sheet === 'crew') {
    html = sheet(`<div class="sh-title"><h2>Crew <span class="warn">${two(uniq(s.team.concat(s.crew)).length)}</span></h2><button class="donebtn" data-a="close">DONE</button></div>
      ${renderCrewRoster('team', 'Evening team', 'AISLES · CLEANING · TROLLEYS')}
      ${renderCrewRoster('crew', 'Night crew', 'NIGHT TASKS')}`);
  } else if (ui.sheet === 'extras' && ui.who) {
    const n = ui.who, w = W(n), shCustom = !CATALOG.shifts.includes(w.shift);
    const secCustom = !SECURITY_PRESETS.includes(w.sec);
    html = sheet(`<div class="sh-title"><div><span class="mono xs muted">TROLLEY EXTRAS</span><h2>${esc(n)}</h2></div><button class="donebtn" data-a="close">DONE</button></div>
      <span class="mono xs muted">SHIFT</span>
      <div class="scale c6">${CATALOG.shifts.map(x => `<button class="cell ${w.shift === x ? 'on' : ''}" data-a="xShift" data-v="${x}">${x.replace('-9pm', 'PM')}</button>`).join('')}
        <input class="cell custom ${shCustom ? 'on' : ''}" placeholder="OTHER" data-in="customShift" value="${shCustom ? esc(w.shift) : ''}" autocapitalize="off" aria-label="Custom shift"></div>
      <span class="mono xs muted">SECURITY COVER · MIN</span>
      <div class="scale c4">${SECURITY_PRESETS.map(v => `<button class="cell ${w.sec === v ? (v ? 'on' : 'zero') : ''}" data-a="xSec" data-v="${v}">${v || 'OFF'}</button>`).join('')}
        <input id="securityMinutes" class="cell custom ${secCustom ? 'on' : ''}" inputmode="numeric" enterkeyhint="done" placeholder="CUSTOM" data-in="customSecurity" data-n="${esc(n)}" value="${secCustom ? esc(w.sec) : ''}" aria-label="Custom security cover minutes"></div>
      <span class="mono xs muted">BIN RUNS</span>
      <div class="scale c5">${[0, 1, 2, 3, 4].map(v => `<button class="cell ${w.bins === v ? (v ? 'on' : 'zero') : ''}" data-a="xBins" data-v="${v}">${v || 'NONE'}</button>`).join('')}</div>
      <span class="mono xs muted">COMPACTOR RUNS</span>
      <div class="scale c4">${[0, 1, 2, 3].map(v => `<button class="cell ${w.compactor === v ? (v ? 'on' : 'zero') : ''}" data-a="xComp" data-v="${v}">${v || 'NONE'}</button>`).join('')}</div>
      <span class="mono xs muted">ALSO RESPONSIBLE FOR</span>
      <div class="chips">${CATALOG.duties.map(dd => `<button class="chip2 ${w.duties.includes(dd) ? 'on' : ''}" data-a="xDuty" data-v="${esc(dd)}">${esc(dd)}</button>`).join('')}</div>
      <span class="mono xs muted">CUSTOM NOTE</span>
      <input data-in="workerNote" placeholder="Anything else for the report" value="${esc(w.notes)}">`);
  } else if (ui.sheet === 'history') {
    html = sheet(`<div class="sh-title"><h2>History</h2></div>
      <div class="rulelabel"><span>Saved shifts</span><i></i><span class="mono xs muted">${db.history.length} ON THIS IPHONE</span></div>
      ${db.history.length ? db.history.map((h, i) => { const hm = metrics(h);
        return `<div class="hist" data-ui-key="${esc(h.id)}"><div class="row"><b class="mono">${melbourneDate(h.date).heading}</b>
          <span class="chip ${hm.miss.length ? 'warn' : 'done'}">${hm.miss.length ? hm.miss.length + ' OPEN' : 'COMPLETE'}</span></div>
          <span class="muted small">${hm.done}/${hm.total} duties · ${hm.checks}/12 checks · ${hm.totT} trolleys · ${h.team.length} staff</span>
          <div class="row gap"><button class="outline" data-a="openHist" data-v="${i}">OPEN</button><button class="outline" data-a="dupHist" data-v="${i}">DUPLICATE TEAM</button><button class="outline del" data-a="delHist" data-v="${i}">DELETE</button></div></div>`; }).join('')
        : '<p class="empty">No saved shifts yet. Starting a new shift saves tonight here first.</p>'}`);
  } else if (ui.sheet === 'settings') {
    html = sheet(`<div class="sh-title"><h2>Settings</h2><button class="donebtn" data-a="close">DONE</button></div>
      <div class="rulelabel"><span>Appearance</span><i></i></div>
      <div class="scale c3">${['auto', 'graphite', 'sage'].map(a => `<button class="cell ${db.appearance === a ? 'on' : ''}" data-a="appearance" data-v="${a}">${a.toUpperCase()}</button>`).join('')}</div>
      <div class="rulelabel"><span>Equipment targets</span><i></i></div>
      ${['MyPals on charge', 'Perfume keys', 'Lift Passes in dispensary'].map(k => `<div class="setrow"><span>${k}</span><span class="stepper"><button data-a="tgt" data-k="${k}" data-v="-1">−</button><b class="mono">${target(k)}</b><button data-a="tgt" data-k="${k}" data-v="1">+</button></span></div>`).join('')}
      <div class="rulelabel"><span>Backup</span><i></i></div>
      <p class="muted small">Everything is saved on this iPhone. Export a backup file to keep a copy in Files, or restore one.</p>
      <div class="row gap"><button class="outline" data-a="export">EXPORT BACKUP</button><label class="outline">RESTORE<input type="file" accept="application/json" id="restore" hidden></label></div>
      <div class="rulelabel"><span>Report</span><i></i><span class="mono xs muted">FORMAT V4.2.5</span></div>`);
  }
  if (L.className !== 'on') L.className = 'on';
  patchMarkup(L, html, JSON.stringify([s.id, ui.sheet, ui.who]));
}
const sheet = inner => `<div class="scrim" data-a="close"></div><div class="sheet"><span class="grab"></span>${inner}</div>`;

// ---------- Actions ----------
const A = {
  noop() {},
  sheet(v) { ui.sheet = v; render(); },
  close() {
    const minutes = ui.sheet === 'extras' && document.getElementById('securityMinutes');
    if (minutes) saveSecurityMinutes(minutes);
    ui.sheet = null; ui.who = null; ui.editingCrew = null; ui.renaming = null; render();
  },
  toggleSec(v) { ui.open = ui.open === v ? null : v; ui.row = null; render(); if (ui.open) scrollToSec(v); },
  openSec(v) { ui.open = v; ui.row = null; ui.sheet = null; render(); scrollToSec(v); },
  jump(v) { A.openSec(v); },
  noteRow(v) { ui.row = ui.row === v ? null : v; render(); },
  assign(_, el) {
    const { g, k, n } = el.dataset, a = assigned(g, k);
    if (taskNA(S(), g, k)) setTaskNA(g, S().taskNA[g].filter(task => task !== k));
    S()[g][k] = a.includes(n) ? a.filter(x => x !== n) : a.concat(n);
    commit();
  },
  toggleTaskNA(_, el) {
    const { g, k } = el.dataset, skipped = S().taskNA?.[g] || [];
    if (skipped.includes(k)) setTaskNA(g, skipped.filter(task => task !== k));
    else {
      delete S()[g][k];
      setTaskNA(g, skipped.concat(k));
    }
    commit();
  },
  bulkTaskNA(g) {
    const remaining = CATALOG[g].filter(task => taskOpen(S(), g, task));
    if (!remaining.length || !confirm(`Mark ${remaining.length} unassigned ${remaining.length === 1 ? 'duty' : 'duties'} as N/A? Existing assignments will stay in place.`)) return;
    setTaskNA(g, (S().taskNA?.[g] || []).concat(remaining));
    commit();
  },
  remaining(v) { S().remaining = S().remaining === v ? null : v; commit(); },
  bins(v) { v = +v; S().bins = S().bins === v ? null : v; commit(); },
  check(k) {
    const c = CATALOG.checks.find(x => x.k === k), s = S(), v = s.checks[k], n = typeof v === 'number' ? v : 0;
    if (c.t === 'status') { const order = [undefined, 'Done', 'Outstanding', 'N/A']; const nx = order[(order.indexOf(v ?? undefined) + 1) % order.length]; if (nx == null) delete s.checks[k]; else s.checks[k] = nx; }
    else if (c.t === 'target') s.checks[k] = v == null ? target(k) : Math.min(target(k), n + 1);
    else s.checks[k] = (v === 'N/A' ? 0 : n) + 1;
    if (k === CLICK_COLLECT && s.checks[k] !== 'Done') delete s.clickCollectStaff;
    commit();
  },
  checkMinus(k) { const s = S(), n = s.checks[k]; if (typeof n === 'number' && n > 0) s.checks[k] = n - 1; else delete s.checks[k]; commit(); },
  checkNA(k) { const s = S(); if (s.checks[k] === 'N/A') delete s.checks[k]; else s.checks[k] = 'N/A'; commit(); },
  setT(_, el) { setW(el.dataset.n, w => w.t = +el.dataset.v); commitPreset(el); },
  setF(_, el) { setW(el.dataset.n, w => w.fc = +el.dataset.v); commitPreset(el); },
  cycleShift(n) { setW(n, w => { const i = CATALOG.shifts.indexOf(w.shift); w.shift = CATALOG.shifts[(i + 1) % CATALOG.shifts.length]; }); commit(); },
  extras(n) { ui.sheet = 'extras'; ui.who = n; render(); },
  xShift(v) { setW(ui.who, w => w.shift = v); commit(); },
  xSec(v, el) { setW(ui.who, w => w.sec = +v); commitPreset(el); },
  xBins(v) { setW(ui.who, w => w.bins = +v); commit(); },
  xComp(v) { setW(ui.who, w => w.compactor = +v); commit(); },
  xDuty(v) { setW(ui.who, w => { w.duties = w.duties.includes(v) ? w.duties.filter(x => x !== v) : w.duties.concat(v); }); commit(); },
  toggleTeam(n) { const s = S(); s.team = s.team.includes(n) ? s.team.filter(x => x !== n) : s.team.concat(n); commit(); },
  toggleCrew(n) { const s = S(); s.crew = s.crew.includes(n) ? s.crew.filter(x => x !== n) : s.crew.concat(n); commit(); },
  addName(which) {
    const input = document.getElementById(which === 'crew' ? 'addCrew' : 'addTeam');
    const name = input.value.trim();
    if (!name) return toast('ENTER A NAME');
    const roster = crewNames(which);
    if (roster.some(existing => nameKey(existing) === nameKey(name))) return toast('NAME ALREADY IN THIS CREW');
    db[crewRosterKey(which)] = roster.concat(name);
    S()[which] = S()[which].concat(name);
    input.value = '';
    commit();
  },
  editCrew(which) {
    ui.editingCrew = ui.editingCrew === which ? null : which;
    ui.renaming = null;
    renderLayer();
  },
  renameCrew(name) {
    ui.renaming = name;
    renderLayer();
    const input = document.getElementById('renameCrewName');
    input.focus();
    input.select();
  },
  cancelCrewRename() { ui.renaming = null; renderLayer(); },
  saveCrewName() {
    const which = ui.editingCrew, oldName = ui.renaming;
    const name = document.getElementById('renameCrewName').value.trim();
    if (!name) return toast('ENTER A NAME');
    if (crewNames(which).some(existing => existing !== oldName && nameKey(existing) === nameKey(name))) return toast('NAME ALREADY IN THIS CREW');
    if (name !== oldName) updateCrewName(which, oldName, name);
    ui.renaming = null;
    commit();
  },
  deleteCrew(name) {
    const which = ui.editingCrew;
    if (!confirm(`Delete "${name}" from the ${which === 'crew' ? 'Night crew' : 'Evening team'}? Their current allocations in this crew will be cleared. Saved reports will stay as they are.`)) return;
    updateCrewName(which, name, null);
    if (ui.renaming === name) ui.renaming = null;
    if (!crewNames(which).length) ui.editingCrew = null;
    commit();
  },
  copy() {
    const text = report();
    const done = () => toast('REPORT COPIED');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => {}); else fallbackCopy(text) && done();
    if (navigator.share) navigator.share({ text }).catch(() => {});
    haptic();
  },
  appearance(v) { db.appearance = v; commit(); },
  newShift() {
    const keep = confirm("Start a new shift?\n\nTonight is saved to History first.\n\nOK = keep tonight's team\nCancel = cancel");
    if (!keep) return;
    const old = S(); db.history.unshift(old);
    const next = blankShift(old.crew.slice()); next.team = old.team.slice();
    old.team.forEach(n => storeWorker(n, { shift: W(n).shift }, next));
    db.current = next; delete db.currentFromHistory; ui.sheet = null; ui.open = null; commit(); toast('NEW SHIFT STARTED');
  },
  openHist(i) { i = +i; const h = db.history.splice(i, 1)[0]; db.history.unshift(S()); db.current = h; db.currentFromHistory = true; ui.sheet = null; commit(); },
  dupHist(i) { const h = db.history[+i]; db.history.unshift(S()); const n = blankShift(h.crew.slice()); n.team = h.team.slice(); n.night = JSON.parse(JSON.stringify(h.night)); n.aisles = JSON.parse(JSON.stringify(h.aisles)); n.off = h.off; db.current = n; delete db.currentFromHistory; ui.sheet = null; commit(); },
  delHist(i) { if (confirm('Delete this saved shift? This cannot be undone.')) { db.history.splice(+i, 1); commit(); } },
  tgt(_, el) { db.targets[el.dataset.k] = Math.max(0, target(el.dataset.k) + +el.dataset.v); commit(); },
  export() {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const file = new File([blob], 'night-backup-' + melbourneDate(Date.now()).report.replaceAll('/', '-') + '.json', { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file] }).catch(() => {});
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
  }
};
function commit() { save(); haptic(); render(); }
function commitPreset(button) {
  const custom = button?.parentElement?.querySelector('input.custom');
  if (custom) custom.value = '';
  commit();
}
function saveSecurityMinutes(input) {
  const raw = input.value.trim(), name = input.dataset.n;
  const minutes = /^\d+$/.test(raw) ? Number(raw) : NaN;
  if (Number.isSafeInteger(minutes) && minutes !== W(name).sec) {
    setW(name, w => w.sec = minutes);
    save();
    haptic();
  } else if (raw && !Number.isSafeInteger(minutes)) {
    toast('ENTER WHOLE MINUTES');
  }
  const current = W(name).sec;
  const custom = !SECURITY_PRESETS.includes(current);
  input.value = custom ? String(current) : '';
  input.classList.toggle('on', custom);
  // Update the row in place so a tap on a preset or Done can finish.
  input.parentElement?.querySelectorAll('[data-a="xSec"]').forEach(button => {
    const value = Number(button.dataset.v);
    button.classList.toggle('on', value > 0 && value === current);
    button.classList.toggle('zero', value === 0 && current === 0);
  });
}
function saveCustomQuantity(input) {
  const raw = input.value.trim();
  const isTrolley = input.dataset.in === 'customT';
  if (!decimalInput.test(raw)) {
    input.value = input.defaultValue;
    if (raw) toast(isTrolley ? 'ENTER A TROLLEY COUNT' : 'ENTER FC HOURS');
    return;
  }
  const text = decimalText(raw);
  const number = Number(text);
  // Keep the existing numeric storage when it can carry every typed digit.
  const value = decimalText(number) === text ? number : text;
  setW(input.dataset.n, w => w[isTrolley ? 't' : 'fc'] = value);
  commit();
  if (input.value !== input.defaultValue) input.value = input.defaultValue;
}
function fallbackCopy(t) { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; }
function scrollToSec(id) { requestAnimationFrame(() => { const el = document.getElementById('sec-' + id); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 54, behavior: 'smooth' }); }); }

// ---------- Events ----------
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const fn = A[el.dataset.a]; if (fn) { e.preventDefault(); fn(el.dataset.v, el); }
});
// Text inputs update data without re-rendering (keeps the keyboard up); summaries refresh on blur.
document.addEventListener('input', e => {
  const el = e.target, k = el.dataset.in; if (!k) return;
  const s = S();
  if (k === 'delivery' || k === 'remainingNote' || k === 'off') s[k] = el.value;
  else if (k === 'note') { if (el.value) s.notes[el.dataset.key] = el.value; else delete s.notes[el.dataset.key]; }
  else if (k === 'workerNote') setW(ui.who, w => w.notes = el.value);
  else return;
  save();
});
document.addEventListener('change', e => {
  const el = e.target, k = el.dataset.in;
  if (el.id === 'restore' && el.files[0]) {
    el.files[0].text().then(t => { try { const d = JSON.parse(t); if (!d.current) throw 0; if (confirm('Replace everything on this iPhone with this backup?')) { db = d; commit(); toast('BACKUP RESTORED'); } } catch (x) { toast('NOT A NIGHT BACKUP'); } });
    return;
  }
  if (!k) return;
  if (k === 'clickCollectStaff') {
    const shift = S();
    if (shift.checks[CLICK_COLLECT] !== 'Done') return;
    if (el.value && shiftCrew(shift).includes(el.value)) shift.clickCollectStaff = el.value;
    else if (!el.value) delete shift.clickCollectStaff;
    else return;
    commit();
    return;
  }
  if (k === 'customT' || k === 'customF') {
    saveCustomQuantity(el);
    return;
  }
  if (k === 'customSecurity') { saveSecurityMinutes(el); return; }
  if (k === 'customShift') { const v = el.value.trim(); if (v) setW(ui.who, w => w.shift = v); commit(); return; }
  render();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.isComposing || e.keyCode === 229) return;
  if (e.target.id === 'addTeam') A.addName('team');
  else if (e.target.id === 'addCrew') A.addName('crew');
  else if (e.target.id === 'renameCrewName') A.saveCrewName();
  else if (e.target.id === 'securityMinutes') {
    e.preventDefault();
    saveSecurityMinutes(e.target);
    e.target.blur();
  } else if (e.target.dataset?.in === 'customT' || e.target.dataset?.in === 'customF') {
    e.preventDefault();
    saveCustomQuantity(e.target);
    e.target.blur();
  } else if (e.target.tagName === 'INPUT') e.target.blur();
});
// Hide the bottom bar while typing so only the keyboard shows.
document.addEventListener('focusin', e => { if (e.target.matches('input,textarea')) document.body.classList.add('typing'); });
document.addEventListener('focusout', () => setTimeout(() => { if (!document.activeElement || !document.activeElement.matches('input,textarea')) document.body.classList.remove('typing'); }, 50));

// ---------- Theme ----------
const mq = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const dark = db.appearance === 'graphite' || (db.appearance !== 'sage' && mq.matches);
  const theme = dark ? 'graphite' : 'sage';
  if (document.documentElement.dataset.theme === theme) return;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name=theme-color]').setAttribute('content', dark ? '#1E1E1E' : '#C9DCCB');
}
mq.addEventListener && mq.addEventListener('change', applyTheme);

function resumeShift() {
  syncShiftDate();
  render();
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) localStorage.setItem(KEY, JSON.stringify(db));
  else resumeShift();
});
window.addEventListener?.('pageshow', event => { if (event.persisted) resumeShift(); });
syncShiftDate();
render();
