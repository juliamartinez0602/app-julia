// ===== App de Júlia =====
// Todo se guarda en este móvil: datos en localStorage y fotos en IndexedDB.

const STORE_KEY = 'appjulia.v1';
const A = '#7B1E2E';

// ---------- Iconos ----------
const ICONS = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  dumb: '<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',
  plate: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  back: '<path d="M15 6l-6 6 6 6"/>',
  fwd: '<path d="M9 6l6 6-6 6"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  up: '<path d="M7 14l5-5 5 5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  img: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 8"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  walk: '<circle cx="13" cy="4" r="2"/><path d="M10 21l2-6 3 3v3M9 12l2-4 4 2 2 3M11 8l-3 3"/>',
  star: '<path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16l-5.4 3.2 1.3-6L3.4 9.2l6-.6z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  core: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/>',
  note: '<path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  cup: '<path d="M4 9h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'
};
function ic(n, c = 'currentColor', s = 20, w = 2) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- Fechas ----------
const pad = n => String(n).padStart(2, '0');
const ds = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => ds(new Date());
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ds(d); };
const weekStart = s => { const d = parse(s); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return ds(d); };
const weekDays = s => { const st = weekStart(s); return [0, 1, 2, 3, 4, 5, 6].map(i => addDays(st, i)); };
const DAYS_SHORT = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const DAYS_MED = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const DAYS_LONG = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const longDate = s => { const d = parse(s); return `${DAYS_LONG[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}`; };
const shortRange = st => { const a = parse(st), b = parse(addDays(st, 6)); return `${a.getDate()} ${MONTHS[a.getMonth()].slice(0, 3)} – ${b.getDate()} ${MONTHS[b.getMonth()].slice(0, 3)}`; };
const fmtKg = v => (v == null || v === '') ? '—' : String(Math.round(v * 100) / 100).replace('.', ',');

// ---------- Estado ----------
function blank() { return { sessions: [], walks: {}, meals: [], ex: {}, acts: [], draft: null }; }
const ACT_TYPES = ['Pilates', 'Yoga', 'Bici', 'Correr', 'Nadar', 'Paseo largo', 'Entreno en casa', 'Baile', 'Otro'];
let S = blank();
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); } catch (e) { S = blank(); }
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { toast('No se ha podido guardar: memoria llena'); } }
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const UI = { mealStyle: 'A', play: null, hist: {}, tab: 'hoy', view: 'hoy', wid: null, wdate: null, actDraft: null, blocks: {}, reorder: false, pickShort: false, pickFor: null, customName: '', open: null, howto: {}, coreOpen: false, mealId: null, mealDate: today(), progMode: 'semana', weekOff: 0, monthOff: 0, mealDraft: null };

function exState(id) {
  const e = exDef(id);
  return Object.assign({ kg: e.kg ?? null, streak: 0, record: null, lastReps: null, lastDate: null }, S.ex[id] || {});
}
const workout = id => WORKOUTS.find(w => w.id === id) || (id === 'core' ? CORE : null);
const setsFor = (w, exId) => (w.sets && w.sets[exId]) || exDef(exId).sets;
const sessionsOn = d => S.sessions.filter(s => s.date === d);
const sessionsWeek = st => { const end = addDays(st, 6); return S.sessions.filter(s => s.date >= st && s.date <= end); };
const mainOnly = arr => arr.filter(s => s.workoutId !== 'core');
const actsOn = d => (S.acts || []).filter(a => a.date === d);
const mealsOn = d => S.meals.filter(m => m.date === d).sort((a, b) => MEAL_TYPES.indexOf(a.type) - MEAL_TYPES.indexOf(b.type));

// ---------- Fotos (IndexedDB) ----------
let dbp = null;
function db() {
  if (!dbp) dbp = new Promise((res, rej) => {
    const r = indexedDB.open('appjulia', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('photos');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  return dbp;
}
async function photoPut(id, blob) { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('photos', 'readwrite'); t.objectStore('photos').put(blob, id); t.oncomplete = res; t.onerror = () => rej(t.error); }); }
async function photoGet(id) { const d = await db(); return new Promise(res => { const r = d.transaction('photos').objectStore('photos').get(id); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); }); }
async function photoDel(id) { const d = await db(); return new Promise(res => { const t = d.transaction('photos', 'readwrite'); t.objectStore('photos').delete(id); t.oncomplete = res; t.onerror = res; }); }
const urlCache = {};
async function photoURL(id) { if (urlCache[id]) return urlCache[id]; const b = await photoGet(id); if (!b) return null; urlCache[id] = URL.createObjectURL(b); return urlCache[id]; }
function hydratePhotos() {
  document.querySelectorAll('img[data-photo]').forEach(async img => { const u = await photoURL(img.dataset.photo); if (u) img.src = u; else img.removeAttribute('data-photo'); });
}
function compress(file, max = 1100, q = 0.72) {
  return new Promise((res, rej) => {
    const img = new Image(); const u = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      c.toBlob(b => b ? res(b) : rej(new Error('foto')), 'image/jpeg', q);
    };
    img.onerror = () => { URL.revokeObjectURL(u); rej(new Error('foto')); };
    img.src = u;
  });
}

// ---------- Monigotes animados ----------
let rafOn = false;
function animLoop(ts) {
  const svgs = document.querySelectorAll('svg[data-fig].playing');
  svgs.forEach(svg => {
    const k = svg.dataset.fig, a = FIGS[k], b = (typeof FIG_END !== 'undefined') && FIG_END[k]; if (!b) return;
    const ph = (ts % 2600) / 2600, t = (1 - Math.cos(ph * 2 * Math.PI)) / 2;
    svg.querySelectorAll('polyline[data-i]').forEach(pl => { const i = +pl.dataset.i; pl.setAttribute('points', a.b[i].map((v, j) => (v + (b.b[i][j] - v) * t).toFixed(1)).join(',')); });
    const h = svg.querySelector('.fh'); h.setAttribute('cx', a.h[0] + (b.h[0] - a.h[0]) * t); h.setAttribute('cy', a.h[1] + (b.h[1] - a.h[1]) * t);
  });
  if (svgs.length) requestAnimationFrame(animLoop); else rafOn = false;
}
function applyAnim() {
  document.querySelectorAll('.anim svg[data-fig]').forEach(svg => svg.classList.toggle('playing', svg.dataset.fig === UI.play));
  if (UI.play && !rafOn) { rafOn = true; requestAnimationFrame(animLoop); }
}
const animBox = (fig, cls = 'fig-big') => (typeof FIG_END !== 'undefined' && FIG_END[fig]) ? `<div class="${cls} anim" data-act="anim" data-v="${fig}" role="button" aria-label="Ver el movimiento">${figSVG(fig)}<span class="anim-hint">${ic('fwd', '#fff', 11, 3)}${UI.play === fig ? 'Pausar' : 'Ver movimiento'}</span></div>` : `<div class="${cls}">${figSVG(fig)}</div>`;

// ---------- Visor de fotos ----------
async function viewPhoto(id) {
  const u = await photoURL(id); if (!u) return;
  const o = document.createElement('div'); o.className = 'viewer';
  o.innerHTML = `<img src="${u}" alt="Foto"><button aria-label="Cerrar">×</button>`;
  o.addEventListener('click', () => o.remove()); document.body.appendChild(o);
}

// ---------- Historial y gráfica por ejercicio ----------
function exHistory(id) {
  return S.sessions.filter(s => s.logs && s.logs[id]).sort((a, b) => a.date < b.date ? -1 : 1).map(s => {
    const l = s.logs[id]; const dn = (l.sets || []).filter(x => x.done);
    return { date: s.date, kg: topKg(l), reps: dn.length ? Math.min(...dn.map(x => Number(x.reps) || 0)) : null, sets: dn.length, effort: l.effort, tags: l.tags || [] };
  });
}
function chartSVG(h) {
  const W = 320, H = 140, L = 34, R = 12, T = 14, B = 24;
  const ys = h.map(p => p.kg); let lo = Math.min(...ys), hi = Math.max(...ys); if (hi === lo) { lo -= 2.5; hi += 2.5; } const pad = (hi - lo) * 0.15; lo = Math.max(0, lo - pad); hi += pad;
  const x = i => h.length === 1 ? (L + W - R) / 2 : L + i * (W - L - R) / (h.length - 1);
  const y = v => T + (hi - v) * (H - T - B) / (hi - lo);
  const pts = h.map((p, i) => `${x(i).toFixed(1)},${y(p.kg).toFixed(1)}`).join(' ');
  const lab = d => `${parse(d).getDate()}/${parse(d).getMonth() + 1}`;
  const area = h.length > 1 ? `<polygon points="${x(0)},${H - B} ${pts} ${x(h.length - 1)},${H - B}" fill="${A}" opacity="0.08"/>` : '';
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Evolución del peso">
    <line x1="${L}" y1="${y(hi)}" x2="${W - R}" y2="${y(hi)}" stroke="#E6E6E1"/><line x1="${L}" y1="${y(lo)}" x2="${W - R}" y2="${y(lo)}" stroke="#E6E6E1"/>
    <text x="${L - 6}" y="${y(hi) + 4}" text-anchor="end" font-size="10" fill="#66665F">${fmtKg(Math.round(hi * 2) / 2)}</text><text x="${L - 6}" y="${y(lo) + 4}" text-anchor="end" font-size="10" fill="#66665F">${fmtKg(Math.round(lo * 2) / 2)}</text>
    ${area}<polyline points="${pts}" fill="none" stroke="${A}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${h.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.kg)}" r="${i === h.length - 1 ? 4.5 : 3}" fill="${i === h.length - 1 ? A : '#fff'}" stroke="${A}" stroke-width="2"/>`).join('')}
    <text x="${x(0)}" y="${H - 6}" text-anchor="${h.length === 1 ? 'middle' : 'start'}" font-size="10" fill="#66665F">${lab(h[0].date)}</text>${h.length > 1 ? `<text x="${x(h.length - 1)}" y="${H - 6}" text-anchor="end" font-size="10" fill="#66665F">${lab(h[h.length - 1].date)}</text>` : ''}
  </svg>`;
}
function historyBlock(id) {
  const h = exHistory(id); if (!h.length) return '<span class="small">Aún no hay entrenos guardados de este ejercicio. Cuando guardes alguno verás aquí tu evolución.</span>';
  const effTxt = { menos: 'costó menos', igual: 'igual', mas: 'costó más' };
  const first = h[0].kg, last = h[h.length - 1].kg, diff = Math.round((last - first) * 100) / 100;
  return `<div class="card" style="background:#fff;padding:12px">
    <div class="between"><span style="font-weight:600;font-size:13px">Tu evolución</span><span class="small">${h.length} ${h.length === 1 ? 'vez' : 'veces'}${diff > 0 ? ` · <b style="color:${A};font-weight:600">+${fmtKg(diff)} kg</b>` : ''}</span></div>
    ${chartSVG(h.slice(-12))}
    <div class="col" style="gap:0">${h.slice(-5).reverse().map(p => `<div class="between" style="height:30px;border-top:1px solid #F0F0EC"><span style="font-size:12px">${DAYS_MED[(parse(p.date).getDay() + 6) % 7]} ${parse(p.date).getDate()}/${parse(p.date).getMonth() + 1}</span><span style="font-size:12px;font-weight:600">${fmtKg(p.kg)} kg${p.reps ? ` × ${p.reps}` : ''}${p.sets ? ` · ${p.sets} series` : ''}</span><span class="small">${p.effort ? effTxt[p.effort] : ''}</span></div>`).join('')}</div></div>`;
}

// ---------- Piezas visuales ----------
function donut(comps, size = 56, bg = 'var(--card)') {
  const tot = Object.values(comps || {}).reduce((a, b) => a + b, 0);
  let acc = 0; const segs = [];
  if (tot > 0) COMPS.forEach(c => { const v = (comps[c.id] || 0) / tot * 100; if (v > 0) { segs.push(`${c.color} ${acc}% ${acc + v}%`); acc += v; } });
  if (!segs.length) segs.push('#DADAD4 0% 100%');
  const h = Math.round(size * 0.56);
  return `<div class="donut" style="width:${size}px;height:${size}px;background:conic-gradient(${segs.join(',')})"><span style="width:${h}px;height:${h}px;background:${bg}"></span></div>`;
}
function nav() {
  const t = [['hoy', 'home', 'Hoy'], ['entreno', 'dumb', 'Entreno'], ['comidas', 'plate', 'Comidas'], ['progreso', 'chart', 'Progreso']];
  return `<nav class="nav">${t.map(([id, i, l]) => `<button data-act="tab" data-v="${id}" aria-label="${l}" class="${UI.tab === id ? 'on' : ''}">${ic(i, 'currentColor', 22)}</button>`).join('')}</nav>`;
}
function weekStrip(dateStr) {
  const t = today();
  return `<div class="strip">${weekDays(dateStr).map((d, i) => {
    const trained = sessionsOn(d).length > 0;
    const isT = d === t;
    return `<div class="day ${isT ? 'today' : ''}"><span class="d">${DAYS_SHORT[i]}</span><span class="n">${parse(d).getDate()}</span><span class="dot" style="background:${trained ? (isT ? '#fff' : A) : 'transparent'}"></span></div>`;
  }).join('')}</div>`;
}
function suggestion() {
  const wk = sessionsWeek(weekStart(today()));
  const done = new Set(wk.map(s => s.workoutId));
  if (done.has('esphom')) { done.add('espalda'); done.add('hombro'); }
  if (done.has('pierna')) { done.add('gluteo'); done.add('cuadriceps'); }
  const pending = MAIN_ROTATION.filter(id => !done.has(id));
  if (!pending.length) return null;
  // el que hace más tiempo que no haces
  const last = id => { const s = S.sessions.filter(x => x.workoutId === id).map(x => x.date).sort().pop(); return s || '0000'; };
  return pending.sort((a, b) => last(a) < last(b) ? -1 : 1)[0];
}

// ---------- Vistas ----------
function vHoy() {
  const t = today();
  const wk = sessionsWeek(weekStart(t));
  const doneW = new Set(wk.map(s => s.workoutId));
  const todayS = sessionsOn(t);
  const sug = suggestion();
  const walk = S.walks[t] || {};
  const meals = mealsOn(t);

  const tiles = WORKOUTS.map(w => {
    const done = doneW.has(w.id);
    const meta = w.combo ? 'Si te saltas un día' : w.optional ? 'Opcional' : `${w.min} min`;
    return `<button class="cover tile ${done ? 'done' : ''}" data-act="openw" data-v="${w.id}" style="background-image:url('${w.cover}')">
      ${done ? `<span class="check">${ic('check', A, 14, 3)}</span>` : (w.id === sug ? `<span style="position:absolute;top:10px;right:10px" class="tag">SUGERIDO</span>` : '')}
      <span class="meta">${meta}</span><span class="name">${w.name}</span></button>`;
  }).join('');

  const todayCard = todayS.length ? todayS.map(s => {
    const w = workout(s.workoutId);
    const n = Object.values(s.logs || {}).filter(l => l.done).length;
    return `<button class="cover" data-act="openw" data-v="${w.id}" style="background-image:url('${w.cover}');border:0;width:100%;text-align:left;padding:16px;display:flex;flex-direction:column;gap:6px">
      <span class="tag" style="align-self:flex-start">HECHO HOY ${ic('check', '#fff', 11, 3)}</span>
      <span style="font-size:20px;font-weight:600">${w.name}</span>
      <span class="small" style="color:rgba(255,255,255,0.8)">${n} ejercicio${n === 1 ? '' : 's'}${s.core ? ' + core' : ''}${s.short ? ' · versión corta' : ''} · toca para ver o editar</span></button>`;
  }).join('') : '';

  const walkLevels = [['no', 'No'], ['poco', 'Un poco'], ['bastante', 'Bastante']];
  const slots = ['Desayuno', 'Comida', 'Merienda', 'Cena'].map(type => {
    const m = meals.find(x => x.type === type);
    if (m) return `<button class="slot" data-act="editmeal" data-v="${m.id}"><span class="ph filled">${m.photoId ? `<img data-photo="${m.photoId}" alt="">` : donut(m.comps, 46, '#F3F3F1')}</span>${type}</button>`;
    return `<button class="slot" data-act="newmeal" data-v="${type}" data-d="${t}"><span class="ph">${ic('plus', '#8A8A84', 18)}</span>${type}</button>`;
  }).join('');

  return `<div class="screen">
    <div class="between"><div class="col" style="gap:1px"><span class="small">${longDate(t)}</span><h1>Hola, Júlia</h1></div>
      <button class="iconbtn" data-act="go" data-v="ajustes" aria-label="Ajustes">${ic('gear', '#161616', 18)}</button></div>
    ${weekStrip(t)}
    ${backupNag()}
    ${S.draft && S.draft.started && !S.draft.editing ? `<button class="cover" data-act="continue" style="background-image:url('${workout(S.draft.workoutId).cover}');border:0;width:100%;text-align:left;padding:16px;display:flex;align-items:center;gap:12px"><div class="grow col" style="gap:4px"><span class="tag" style="align-self:flex-start">EN CURSO</span><span style="font-size:19px;font-weight:600">${workout(S.draft.workoutId).name}</span><span class="small" style="color:rgba(255,255,255,0.8)">${S.draft.items.filter(id => S.draft.logs[id]?.done).length} de ${S.draft.items.length} ejercicios · toca para seguir</span></div><span class="iconbtn" style="background:#fff;border:0">${ic('fwd', '#161616', 18)}</span></button>` : ''}
    ${todayCard}
    <div class="between"><h2>${todayS.length ? '¿Algo más hoy?' : '¿Qué entrenas hoy?'}</h2><span class="small">${mainOnly(wk).length} de ${WEEK_GOAL} esta semana</span></div>
    ${todayS.length ? `<div class="minis">${[...WORKOUTS, CORE].map(w => `<button class="mini" data-act="openw" data-v="${w.id}"><span class="mini-img" style="background-image:url('${w.cover}')">${doneW.has(w.id) ? `<span class="mini-check">${ic('check', '#fff', 11, 3)}</span>` : ''}</span><span class="mini-name">${w.id === 'core' ? 'Core' : w.name}</span></button>`).join('')}</div>` : `<div class="tiles">${tiles}<button class="cover tile" data-act="openw" data-v="core" style="background-image:url('${CORE.cover}')"><span class="meta">15 min</span><span class="name">Core y rodillas</span></button></div>`}
    ${mealsToday(t, meals)}
    <div class="card"><div class="between"><span class="row" style="gap:6px;font-weight:600">${ic('walk', '#161616', 17)}¿Has caminado hoy?</span>
      <span class="row" style="gap:4px"><input class="field" style="width:64px;height:34px;text-align:center;padding:0 6px;background:#fff" inputmode="numeric" placeholder="min" data-act="walkmin" value="${walk.min ?? ''}"><span class="small">min</span></span></div>
      <div class="seg" style="margin-top:10px">${walkLevels.map(([v, l]) => `<button data-act="walk" data-v="${v}" class="${walk.level === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
    <div class="card"><div class="between"><h2>¿Otra actividad?</h2><button class="pill" data-act="newact">${ic('plus', '#161616', 14)}Añadir</button></div>
      ${actsOn(t).length ? `<div class="pills" style="margin-top:10px">${actsOn(t).map(a => `<button class="pill on" data-act="editact" data-v="${a.id}">${esc(a.type)}${a.min ? ` · ${a.min} min` : ''}</button>`).join('')}</div>` : `<span class="small" style="display:block;margin-top:6px">Pilates, bici, entreno en casa… lo que hagas fuera del gimnasio.</span>`}</div>
    ${daySummary(t)}
  </div>${nav()}`;
}

const MEAL_ICON = { Desayuno: 'sun', Comida: 'plate', Merienda: 'cup', Cena: 'moon' };
function mealsToday(t, meals) {
  const types = ['Desayuno', 'Comida', 'Merienda', 'Cena'];
  const extra = meals.filter(m => !types.includes(m.type));
  const head = `<div class="between"><h2>Comidas de hoy</h2><a href="#" data-act="tab" data-v="comidas" class="small" style="color:${A}">Ver diario</a></div>`;
  if (UI.mealStyle === 'B') {
    const rows = types.map(type => {
      const m = meals.find(x => x.type === type);
      const icon = `<span class="mrow-ic">${ic(MEAL_ICON[type], m ? '#fff' : A, 17)}</span>`;
      if (m) return `<button class="mrow done" data-act="editmeal" data-v="${m.id}">${icon}<span class="grow col" style="gap:1px;text-align:left"><span class="small">${type}</span><span class="mrow-t">${esc(m.desc) || 'Apuntado'}</span></span>${m.photoId ? `<img class="mrow-ph" data-photo="${m.photoId}" alt="">` : donut(m.comps, 40, '#fff')}</button>`;
      return `<button class="mrow" data-act="newmeal" data-v="${type}" data-d="${t}">${icon}<span class="grow col" style="gap:1px;text-align:left"><span class="small">${type}</span><span class="mrow-t muted" style="font-weight:400">Añadir</span></span><span class="mrow-add">${ic('plus', A, 16, 2.5)}</span></button>`;
    }).join('');
    return `<div class="card col" style="gap:10px">${head}<div class="col" style="gap:6px">${rows}</div></div>`;
  }
  // Opción A: tarjetas verticales con foto
  const cards = types.map(type => {
    const m = meals.find(x => x.type === type);
    if (m) return `<button class="mcard" data-act="editmeal" data-v="${m.id}">${m.photoId ? `<img data-photo="${m.photoId}" alt="">` : `<span class="mcard-donut">${donut(m.comps, 54, '#F3F3F1')}</span>`}<span class="mcard-txt"><span class="mcard-type">${type}</span><span class="mcard-desc">${esc(m.desc) || ''}</span></span></button>`;
    return `<button class="mcard empty" data-act="newmeal" data-v="${type}" data-d="${t}"><span class="mcard-plus">${ic('plus', A, 18, 2.5)}</span><span class="mcard-type" style="color:var(--text)">${type}</span></button>`;
  }).join('') + extra.map(m => `<button class="mcard" data-act="editmeal" data-v="${m.id}">${m.photoId ? `<img data-photo="${m.photoId}" alt="">` : `<span class="mcard-donut">${donut(m.comps, 54, '#F3F3F1')}</span>`}<span class="mcard-txt"><span class="mcard-type">${m.type}</span><span class="mcard-desc">${esc(m.desc) || ''}</span></span></button>`).join('');
  return `<div class="col" style="gap:10px">${head}<div class="mcards">${cards}</div></div>`;
}
function backupNag() {
  const t = today(); const ref = S.lastBackup || S.since || t;
  const days = Math.round((parse(t) - parse(ref)) / 86400000);
  if (days < 30 || (S.backupSnooze && t < S.backupSnooze) || (S.sessions.length + S.meals.length) < 3) return '';
  return `<div class="card dark col" style="gap:10px"><span style="font-weight:600">${S.lastBackup ? `Hace ${days} días que no haces copia` : 'Aún no has hecho ninguna copia de seguridad'}</span><span style="font-size:12.5px;line-height:1.45;color:rgba(255,255,255,0.8)">Tus datos solo están en este móvil. Haz una copia y guárdala en iCloud por si cambias de móvil o se borra algo.</span><div class="row" style="gap:8px"><button class="btn small" data-act="export" style="flex:1">Hacer copia ahora</button><button class="btn small ghost" data-act="snooze" style="flex:0 0 96px">Luego</button></div></div>`;
}
function daySummary(d) {
  const ss = sessionsOn(d), w = S.walks[d], ms = mealsOn(d);
  const parts = [];
  if (ss.length) parts.push(`has entrenado ${ss.map(s => workout(s.workoutId).name.toLowerCase()).join(' y ')}`);
  const ac = actsOn(d); if (ac.length) parts.push(`has hecho ${ac.map(a => a.type.toLowerCase()).join(' y ')}`);
  if (w && w.level && w.level !== 'no') parts.push(`has caminado ${w.min ? w.min + ' min' : (w.level === 'poco' ? 'un poco' : 'bastante')}`);
  if (ms.length) parts.push(`has apuntado ${ms.length} comida${ms.length > 1 ? 's' : ''}`);
  if (!parts.length) return '';
  const txt = parts.length > 1 ? parts.slice(0, -1).join(', ') + ' y ' + parts.slice(-1) : parts[0];
  return `<div class="card soft row" style="align-items:flex-start">${ic('spark', A, 18)}<div class="col" style="gap:2px"><span style="font-weight:600;color:${A}">Tu día</span><span style="font-size:12.5px">Hoy ${txt}.</span></div></div>`;
}

function vEntreno() {
  const wk = sessionsWeek(weekStart(today()));
  const doneW = new Set(wk.map(s => s.workoutId));
  const cards = [...WORKOUTS, CORE].map(w => {
    const n = w.items.length;
    return `<button class="cover wcard" data-act="openw" data-v="${w.id}" style="background-image:url('${w.cover}')">
      ${doneW.has(w.id) ? `<span class="tag" style="position:absolute;top:14px;right:14px">ESTA SEMANA ${ic('check', '#fff', 11, 3)}</span>` : ''}
      <span class="name">${w.name}</span>
      <span class="row" style="gap:6px"><span class="chip-dark">${ic('clock', '#fff', 12)}${w.min} min</span><span class="chip-dark">${ic('dumb', '#fff', 12)}${n} ejercicios</span>${w.optional ? '<span class="chip-dark">Opcional</span>' : ''}${w.combo ? '<span class="chip-dark">Si te saltas un día</span>' : ''}</span></button>`;
  }).join('');
  return `<div class="screen"><div class="col" style="gap:1px"><span class="small">Tus entrenos</span><h1>Entreno</h1></div>
    <span class="small">Elige el que te apetezca: no hay días fijos. La semana cuenta como cumplida con ${WEEK_GOAL} entrenos.</span>
    ${cards}</div>${nav()}`;
}

// --- Entreno abierto ---
const TAGS = ['Drop set', 'Banco más bajo', 'Banco más alto', 'Superserie', 'Con ayuda', 'Más lento', 'No me ha salido bien', 'Molestia en la rodilla'];
function exDef(id) {
  if (EXERCISES[id]) return EXERCISES[id];
  const c = (S.custom || {})[id];
  return { name: c ? c.name : 'Ejercicio', sets: 3, reps: 10, repsLabel: '10', kg: null, step: 0.5, unit: 'kg', tip: 'Ejercicio que has añadido tú.', steps: [], errors: [], easy: '', fig: null, custom: true };
}
const mkSets = (n, kg, reps) => Array.from({ length: n }, () => ({ kg, reps, done: false }));
function normLog(l, id, n) {
  if (!l.sets) { const e = exDef(id); l.sets = mkSets(n || e.sets, l.kg ?? null, l.reps ?? e.reps); if (l.done) l.sets.forEach(x => x.done = true); }
  l.tags = l.tags || []; l.note = l.note || ''; return l;
}
const doneSets = l => (l.sets || []).filter(x => x.done).length;
function topKg(l) { if (!l) return 0; const ss = l.sets || []; const pick = ss.some(x => x.done) ? ss.filter(x => x.done) : ss; const arr = pick.map(x => Number(x.kg) || 0); return arr.length ? Math.max(...arr) : (Number(l.kg) || 0); }
const repsOk = (l, e) => doneSets(l) > 0 && l.sets.filter(x => x.done).every(x => Number(x.reps) >= e.reps);
const shortList = w => ((S.shortSel || {})[w.id] || w.short).slice();
function newLog(w, id) { const e = exDef(id), st = exState(id); return normLog({ kg: e.core ? null : st.kg, reps: e.reps, effort: null, done: false }, id, setsFor(w, id)); }
function touch() { if (S.draft) S.draft.started = true; save(); }

function ensureDraft(wid, date) {
  const t = date || today(); const w = workout(wid);
  if (S.draft && S.draft.workoutId === wid && S.draft.date === t) {
    const d = S.draft; if (!d.items) d.items = d.short ? shortList(w) : w.items.slice();
    d.items.forEach(id => { d.logs[id] = d.logs[id] ? normLog(d.logs[id], id, setsFor(w, id)) : newLog(w, id); });
    return d;
  }
  const existing = S.sessions.find(s => s.workoutId === wid && s.date === t);
  if (existing) {
    S.draft = JSON.parse(JSON.stringify(existing)); S.draft.editing = existing.id;
    if (!S.draft.items) S.draft.items = Object.keys(S.draft.logs || {});
    S.draft.items.forEach(id => normLog(S.draft.logs[id], id, setsFor(w, id)));
  } else {
    const items = w.items.slice(); const logs = {};
    items.forEach(id => logs[id] = newLog(w, id));
    S.draft = { workoutId: wid, date: t, short: false, items, logs, warm: false, core: wid === 'core', knee: false, note: '', started: false };
  }
  save(); return S.draft;
}

function exCard(w, id, d, num) {
  const e = exDef(id), st = exState(id);
  const log = d.logs[id] || (d.logs[id] = newLog(w, id));
  const open = UI.open === id;
  const up = !e.core && st.streak >= 2;
  const sugKg = up ? Math.round(((st.kg || 0) + e.step) * 100) / 100 : null;
  const ds_ = doneSets(log), ns = log.sets.length;
  const kgTxt = e.core || log.sets[0]?.kg == null ? '' : ` · ${fmtKg(log.sets[0].kg)} kg`;
  const sub = `${ns} × ${e.repsLabel}${kgTxt}${log.tags.length ? ' · ' + log.tags.join(', ') : ''}`;
  let right;
  if (UI.reorder) {
    const i = d.items.indexOf(id);
    right = `<span class="row" style="gap:4px"><span class="iconbtn sm" data-act="mv" data-ex="${id}" data-v="-1" aria-label="Subir" ${i === 0 ? 'style="opacity:.3"' : ''}>${ic('up', '#161616', 16)}</span><span class="iconbtn sm" data-act="mv" data-ex="${id}" data-v="1" aria-label="Bajar" ${i === d.items.length - 1 ? 'style="opacity:.3"' : ''}>${ic('down', '#161616', 16)}</span><span class="iconbtn sm" data-act="rmex" data-ex="${id}" aria-label="Quitar de hoy">${ic('trash', '#161616', 15)}</span></span>`;
  } else {
    right = log.done ? `<span class="circle on">${ic('check', '#fff', 13, 3)}</span>` : ds_ ? `<span class="badge dark">${ds_}/${ns}</span>` : up ? '<span class="badge">Toca subir</span>' : e.isNew && !st.lastDate ? '<span class="badge">Nuevo</span>' : '<span class="circle"></span>';
  }
  let body = '';
  if (open && !UI.reorder) {
    const how = UI.howto[id];
    const setRows = log.sets.map((x, i) => `<span class="small">Serie ${i + 1}</span>
      ${e.core ? '<span></span>' : `<input class="cell" inputmode="decimal" data-act="setkg" data-ex="${id}" data-i="${i}" value="${x.kg == null ? '' : fmtKg(x.kg)}" placeholder="kg" aria-label="Peso serie ${i + 1}">`}
      <input class="cell" inputmode="numeric" data-act="setreps" data-ex="${id}" data-i="${i}" value="${x.reps ?? ''}" placeholder="${e.core && /s/.test(e.repsLabel) ? 's' : 'reps'}" aria-label="Repeticiones serie ${i + 1}">
      <button class="circle ${x.done ? 'on' : ''}" data-act="setdone" data-ex="${id}" data-i="${i}" aria-label="Serie ${i + 1} hecha">${x.done ? ic('check', '#fff', 13, 3) : ''}</button>`).join('');
    body = `<div class="ex-body">
      ${e.fig ? animBox(e.fig) : ''}
      <span style="font-size:13px;line-height:1.5">${esc(e.tip)}</span>
      ${up ? `<div class="hint">${ic('up', A, 18, 2.5)}<span>Las dos últimas veces lo completaste bien.<br><b style="font-weight:600">Prueba con ${fmtKg(sugKg)} kg</b></span><button data-act="usekg" data-ex="${id}" data-v="${sugKg}">Usar</button></div>` : ''}
      ${e.core ? '' : `<div><span class="label">Mismo peso en todas las series · ${esc(e.unit)}</span><div class="stepper"><button data-act="kgall" data-ex="${id}" data-v="-1" aria-label="Menos peso">−</button><span style="font-size:16px;font-weight:600">${log.sets[0]?.kg == null ? '—' : fmtKg(log.sets.find(x => !x.done)?.kg ?? log.sets[0].kg)} kg</span><button data-act="kgall" data-ex="${id}" data-v="1" aria-label="Más peso">+</button></div></div>`}
      <div class="sets"><span></span>${e.core ? '<span></span>' : '<span class="small" style="text-align:center">Peso (kg)</span>'}<span class="small" style="text-align:center">${e.core && /s/.test(e.repsLabel) ? 'Segundos' : 'Reps'}</span><span></span>${setRows}</div>
      <div class="row" style="gap:6px"><button class="pill" data-act="addset" data-ex="${id}">${ic('plus', '#161616', 13)}Serie</button>${ns > 1 ? `<button class="pill" data-act="rmset" data-ex="${id}">− Serie</button>` : ''}<span class="small" style="margin-left:auto">Toca ○ al terminar cada serie</span></div>
      ${st.lastDate ? `<span class="small">Última vez: ${fmtKg(st.kg)} kg × ${st.lastReps ?? '—'}${st.record ? ` · récord ${fmtKg(st.record)} kg` : ''}</span>` : ''}
      ${e.core ? '' : `<button class="btn small ghost" data-act="hist" data-ex="${id}">${ic('chart', '#161616', 16)} ${UI.hist[id] ? 'Ocultar mi progreso' : 'Ver mi progreso'}</button>${UI.hist[id] ? historyBlock(id) : ''}`}
      <div><span class="label">¿Qué tal te ha ido?</span><div class="seg">${[['menos', 'Me ha costado menos'], ['igual', 'Igual'], ['mas', 'Más']].map(([v, l]) => `<button data-act="effort" data-ex="${id}" data-v="${v}" class="${log.effort === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      <div><span class="label">Detalles</span><div class="pills">${TAGS.map(t => `<button class="pill xs ${log.tags.includes(t) ? 'on' : ''}" data-act="tag" data-ex="${id}" data-v="${t}">${t}</button>`).join('')}</div></div>
      <input class="field" data-act="exnote" data-ex="${id}" value="${esc(log.note)}" placeholder="Nota: p. ej. máquina 2, agarre estrecho…">
      <div class="row" style="gap:8px"><button class="btn small ghost" data-act="swap" data-ex="${id}">Cambiar ejercicio</button>${e.steps.length ? `<button class="btn small ghost" data-act="howto" data-ex="${id}">${how ? 'Ocultar' : 'Cómo se hace'} ${ic(how ? 'up' : 'down', '#161616', 16)}</button>` : ''}</div>
      ${how ? `<div class="howto col" style="gap:12px"><ol>${e.steps.map((s, i) => `<li><span class="num">${i + 1}</span><span>${esc(s)}</span></li>`).join('')}</ol>
        ${e.errors.length ? `<div><span class="label" style="font-weight:600;color:#161616;font-size:12px">Errores típicos</span><ul class="bullets">${e.errors.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
        ${e.easy ? `<div class="card dark" style="padding:12px 14px"><span class="small" style="color:rgba(255,255,255,0.65)">Versión más fácil</span><div style="font-size:13px">${esc(e.easy)}</div></div>` : ''}</div>` : ''}
      <button class="btn small" data-act="exdone" data-ex="${id}">${log.done ? 'Desmarcar ejercicio' : `${ic('check', '#fff', 16, 2.5)} Ejercicio hecho`}</button>
    </div>`;
  }
  const thumb = e.fig ? figSVG(e.fig) : ic('dumb', '#8A8A84', 22);
  return `<div class="ex ${open && !UI.reorder ? 'open' : ''}"><div class="ex-head" data-act="toggleex" data-ex="${id}" role="button" tabindex="0"><span class="ex-thumb">${thumb}</span><span class="grow col" style="gap:1px"><span class="ex-name">${num ? num + ' · ' : ''}${esc(e.name)}</span><span class="ex-sub">${esc(sub)}</span></span>${right}</div>${body}</div>`;
}

function blockCard(key, title, sub, items, done) {
  const open = UI.blocks[key];
  return `<div class="card ${done ? 'accent-border' : ''}" style="padding:0;overflow:hidden">
    <button class="ex-head" data-act="block" data-v="${key}" style="padding:14px">${ic(key === 'warm' ? 'spark' : 'core', '#161616', 22)}<span class="grow col" style="gap:1px"><span class="ex-name">${title}</span><span class="ex-sub">${sub}</span></span>${done ? `<span class="circle on">${ic('check', '#fff', 13, 3)}</span>` : ic(open ? 'up' : 'down', '#8A8A84', 18)}</button>
    ${open ? `<div class="ex-body">${items}<button class="btn small ${done ? 'ghost' : ''}" data-act="blockdone" data-v="${key}">${done ? 'Desmarcar' : `${ic('check', '#fff', 16, 2.5)} Hecho`}</button></div>` : ''}</div>`;
}
const exMini = id => { const e = EXERCISES[id]; return `<div class="row" style="align-items:flex-start">${animBox(e.fig, 'ex-thumb mini-anim')}<div class="col" style="gap:2px"><span style="font-size:13px;font-weight:600">${e.name} · ${e.sets} × ${e.repsLabel}</span><span style="font-size:12px;line-height:1.45">${esc(e.tip)}</span></div></div>`; };

function vWorkout() {
  const w = workout(UI.wid); const d = ensureDraft(w.id, UI.wdate);
  const t = today(); const isCore = w.id === 'core';
  const dayLabel = x => x === t ? 'Hoy' : x === addDays(t, -1) ? 'Ayer' : `${DAYS_MED[(parse(x).getDay() + 6) % 7]} ${parse(x).getDate()}`;
  const datePills = [0, -1, -2, -3, -4, -5, -6].map(n => addDays(t, n)).map(x => `<button class="pill ${d.date === x ? 'on' : ''}" data-act="wdate" data-v="${x}">${dayLabel(x)}${S.sessions.some(s => s.workoutId === w.id && s.date === x) ? ' ✓' : ''}</button>`).join('');
  const list = d.items;
  const sel = shortList(w);
  let exs;
  if (UI.pickShort) {
    exs = `<div class="card soft" style="padding:12px 14px;font-size:12.5px">Marca los ejercicios que quieres en tu <b style="font-weight:600">versión corta</b> de ${w.name.toLowerCase()}.</div>` +
      w.items.map(id => { const e = exDef(id); const on = sel.includes(id); return `<button class="meal" data-act="shortpick" data-v="${id}" style="padding:10px 14px"><span class="ex-thumb">${e.fig ? figSVG(e.fig) : ''}</span><span class="grow ex-name">${esc(e.name)}</span><span class="circle ${on ? 'on' : ''}">${on ? ic('check', '#fff', 13, 3) : ''}</span></button>`; }).join('') +
      `<button class="btn small" data-act="pickshort">Listo</button>`;
  } else exs = list.map((id, i) => exCard(w, id, d, i + 1)).join('');
  const warm = w.warm ? blockCard('warm', 'Calentamiento · 5 min', w.warm === 'lower' ? 'Movilidad de cadera, rodillas y tobillos' : 'Movilidad de hombros y espalda', `<ul class="bullets">${WARMUP[w.warm].map(x => `<li>${esc(x)}</li>`).join('')}</ul><span class="small">Antes de entrenar mejor movilidad suave que estiramientos largos. Si algo molesta en la rodilla, reduce el recorrido.</span>`, d.warm) : '';
  const blocks = isCore ? '' : blockCard('core', 'Core y lumbar · 10 min', 'Plancha, dead bug, bird dog, puente, plancha lateral', CORE_ITEMS.map(exMini).join(''), d.core) +
    blockCard('knee', 'Rodillas · 5 min', 'Pierna recta, isométrica en pared, almeja', KNEE_ITEMS.map(exMini).join('') + '<span class="small">Si el dolor de rodilla es frecuente o va a más, consúltalo con un fisio.</span>', d.knee);
  const doneCount = list.filter(id => d.logs[id] && d.logs[id].done).length;
  const hasShort = !isCore || true;
  return `<div class="screen" style="padding-bottom:calc(130px + var(--safe-b))">
    <div class="cover hero" style="background-image:url('${w.cover}')">
      <div class="between"><button class="iconbtn" data-act="back" aria-label="Volver">${ic('back', '#161616', 18)}</button>${d.editing ? `<span class="tag">${d.date === t ? 'HECHO HOY' : 'YA APUNTADO'}</span>` : d.started ? '<span class="tag">EN CURSO</span>' : ''}</div>
      <div class="col" style="gap:8px"><h1>${w.name}</h1><div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip-dark">${ic('clock', '#fff', 12)}${d.short ? Math.round(w.min * 0.65) : w.min} min</span><span class="chip-dark">${ic('dumb', '#fff', 12)}${list.length} ejercicios</span><span class="chip-dark">Descanso 2–2:30 min</span></div></div>
    </div>
    <div class="col" style="gap:6px"><span class="label" style="margin:0">¿Qué día lo haces?</span><div class="pills scroll">${datePills}</div>${d.date !== t ? `<span class="small">Estás apuntando el entreno del ${longDate(d.date).toLowerCase()}.</span>` : ''}</div>
    ${warm}
    ${hasShort ? `<div class="seg"><button data-act="short" data-v="0" class="${d.short ? '' : 'on'}">Completo</button><button data-act="short" data-v="1" class="${d.short ? 'on' : ''}">Versión corta</button></div>` : ''}
    <div class="between"><span class="small">${doneCount}/${list.length} hechos</span><span class="row" style="gap:6px">${!isCore ? `<button class="pill xs ${UI.pickShort ? 'on' : ''}" data-act="pickshort">Elegir la corta</button>` : ''}<button class="pill xs ${UI.reorder ? 'on' : ''}" data-act="reorder">${UI.reorder ? 'Listo' : 'Ordenar'}</button></span></div>
    <div class="col" style="gap:8px">${exs}</div>
    ${UI.pickShort ? '' : `<button class="btn small ghost" data-act="addex">${ic('plus', '#161616', 16)} Añadir otro ejercicio</button>`}
    ${blocks}
    <div><span class="label">Notas del entreno</span><textarea class="field" data-act="note" placeholder="Ej.: gimnasio lleno, he cambiado el orden">${esc(d.note)}</textarea></div>
    ${d.editing ? `<button class="btn danger small" data-act="delsession">${ic('trash', '#A3192E', 16)} Borrar este entreno</button>` : (d.started ? `<button class="btn danger small" data-act="discard">Descartar este entreno</button>` : '')}
  </div>
  <div class="bottom-cta"><div class="inner"><button class="btn" data-act="finish">${ic('check', '#fff', 18, 2.5)} ${d.editing ? 'Guardar cambios' : 'Terminar y guardar entreno'}</button></div></div>`;
}

// Selector para cambiar o añadir ejercicio
function vPick() {
  const d = S.draft; const w = workout(d.workoutId); const cur = UI.pickFor.ex;
  const used = new Set(d.items);
  const groups = [
    ['Alternativas útiles', Object.keys(EXERCISES).filter(id => EXERCISES[id].alt)],
    ['De tus entrenos', [...new Set(WORKOUTS.flatMap(x => x.items))]],
    ['Core y rodillas', [...CORE_ITEMS, ...KNEE_ITEMS]],
    ['Añadidos por ti', Object.keys(S.custom || {})]
  ];
  const btn = id => { const e = exDef(id); return `<button class="meal" data-act="pickex" data-v="${id}" style="padding:10px 14px" ${used.has(id) && id !== cur ? 'disabled style="opacity:.4;padding:10px 14px"' : ''}><span class="ex-thumb">${e.fig ? figSVG(e.fig) : ic('dumb', '#8A8A84', 20)}</span><span class="grow col" style="gap:1px"><span class="ex-name">${esc(e.name)}</span><span class="ex-sub">${e.sets} × ${esc(e.repsLabel)}${used.has(id) ? ' · ya en el entreno' : ''}</span></span></button>`; };
  return `<div class="screen">
    <div class="between"><button class="iconbtn" data-act="back" aria-label="Volver">${ic('back', '#161616', 18)}</button><h2>${UI.pickFor.mode === 'swap' ? `Cambiar ${esc(exDef(cur).name)}` : 'Añadir ejercicio'}</h2><span style="width:42px"></span></div>
    <div class="card col" style="gap:8px"><span style="font-weight:600">¿Otro que no está en la lista?</span><input class="field" data-act="customname" placeholder="Nombre del ejercicio" value="${esc(UI.customName || '')}" style="background:#fff"><button class="btn small" data-act="pickcustom">Usar este</button></div>
    ${groups.filter(g => g[1].length).map(([title, ids]) => `<h2>${title}</h2><div class="col" style="gap:6px">${ids.filter(id => id !== cur).map(btn).join('')}</div>`).join('')}
  </div>`;
}

function finishWorkout() {
  const d = S.draft; if (!d) return;
  const w = workout(d.workoutId);
  const logs = {}; const items = [];
  d.items.forEach(id => {
    const l = d.logs[id]; if (!l) return;
    if (doneSets(l) || l.done || l.effort) { if (!doneSets(l)) l.sets.forEach(x => x.done = true); logs[id] = Object.assign({}, l, { done: true }); items.push(id); }
  });
  if (!items.length && !d.core && !d.knee && !d.warm) { toast('Marca al menos un ejercicio como hecho'); return; }
  const prev = d.editing ? S.sessions.find(s => s.id === d.editing) : null;
  items.forEach(id => {
    const e = exDef(id); if (e.core) return;
    const l = logs[id]; const st = exState(id); const kg = topKg(l);
    const reps = Math.min(...l.sets.filter(x => x.done).map(x => Number(x.reps) || 0));
    l.record = st.record == null ? false : kg > st.record;
    if (st.lastDate && d.date < st.lastDate) { if (kg > (st.record || 0)) S.ex[id] = Object.assign(st, { record: kg }); return; }
    if (!prev) {
      const streak = (st.kg != null && kg > st.kg) ? 0 : (repsOk(l, e) && l.effort !== 'mas' ? st.streak + 1 : 0);
      S.ex[id] = { kg, streak, record: Math.max(st.record || 0, kg), lastReps: reps || null, lastDate: d.date };
    } else S.ex[id] = Object.assign(st, { kg, record: Math.max(st.record || 0, kg), lastReps: reps || null, lastDate: d.date });
  });
  const sess = { id: prev ? prev.id : uid(), date: d.date, workoutId: d.workoutId, short: d.short, items, logs, warm: !!d.warm, core: !!d.core || d.workoutId === 'core', knee: !!d.knee, note: d.note };
  if (prev) S.sessions[S.sessions.indexOf(prev)] = sess; else S.sessions.push(sess);
  S.draft = null; save();
  toast(prev ? 'Cambios guardados' : d.date === today() ? '¡Entreno guardado! Buen trabajo' : `Guardado en el ${longDate(d.date).split(',')[0].toLowerCase()} ${parse(d.date).getDate()}`);
  UI.open = null; UI.reorder = false; UI.pickShort = false; UI.tab = 'hoy'; go('hoy', false);
}

// --- Comidas ---
function vComidas() {
  const d = UI.mealDate; const ms = mealsOn(d); const t = today();
  const rows = ms.length ? ms.map(m => `<button class="meal meal-v" data-act="editmeal" data-v="${m.id}">
      <span class="grow col" style="gap:4px;align-self:stretch;justify-content:center"><span class="small" style="text-transform:uppercase;letter-spacing:.06em">${m.type}</span><span style="font-size:16px;font-weight:600;line-height:1.3">${esc(m.desc) || 'Sin descripción'}</span>
      <span class="row" style="gap:6px;flex-wrap:wrap">${COMPS.filter(c => m.comps && m.comps[c.id]).map(c => `<span class="legend"><span class="dotc" style="background:${c.color}"></span>${c.name}</span>`).join('')}</span></span>
      ${m.photoId ? `<img class="meal-tall" data-photo="${m.photoId}" data-act="viewphoto" data-v="${m.photoId}" alt="Ver foto">` : `<span class="meal-tall empty-ph">${donut(m.comps, 54, '#E9E9E4')}</span>`}`).join('') : `<div class="empty">Aún no has apuntado comidas este día.</div>`;
  return `<div class="screen">
    <div class="col" style="gap:1px"><span class="small">Diario de comidas</span><h1>Comidas</h1></div>
    <div class="between"><button class="iconbtn" data-act="mday" data-v="-1" aria-label="Día anterior">${ic('back', '#161616', 18)}</button>
      <div class="col" style="align-items:center;gap:0"><span style="font-weight:600">${d === t ? 'Hoy' : d === addDays(t, -1) ? 'Ayer' : cap(longDate(d).split(',')[0])}</span><span class="small">${longDate(d).split(', ')[1]}</span></div>
      <button class="iconbtn" data-act="mday" data-v="1" aria-label="Día siguiente" ${d >= t ? 'disabled style="opacity:.35"' : ''}>${ic('fwd', '#161616', 18)}</button></div>
    <div class="col" style="gap:8px">${rows}</div>
    <button class="btn" data-act="newmeal" data-v="" data-d="${d}">${ic('plus', '#fff', 18, 2.5)} Añadir comida</button>
    <span class="small" style="text-align:center">El resumen y los consejos de la semana están en Progreso.</span>
  </div>${nav()}`;
}
function vMeal() {
  const m = UI.mealDraft;
  const sel = COMPS.filter(c => m.comps[c.id] != null);
  return `<div class="screen" style="padding-bottom:calc(110px + var(--safe-b))">
    <div class="between"><button class="iconbtn" data-act="back" aria-label="Volver">${ic('back', '#161616', 18)}</button><h2>${m.id ? 'Editar comida' : 'Añadir comida'}</h2><span style="width:42px"></span></div>
    <div class="pills scroll">${MEAL_TYPES.map(t => `<button class="pill ${m.type === t ? 'on' : ''}" data-act="mtype" data-v="${t}">${t}</button>`).join('')}</div>
    <div class="meal-top">
      <label class="grow col" style="gap:6px"><span style="font-size:14px;font-weight:600">¿Qué has comido?</span><textarea class="field desc" data-act="mdesc" placeholder="Ej.: pasta con pollo y calabacín">${esc(m.desc)}</textarea></label>
      <div class="col" style="gap:6px;align-items:center">
        <div class="photo-tall">${m.photoId ? `<img data-photo="${m.photoId}" data-act="viewphoto" data-v="${m.photoId}" alt="Foto del plato"><button class="photo-tab" data-act="savephoto" aria-label="Guardar en mis fotos">${ic('down', '#161616', 13, 2.5)}Guardar</button><button class="photo-x" data-act="rmphoto" aria-label="Quitar foto">×</button>` : `<span class="col" style="align-items:center;gap:4px;color:#8A8A84">${ic('img', '#8A8A84', 26)}<span class="small">Foto opcional</span></span>`}</div>
        <div class="row" style="gap:6px"><label class="iconbtn" aria-label="Hacer foto" style="cursor:pointer">${ic('cam', '#161616', 18)}<input type="file" accept="image/*" capture="environment" data-act="photo" style="display:none"></label><label class="iconbtn" aria-label="Elegir de la galería" style="cursor:pointer">${ic('img', '#161616', 18)}<input type="file" accept="image/*" data-act="photo" style="display:none"></label></div>
      </div>
    </div>
    <div class="col" style="gap:8px"><h2>¿Qué lleva?</h2><div class="pills">${COMPS.map(c => `<button class="pill ${m.comps[c.id] != null ? 'on' : ''}" data-act="comp" data-v="${c.id}">${c.name}</button>`).join('')}</div></div>
    ${sel.length ? `<div class="col" style="gap:8px"><div class="between"><h2>¿Cuánto ocupa en el plato?</h2>${donut(m.comps, 38, '#fff')}</div>
      ${sel.map(c => `<div class="portion"><span class="lbl"><span class="dotc" style="background:${c.color}"></span>${c.name === 'Grasa saludable' ? 'Grasa' : c.name}</span><div class="seg">${PORTIONS.map(p => `<button data-act="portion" data-c="${c.id}" data-v="${p.v}" class="${m.comps[c.id] === p.v ? 'on' : ''}">${p.name}</button>`).join('')}</div></div>`).join('')}</div>` : ''}
    ${m.id ? `<button class="btn danger small" data-act="delmeal">${ic('trash', '#A3192E', 16)} Borrar comida</button>` : ''}
  </div>
  <div class="bottom-cta"><div class="inner"><button class="btn" data-act="savemeal">Guardar comida</button></div></div>`;
}

// --- Otra actividad ---
function vAct() {
  const a = UI.actDraft; const t = today();
  const dayLabel = x => x === t ? 'Hoy' : x === addDays(t, -1) ? 'Ayer' : `${DAYS_MED[(parse(x).getDay() + 6) % 7]} ${parse(x).getDate()}`;
  return `<div class="screen" style="padding-bottom:calc(110px + var(--safe-b))">
    <div class="between"><button class="iconbtn" data-act="back" aria-label="Volver">${ic('back', '#161616', 18)}</button><h2>${a.id ? 'Editar actividad' : 'Otra actividad'}</h2><span style="width:42px"></span></div>
    <div class="col" style="gap:8px"><h2>¿Qué has hecho?</h2><div class="pills">${ACT_TYPES.map(x => `<button class="pill ${a.type === x ? 'on' : ''}" data-act="atype" data-v="${x}">${x}</button>`).join('')}</div></div>
    <div class="col" style="gap:6px"><span class="label" style="margin:0">¿Qué día?</span><div class="pills scroll">${[0, -1, -2, -3, -4, -5, -6].map(n => addDays(t, n)).map(x => `<button class="pill ${a.date === x ? 'on' : ''}" data-act="adate" data-v="${x}">${dayLabel(x)}</button>`).join('')}</div></div>
    <label><span class="label" style="font-size:14px;font-weight:600;color:#161616">¿Cuánto rato? (minutos)</span><input class="field" inputmode="numeric" data-act="amin" value="${a.min ?? ''}" placeholder="Ej.: 45"></label>
    <label><span class="label" style="font-size:14px;font-weight:600;color:#161616">Nota (opcional)</span><input class="field" data-act="anote" value="${esc(a.note)}" placeholder="${a.type === 'Otro' ? 'Ej.: pádel con amigas' : 'Ej.: clase de nivel medio'}"></label>
    ${a.id ? `<button class="btn danger small" data-act="delact">${ic('trash', '#A3192E', 16)} Borrar actividad</button>` : ''}
  </div>
  <div class="bottom-cta"><div class="inner"><button class="btn" data-act="saveact">Guardar actividad</button></div></div>`;
}

// --- Progreso ---
function plateAvg(meals) {
  const withC = meals.filter(m => m.comps && Object.keys(m.comps).length);
  const acc = {}; COMPS.forEach(c => acc[c.id] = 0);
  withC.forEach(m => { const tot = Object.values(m.comps).reduce((a, b) => a + b, 0) || 1; COMPS.forEach(c => acc[c.id] += (m.comps[c.id] || 0) / tot * 100); });
  if (withC.length) COMPS.forEach(c => acc[c.id] /= withC.length);
  return { avg: acc, n: withC.length };
}
function foodAdvice(meals) {
  const { avg, n } = plateAvg(meals);
  if (n < 5) return { good: [], tips: ['Apunta más comidas esta semana para que el consejo sea más útil.'] };
  const main = meals.filter(m => m.type === 'Comida' || m.type === 'Cena');
  const protMain = main.length ? main.filter(m => m.comps && m.comps.proteina).length / main.length : 1;
  const vegMain = main.length ? main.filter(m => m.comps && m.comps.verdura).length / main.length : 1;
  const fruit = meals.filter(m => m.comps && m.comps.fruta).length;
  const tips = [], good = [];
  if (avg.verdura < 20 || vegMain < 0.5) tips.push('Ha faltado verdura, sobre todo en comidas y cenas. Prueba a darle más espacio en el plato: la referencia es más o menos la mitad.');
  else if (avg.verdura >= 35) good.push('¡Muy bien con la verdura!');
  if (protMain < 0.6) tips.push('Intenta que la comida y la cena lleven algo de proteína: huevo, legumbre, pollo, pescado, tofu, yogur…');
  else good.push('La proteína, genial.');
  if (avg.hidratos > 45) tips.push('Los hidratos han ocupado bastante del plato. No hace falta quitarlos: equilíbralos con más verdura.');
  if (fruit < 4) tips.push('Mete algo de fruta, por ejemplo en el desayuno o la merienda.');
  if (!tips.length) tips.push('Semana muy equilibrada. ¡Sigue así!');
  return { good, tips };
}
function weekAdvice(st, days, ss, over) {
  const wd = days.slice(0, 5); // lunes a viernes
  const out = { train: { good: [], tips: [] }, walk: { good: [], tips: [] }, food: { good: [], tips: [] } };
  // Entreno
  const main = mainOnly(ss); const n = main.length;
  if (n >= WEEK_GOAL) out.train.good.push(`Has cumplido tus ${WEEK_GOAL} entrenos. ¡Enhorabuena!`);
  else if (!over) out.train.good.push(`Llevas ${n} de ${WEEK_GOAL} entrenos esta semana.`);
  else if (n === WEEK_GOAL - 1) out.train.tips.push(`Has hecho ${n} de ${WEEK_GOAL}: te ha faltado solo uno. La semana que viene, si un día no puedes, recupéralo el viernes.`);
  else out.train.tips.push(`Has hecho ${n} de ${WEEK_GOAL} entrenos. Prueba a dejar reservados de lunes a jueves a la 1:15 como si fueran una cita.`);
  const done = new Set(main.map(s => s.workoutId)); if (done.has('esphom')) { done.add('espalda'); done.add('hombro'); } if (done.has('pierna')) { done.add('gluteo'); done.add('cuadriceps'); }
  const miss = MAIN_ROTATION.filter(id => !done.has(id)).map(id => workout(id).name.toLowerCase());
  if (miss.length && (n > 0 || !over)) out.train.tips.push(over ? `No has hecho ${miss.join(' ni ')}: empieza la próxima semana por ahí.` : `Te quedan: ${miss.join(', ')}.`);
  const logs = ss.flatMap(s => Object.values(s.logs || {}));
  const harder = logs.filter(l => l.effort === 'mas').length, easier = logs.filter(l => l.effort === 'menos').length;
  if (harder >= 3) out.train.tips.push('Varios ejercicios te han costado más de lo normal: descansa bien y mantén los pesos antes de subir.');
  else if (easier >= 3) out.train.good.push('Muchos ejercicios te han costado menos: vas más fuerte.');
  const toUp = Object.keys(S.ex).filter(id => (S.ex[id].streak || 0) >= 2 && EXERCISES[id]).map(id => EXERCISES[id].name);
  if (toUp.length) out.train.tips.push(`Te toca subir peso en: ${toUp.slice(0, 4).join(', ')}.`);
  const knee = logs.filter(l => (l.tags || []).includes('Molestia en la rodilla')).length;
  if (knee) out.train.tips.push(`Has notado molestias en la rodilla ${knee} ${knee === 1 ? 'vez' : 'veces'}: reduce el recorrido en esos ejercicios y haz el bloque de rodillas. Si sigue, consúltalo con un fisio.`);
  const kneeDays = main.filter(s => s.knee).length, coreDays = main.filter(s => s.core).length;
  if (over && n && kneeDays < 2) out.train.tips.push('Haz el bloque de rodillas (5 min) al menos 2 días por semana.');
  if (over && n && coreDays < 2) out.train.tips.push('Mete el bloque de core y lumbar al menos 2 días: el jueves, que es más corto, es perfecto.');
  if (kneeDays >= 2 && coreDays >= 2) out.train.good.push('Muy bien con el core y las rodillas.');
  // Caminar (lunes a viernes)
  const walkedWd = wd.filter(d => (S.walks[d] && S.walks[d].level && S.walks[d].level !== 'no') || actsOn(d).length).length;
  const mins = wd.reduce((a, d) => a + (Number(S.walks[d]?.min) || 0), 0);
  if (walkedWd >= 4) out.walk.good.push(`Has caminado o te has movido ${walkedWd} de 5 días entre semana${mins ? ` (${mins} min en total)` : ''}. ¡Genial para compensar las horas sentada!`);
  else if (!over) out.walk.good.push(`Llevas ${walkedWd} día${walkedWd === 1 ? '' : 's'} moviéndote entre semana. Un paseo de 15–20 min después de comer suma mucho.`);
  else out.walk.tips.push(`Te has movido ${walkedWd} de 5 días entre semana. Con tu trabajo sentada ayuda mucho un paseo de 15–20 min después de comer o al salir.`);
  // Comida (lunes a viernes)
  const meals = S.meals.filter(m => wd.includes(m.date));
  const fa = foodAdvice(meals); out.food.good = fa.good; out.food.tips = fa.tips;
  return out;
}
function progTabs() {
  return `<div class="seg">${[['semana', 'Semana'], ['mes', 'Mes']].map(([v, l]) => `<button data-act="pmode" data-v="${v}" class="${UI.progMode === v ? 'on' : ''}">${l}</button>`).join('')}</div>`;
}
function vSemana() {
  const st = addDays(weekStart(today()), UI.weekOff * 7);
  const days = weekDays(st); const t = today();
  const ss = sessionsWeek(st);
  const walked = days.filter(d => S.walks[d] && S.walks[d].level && S.walks[d].level !== 'no').length;
  const recs = ss.reduce((a, s) => a + Object.values(s.logs || {}).filter(l => l.record).length, 0);
  const meals = S.meals.filter(m => days.slice(0, 5).includes(m.date));
  const effTxt = { menos: 'costó menos', igual: 'como siempre', mas: 'costó más' };
  const rows = days.map((d, i) => {
    const s = sessionsOn(d); const w = S.walks[d]; const ms = mealsOn(d);
    const effs = s.flatMap(x => Object.values(x.logs || {}).map(l => l.effort)).filter(Boolean);
    const eff = effs.length ? ['mas', 'igual', 'menos'].sort((a, b) => effs.filter(x => x === b).length - effs.filter(x => x === a).length)[0] : null;
    const ac = actsOn(d);
    const acTxt = ac.length ? `<span class="row" style="gap:4px;font-size:12.5px;font-weight:600">${ic('spark', '#161616', 13)}${ac.map(a => `<a href="#" data-act="editact" data-v="${a.id}" style="color:#161616;text-decoration:underline;text-underline-offset:2px">${esc(a.type)}${a.min ? ` ${a.min} min` : ''}</a>`).join(' + ')}</span>` : '';
    const tr = s.length ? `<span class="row" style="gap:4px;font-size:12.5px;font-weight:600;color:${A}">${ic('dumb', A, 13)}${s.map(x => `<a href="#" data-act="openw" data-v="${x.workoutId}" data-d="${d}" style="color:${A};text-decoration:underline;text-underline-offset:2px">${workout(x.workoutId).name}</a>`).join(' + ')}</span>${eff ? `<span class="small">· ${effTxt[eff]}</span>` : ''}` : (ac.length ? '' : `<span class="small">${d > t ? '—' : 'Descanso'}</span>`);
    const wk = w && w.level && w.level !== 'no' ? (w.min ? `${w.min} min` : (w.level === 'poco' ? 'un poco' : 'bastante')) : '—';
    const th = ms.slice(0, 4).map(m => m.photoId ? `<img data-photo="${m.photoId}" data-act="viewphoto" data-v="${m.photoId}" alt="">` : `<span style="background:${COMPS.find(c => m.comps && m.comps[c.id])?.color || '#DADAD4'}"></span>`).join('');
    return `<div class="dayrow"><div class="daypill ${d === t ? 'today' : ''}"><span style="font-size:10px;opacity:.75">${DAYS_MED[i]}</span><span style="font-size:15px;font-weight:600">${parse(d).getDate()}</span></div>
      <div class="grow col" style="gap:5px"><div class="row" style="gap:4px;flex-wrap:wrap">${tr}${acTxt}</div><div class="between"><span class="row small" style="gap:3px">${ic('walk', '#66665F', 12)}${wk}</span><div class="thumbs">${th}</div></div></div></div>`;
  }).join('');
  const { avg, n } = plateAvg(meals);
  const weekOver = UI.weekOff < 0 || parse(t).getDay() === 0 || parse(t).getDay() === 6;
  const adv = weekAdvice(st, days, ss, weekOver);
  const advBlock = (icon, title, x) => (x.good.length || x.tips.length) ? `<div class="col" style="gap:4px"><span class="row" style="gap:6px;font-weight:600;color:${A}">${ic(icon, A, 15)}${title}</span>${x.good.map(g => `<span style="font-size:12.5px;line-height:1.45;font-weight:600">${g}</span>`).join('')}${x.tips.map(g => `<span style="font-size:12.5px;line-height:1.45">${g}</span>`).join('')}</div>` : '';
  // pesos que han subido
  const ups = [];
  Object.keys(EXERCISES).forEach(id => {
    if (EXERCISES[id].core) return;
    const inWeek = ss.filter(s => s.logs && s.logs[id]).map(s => topKg(s.logs[id]));
    if (!inWeek.length) return;
    const before = S.sessions.filter(s => s.date < st && s.logs && s.logs[id]).sort((a, b) => a.date < b.date ? -1 : 1).pop();
    const prevKg = before ? topKg(before.logs[id]) : null;
    const mx = Math.max(...inWeek);
    if (prevKg != null && mx > prevKg) ups.push([EXERCISES[id].name, `${fmtKg(prevKg)} → ${fmtKg(mx)} kg`]);
  });
  return `<div class="screen">
    <div class="between"><button class="iconbtn" data-act="wk" data-v="-1" aria-label="Semana anterior">${ic('back', '#161616', 18)}</button>
      <div class="col" style="align-items:center;gap:0"><h1>${UI.weekOff === 0 ? 'Tu semana' : UI.weekOff === -1 ? 'Semana pasada' : 'Semana'}</h1><span class="small">${shortRange(st)}</span></div>
      <button class="iconbtn" data-act="wk" data-v="1" aria-label="Semana siguiente" ${UI.weekOff >= 0 ? 'disabled style="opacity:.35"' : ''}>${ic('fwd', '#161616', 18)}</button></div>
    ${progTabs()}
    <div class="stats"><div class="stat dark"><span class="k">Entrenos</span><span class="v">${mainOnly(ss).length} de ${WEEK_GOAL}</span></div><div class="stat"><span class="k">Caminado</span><span class="v">${walked} día${walked === 1 ? '' : 's'}</span></div><div class="stat"><span class="k">Otras</span><span class="v">${(S.acts || []).filter(a => a.date >= st && a.date <= days[6]).length}</span></div></div>
    <div class="between"><h2>Día a día</h2><span class="row" style="gap:10px"><span class="legend"><span class="dotc" style="background:${A}"></span>Entreno</span><span class="legend">${ic('walk', '#66665F', 12)}Caminar</span><span class="legend">${ic('spark', '#66665F', 12)}Otra</span></span></div>
    <div class="col" style="gap:6px">${rows}</div>
    <span class="small">Toca un entreno para verlo o editarlo. ¿Se te olvidó apuntar uno? Ábrelo desde Entreno y elige el día.</span>
    <div class="card"><h2>Tu plato medio <span class="small" style="font-weight:400">· de lunes a viernes</span></h2>${n ? `<div class="row" style="gap:16px;margin-top:12px">${donut(avg, 76)}<div class="col" style="gap:5px">${COMPS.filter(c => avg[c.id] >= 1).map(c => `<span class="legend"><span class="dotc" style="background:${c.color}"></span>${c.name} · ${Math.round(avg[c.id])}%</span>`).join('')}</div></div><span class="small" style="display:block;margin-top:10px">Referencia de plato equilibrado: más o menos la mitad verdura, un cuarto proteína y un cuarto hidratos.</span>` : '<div class="empty">Aún no hay comidas con etiquetas esta semana.</div>'}</div>
    <div class="card soft col" style="gap:12px"><div class="col" style="gap:2px"><span style="font-weight:600;font-size:15px;color:${A}">${weekOver ? 'Para la semana que viene' : 'Cómo vas esta semana'}</span><span class="small" style="color:#7A3E45">Cuenta de lunes a viernes: el fin de semana es para disfrutar.</span></div>
      ${advBlock('dumb', 'Entreno', adv.train)}${advBlock('walk', 'Moverte', adv.walk)}${advBlock('plate', 'Comida', adv.food)}</div>
    <div class="card"><h2>Pesos que han subido</h2>${ups.length ? `<div style="margin-top:6px">${ups.map(([nm, v]) => `<div class="between" style="height:32px"><span style="font-size:13px">${nm}</span><span class="row" style="gap:3px;font-size:12px;color:${A}">${ic('up', A, 13, 2.5)}${v}</span></div>`).join('')}</div>` : '<div class="small" style="margin-top:6px">Esta semana aún no has subido peso. ¡Ya llegará!</div>'}</div>
  </div>${nav()}`;
}
function vMes() {
  const base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + UI.monthOff);
  const y = base.getFullYear(), mo = base.getMonth();
  const first = ds(new Date(y, mo, 1)), last = ds(new Date(y, mo + 1, 0));
  const nDays = new Date(y, mo + 1, 0).getDate();
  const lead = (new Date(y, mo, 1).getDay() + 6) % 7;
  const t = today();
  const ss = S.sessions.filter(s => s.date >= first && s.date <= last);
  const trainDays = new Set(ss.map(s => s.date));
  const walkDays = Object.keys(S.walks).filter(d => d >= first && d <= last && S.walks[d].level && S.walks[d].level !== 'no');
  const recs = ss.reduce((a, s) => a + Object.values(s.logs || {}).filter(l => l.record).length, 0);
  let cells = DAYS_SHORT.map(d => `<span class="h">${d}</span>`).join('') + '<span></span>'.repeat(lead);
  for (let i = 1; i <= nDays; i++) {
    const d = ds(new Date(y, mo, i));
    const cls = trainDays.has(d) ? 't' : actsOn(d).length ? 'o' : walkDays.includes(d) ? 'w' : '';
    cells += `<span class="c ${cls} ${d === t ? 'today' : ''}">${i}</span>`;
  }
  // mejor progreso
  let best = null;
  Object.keys(EXERCISES).forEach(id => {
    const ls = ss.filter(s => s.logs && s.logs[id]).sort((a, b) => a.date < b.date ? -1 : 1).map(s => topKg(s.logs[id]));
    if (ls.length >= 2) { const diff = Math.max(...ls) - ls[0]; if (diff > 0 && (!best || diff > best[1])) best = [EXERCISES[id].name, diff]; }
  });
  const weeksInMonth = Math.ceil((lead + nDays) / 7);
  return `<div class="screen">
    <div class="between"><button class="iconbtn" data-act="mo" data-v="-1" aria-label="Mes anterior">${ic('back', '#161616', 18)}</button>
      <div class="col" style="align-items:center;gap:0"><h1>${cap(MONTHS[mo])}</h1><span class="small">${y}</span></div>
      <button class="iconbtn" data-act="mo" data-v="1" aria-label="Mes siguiente" ${UI.monthOff >= 0 ? 'disabled style="opacity:.35"' : ''}>${ic('fwd', '#161616', 18)}</button></div>
    ${progTabs()}
    <div class="card"><div class="cal">${cells}</div><div class="row" style="gap:14px;margin-top:12px"><span class="legend"><span class="dotc" style="background:${A}"></span>Entreno</span><span class="legend"><span class="dotc" style="background:#fff;border:1.5px solid ${A}"></span>Otra actividad</span><span class="legend"><span class="dotc" style="background:#E2BCC2"></span>Caminar</span></div></div>
    <div class="stats"><div class="stat dark"><span class="k">Entrenos</span><span class="v">${mainOnly(ss).length}</span></div><div class="stat"><span class="k">Días caminando</span><span class="v">${walkDays.length}</span></div><div class="stat"><span class="k">Récords</span><span class="v">${recs}</span></div></div>
    <div class="card soft"><div class="row" style="align-items:flex-start">${ic('star', A, 18)}<span style="font-size:12.5px;line-height:1.5">${mainOnly(ss).length ? `Has entrenado ${mainOnly(ss).length} veces en ${weeksInMonth} semanas.` : 'Aún no hay entrenos este mes.'} ${best ? `Lo que más ha mejorado: <b style="font-weight:600">${best[0]}, +${fmtKg(best[1])} kg</b>.` : ''}</span></div></div>
  </div>${nav()}`;
}

// --- Ajustes ---
function vAjustes() {
  const nS = S.sessions.length, nM = S.meals.length;
  return `<div class="screen">
    <div class="between"><button class="iconbtn" data-act="back" aria-label="Volver">${ic('back', '#161616', 18)}</button><h2>Ajustes</h2><span style="width:42px"></span></div>
    <div class="card col" style="gap:8px"><h2>Tus datos</h2><span style="font-size:12.5px;line-height:1.5">Todo se guarda solo en este móvil: ${nS} entreno${nS === 1 ? '' : 's'} y ${nM} comida${nM === 1 ? '' : 's'}. Haz una copia de vez en cuando (por ejemplo, una vez al mes) y guárdala en iCloud.</span>
      <button class="btn small" data-act="export">Hacer copia de seguridad</button>
      <label class="btn small ghost" style="cursor:pointer">Restaurar una copia<input type="file" accept="application/json,.json" data-act="import" style="display:none"></label></div>
    <div class="card col" style="gap:6px"><h2>Instalar en el iPhone</h2><span style="font-size:12.5px;line-height:1.5">Abre la app en Safari, pulsa Compartir y luego «Añadir a pantalla de inicio». Usa siempre el icono: los datos de Safari y los del icono se guardan por separado.</span></div>
    <div class="card col" style="gap:8px"><h2>Empezar de cero</h2><span style="font-size:12.5px;line-height:1.5">Borra todos los entrenos, comidas y fotos de este móvil.</span><button class="btn small danger" data-act="reset">Borrar todo</button></div>
  </div>`;
}

// ---------- Render y eventos ----------
const app = document.getElementById('app');
function render() {
  try { renderInner(); } catch (err) {
    console.error(err);
    app.innerHTML = `<div class="screen"><div class="card soft col" style="gap:8px"><span style="font-weight:600;color:${A}">Algo ha fallado al abrir esta pantalla</span><span style="font-size:12.5px;line-height:1.45">Seguramente algún archivo de la app en GitHub no está actualizado. Sube otra vez todos los archivos de la última versión. Tus datos no se han perdido.</span><span class="small">Detalle: ${esc(err.message)}</span><button class="btn small" data-act="tab" data-v="hoy">Volver a Hoy</button></div></div>`;
  }
}
function renderInner() {
  let html = '';
  if (UI.view === 'hoy') html = vHoy();
  else if (UI.view === 'entreno') html = vEntreno();
  else if (UI.view === 'workout') html = vWorkout();
  else if (UI.view === 'comidas') html = vComidas();
  else if (UI.view === 'meal') html = vMeal();
  else if (UI.view === 'progreso') html = UI.progMode === 'mes' ? vMes() : vSemana();
  else if (UI.view === 'ajustes') html = vAjustes();
  else if (UI.view === 'act') html = vAct();
  else if (UI.view === 'pick') html = vPick();
  app.innerHTML = html;
  hydratePhotos(); applyAnim();
}
function go(view, push = true) { UI.view = view; if (push) history.pushState({ v: view }, ''); render(); window.scrollTo(0, 0); }
window.addEventListener('popstate', e => {
  const v = e.state && e.state.v;
  if (v === 'workout' && S.draft) { UI.view = 'workout'; UI.wid = S.draft.workoutId; UI.wdate = S.draft.date; }
  else if (['ajustes'].includes(v)) UI.view = v;
  else { UI.view = UI.tab; UI.open = null; }
  render();
});
let toastT;
function toast(msg) { document.querySelector('.toast')?.remove(); const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 2200); }

function openMeal(m) {
  UI.mealDraft = m ? JSON.parse(JSON.stringify(m)) : null; go('meal');
}

app.addEventListener('click', async ev => {
  const el = ev.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, v = el.dataset.v, exId = el.dataset.ex;
  if (['photo', 'import', 'setkg', 'setreps', 'exnote', 'customname', 'note', 'mdesc', 'walkmin', 'amin', 'anote'].includes(act)) return; // inputs
  ev.preventDefault();
  const d = S.draft;
  switch (act) {
    case 'tab': UI.tab = v; UI.open = null; go(v, false); break;
    case 'go': go(v); break;
    case 'back': UI.open = null; if (UI.view === 'meal') UI.mealDraft = null; history.length > 1 ? history.back() : go(UI.tab, false); break;
    case 'openw': {
      const date = el.dataset.d || today();
      if (S.draft && S.draft.started && !S.draft.editing && (S.draft.workoutId !== v || S.draft.date !== date)) {
        if (!confirm(`Tienes «${workout(S.draft.workoutId).name}» a medias. ¿Descartarlo y abrir este?`)) { UI.wid = S.draft.workoutId; UI.wdate = S.draft.date; go('workout'); break; }
        S.draft = null;
      } else if (S.draft && (S.draft.workoutId !== v || S.draft.date !== date)) S.draft = null;
      UI.wid = v; UI.wdate = date; UI.open = null; UI.reorder = false; UI.pickShort = false; UI.blocks = {}; go('workout'); break;
    }
    case 'continue': UI.wid = S.draft.workoutId; UI.wdate = S.draft.date; go('workout'); break;
    case 'wdate': {
      const exists = S.sessions.some(s => s.workoutId === UI.wid && s.date === v);
      if (S.draft && !S.draft.editing && !exists) { S.draft.date = v; save(); }
      else S.draft = null;
      UI.wdate = v; render(); break;
    }
    case 'toggleex': if (UI.reorder) break; UI.open = UI.open === exId ? null : exId; render(); break;
    case 'howto': UI.howto[exId] = !UI.howto[exId]; render(); break;
    case 'kgall': { const e = exDef(exId); const l = d.logs[exId]; const base = Number(l.sets.find(x => !x.done)?.kg ?? l.sets[0]?.kg) || 0; const nv = Math.max(0, Math.round((base + Number(v) * e.step) * 100) / 100); l.sets.forEach(x => { if (!x.done) x.kg = nv; }); touch(); render(); break; }
    case 'usekg': d.logs[exId].sets.forEach(x => { if (!x.done) x.kg = Number(v); }); touch(); render(); break;
    case 'setdone': { const l = d.logs[exId]; const x = l.sets[Number(el.dataset.i)]; x.done = !x.done; if (l.sets.every(z => z.done)) l.done = true; else l.done = false; touch(); render(); break; }
    case 'addset': { const l = d.logs[exId]; const last = l.sets[l.sets.length - 1] || {}; l.sets.push({ kg: last.kg ?? null, reps: last.reps ?? exDef(exId).reps, done: false }); touch(); render(); break; }
    case 'rmset': { const l = d.logs[exId]; if (l.sets.length > 1) l.sets.pop(); touch(); render(); break; }
    case 'effort': d.logs[exId].effort = d.logs[exId].effort === v ? null : v; touch(); render(); break;
    case 'tag': { const tg = d.logs[exId].tags; const i = tg.indexOf(v); if (i >= 0) tg.splice(i, 1); else tg.push(v); touch(); render(); break; }
    case 'exdone': { const l = d.logs[exId]; l.done = !l.done; l.sets.forEach(x => x.done = l.done); if (l.done) { const nx = d.items.find(id => !d.logs[id]?.done); UI.open = nx || null; } touch(); render(); break; }
    case 'short': { d.short = v === '1'; const w = workout(d.workoutId); d.items = d.short ? shortList(w) : w.items.slice(); d.items.forEach(id => { if (!d.logs[id]) d.logs[id] = newLog(w, id); }); save(); render(); break; }
    case 'pickshort': UI.pickShort = !UI.pickShort; UI.reorder = false; if (!UI.pickShort && d.short) { const w = workout(d.workoutId); d.items = shortList(w); d.items.forEach(id => { if (!d.logs[id]) d.logs[id] = newLog(w, id); }); save(); } render(); break;
    case 'shortpick': { const w = workout(d.workoutId); S.shortSel = S.shortSel || {}; const cur = shortList(w); const i = cur.indexOf(v); if (i >= 0) { if (cur.length > 1) cur.splice(i, 1); } else cur.push(v); S.shortSel[w.id] = w.items.filter(id => cur.includes(id)); save(); render(); break; }
    case 'reorder': UI.reorder = !UI.reorder; UI.pickShort = false; UI.open = null; render(); break;
    case 'mv': { const i = d.items.indexOf(exId), j = i + Number(v); if (j >= 0 && j < d.items.length) { [d.items[i], d.items[j]] = [d.items[j], d.items[i]]; touch(); } render(); break; }
    case 'rmex': if (d.items.length > 1) { d.items = d.items.filter(x => x !== exId); touch(); } render(); break;
    case 'swap': UI.pickFor = { mode: 'swap', ex: exId }; UI.customName = ''; go('pick'); break;
    case 'addex': UI.pickFor = { mode: 'add', ex: null }; UI.customName = ''; go('pick'); break;
    case 'pickex': case 'pickcustom': {
      let id = v;
      if (act === 'pickcustom') { const nm = (UI.customName || '').trim(); if (!nm) { toast('Escribe el nombre del ejercicio'); break; } S.custom = S.custom || {}; const found = Object.keys(S.custom).find(k => S.custom[k].name.toLowerCase() === nm.toLowerCase()); id = found || 'c_' + uid(); S.custom[id] = { name: nm }; }
      const w = workout(d.workoutId);
      if (!d.logs[id]) d.logs[id] = newLog(w, id);
      if (UI.pickFor.mode === 'swap') { const i = d.items.indexOf(UI.pickFor.ex); if (i >= 0) d.items[i] = id; delete d.logs[UI.pickFor.ex]; }
      else if (!d.items.includes(id)) d.items.push(id);
      UI.open = id; touch(); history.back(); break;
    }
    case 'block': UI.blocks[v] = !UI.blocks[v]; render(); break;
    case 'blockdone': d[v] = !d[v]; if (d[v]) UI.blocks[v] = false; touch(); render(); break;
    case 'finish': finishWorkout(); break;
    case 'discard': if (confirm('¿Descartar este entreno sin guardarlo?')) { S.draft = null; save(); toast('Entreno descartado'); UI.tab = 'hoy'; go('hoy', false); } break;
    case 'delsession': if (confirm('¿Borrar este entreno?')) { S.sessions = S.sessions.filter(s => s.id !== d.editing); S.draft = null; save(); toast('Entreno borrado'); UI.tab = 'hoy'; go('hoy', false); } break;
    case 'walk': { const t = today(); S.walks[t] = Object.assign({}, S.walks[t], { level: v }); save(); render(); break; }
    case 'newmeal': UI.mealDraft = { id: null, date: el.dataset.d || UI.mealDate, type: v || guessType(), desc: '', comps: {}, photoId: null }; go('meal'); break;
    case 'editmeal': openMeal(S.meals.find(m => m.id === v)); break;
    case 'mday': UI.mealDate = addDays(UI.mealDate, Number(v)); if (UI.mealDate > today()) UI.mealDate = today(); render(); break;
    case 'mtype': UI.mealDraft.type = v; render(); break;
    case 'comp': { const c = UI.mealDraft.comps; if (c[v] != null) delete c[v]; else c[v] = 25; render(); break; }
    case 'portion': UI.mealDraft.comps[el.dataset.c] = Number(v); render(); break;
    case 'rmphoto': UI.mealDraft.photoId = null; render(); break;
    case 'savemeal': saveMeal(); break;
    case 'savephoto': savePhoto(UI.mealDraft); break;
    case 'viewphoto': viewPhoto(v); break;
    case 'anim': UI.play = UI.play === v ? null : v; document.querySelectorAll(`.anim[data-v="${v}"] .anim-hint`).forEach(x => x.lastChild.textContent = UI.play === v ? 'Pausar' : 'Ver movimiento'); applyAnim(); break;
    case 'hist': UI.hist[exId] = !UI.hist[exId]; render(); break;
    case 'snooze': S.backupSnooze = addDays(today(), 7); save(); render(); break;
    case 'newact': UI.actDraft = { id: null, date: today(), type: 'Pilates', min: null, note: '' }; go('act'); break;
    case 'editact': UI.actDraft = JSON.parse(JSON.stringify((S.acts || []).find(a => a.id === v))); go('act'); break;
    case 'atype': UI.actDraft.type = v; render(); break;
    case 'adate': UI.actDraft.date = v; render(); break;
    case 'saveact': { const a = UI.actDraft; S.acts = S.acts || []; if (a.id) S.acts[S.acts.findIndex(x => x.id === a.id)] = a; else { a.id = uid(); S.acts.push(a); } save(); UI.actDraft = null; toast('Actividad guardada'); history.back(); break; }
    case 'delact': if (confirm('¿Borrar esta actividad?')) { S.acts = S.acts.filter(x => x.id !== UI.actDraft.id); save(); UI.actDraft = null; toast('Actividad borrada'); history.back(); } break;
    case 'delmeal': if (confirm('¿Borrar esta comida?')) { const m = S.meals.find(x => x.id === UI.mealDraft.id); if (m?.photoId) photoDel(m.photoId); S.meals = S.meals.filter(x => x.id !== UI.mealDraft.id); save(); UI.mealDraft = null; toast('Comida borrada'); history.back(); } break;
    case 'pmode': UI.progMode = v; render(); break;
    case 'wk': UI.weekOff = Math.min(0, UI.weekOff + Number(v)); render(); break;
    case 'mo': UI.monthOff = Math.min(0, UI.monthOff + Number(v)); render(); break;
    case 'export': exportData(); break;
    case 'reset': if (confirm('¿Seguro? Se borrará todo lo de este móvil.') && confirm('Última confirmación: ¿borrar todo?')) { S = blank(); save(); (await db()).transaction('photos', 'readwrite').objectStore('photos').clear(); toast('Datos borrados'); go('hoy', false); } break;
  }
});
app.addEventListener('input', ev => {
  const el = ev.target, act = el.dataset.act, d = S.draft;
  if (act === 'setkg') { const n = parseFloat(el.value.replace(',', '.')); d.logs[el.dataset.ex].sets[Number(el.dataset.i)].kg = isNaN(n) ? null : n; touch(); }
  if (act === 'setreps') { const n = parseInt(el.value, 10); d.logs[el.dataset.ex].sets[Number(el.dataset.i)].reps = isNaN(n) ? null : n; touch(); }
  if (act === 'exnote') { d.logs[el.dataset.ex].note = el.value; touch(); }
  if (act === 'customname') UI.customName = el.value;
  if (act === 'note') { d.note = el.value; touch(); }
  if (act === 'mdesc') UI.mealDraft.desc = el.value;
  if (act === 'amin') { const n = parseInt(el.value, 10); UI.actDraft.min = isNaN(n) ? null : n; }
  if (act === 'anote') UI.actDraft.note = el.value;
  if (act === 'walkmin') { const t = today(); const n = parseInt(el.value, 10); const w = Object.assign({}, S.walks[t], { min: isNaN(n) ? null : n }); if (n > 0 && (!w.level || w.level === 'no')) w.level = n >= 30 ? 'bastante' : 'poco'; S.walks[t] = w; save(); }
});
app.addEventListener('change', async ev => {
  const el = ev.target, act = el.dataset.act;
  if (act === 'walkmin') render();
  if (act === 'photo' && el.files[0]) {
    try { const b = await compress(el.files[0]); const id = 'p' + uid(); await photoPut(id, b); UI.mealDraft.photoId = id; render(); }
    catch (e) { toast('No se ha podido cargar la foto'); }
  }
  if (act === 'import' && el.files[0]) importData(el.files[0]);
});
async function savePhoto(m) {
  const b = await photoGet(m.photoId); if (!b) { toast('No se encuentra la foto'); return; }
  const name = `${m.date}-${(m.type || 'comida').toLowerCase()}.jpg`;
  const file = new File([b], name, { type: 'image/jpeg' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); a.remove();
}
function guessType() { const h = new Date().getHours(); return h < 11 ? 'Desayuno' : h < 16 ? 'Comida' : h < 19 ? 'Merienda' : 'Cena'; }
function saveMeal() {
  const m = UI.mealDraft;
  if (!m.desc && !m.photoId && !Object.keys(m.comps).length) { toast('Añade una foto, una descripción o qué lleva'); return; }
  if (m.id) { const i = S.meals.findIndex(x => x.id === m.id); const old = S.meals[i]; if (old.photoId && old.photoId !== m.photoId) photoDel(old.photoId); S.meals[i] = m; }
  else { m.id = uid(); S.meals.push(m); }
  UI.mealDate = m.date; save(); UI.mealDraft = null; toast('Comida guardada'); history.back();
}

// ---------- Copia de seguridad ----------
const blobToData = b => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
async function exportData() {
  toast('Preparando la copia…');
  const photos = {};
  for (const m of S.meals) if (m.photoId) { const b = await photoGet(m.photoId); if (b) photos[m.photoId] = await blobToData(b); }
  const data = JSON.stringify({ app: 'appjulia', v: 1, at: new Date().toISOString(), state: Object.assign({}, S, { draft: null }), photos });
  const name = `copia-app-julia-${today()}.json`;
  S.lastBackup = today(); S.backupSnooze = null; save(); render();
  const file = new File([data], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: name }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); a.remove();
}
async function importData(file) {
  try {
    const j = JSON.parse(await file.text());
    if (j.app !== 'appjulia' || !j.state) throw new Error('formato');
    if (!confirm('Se sustituirán los datos de este móvil por los de la copia. ¿Continuar?')) return;
    for (const [id, du] of Object.entries(j.photos || {})) { const b = await (await fetch(du)).blob(); await photoPut(id, b); }
    S = Object.assign(blank(), j.state); save(); toast('Copia restaurada'); go('hoy', false);
  } catch (e) { toast('Ese archivo no es una copia válida'); }
}

// ---------- Arranque ----------
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
if (!S.since) S.since = today();
// adaptar datos antiguos al nuevo formato de series
S.sessions.forEach(s => { Object.entries(s.logs || {}).forEach(([id, l]) => normLog(l, id)); if (!s.items) s.items = Object.keys(s.logs || {}); });
if (S.draft && !S.draft.items) S.draft = null;
save();
document.addEventListener('gesturestart', e => e.preventDefault());
history.replaceState({ v: 'hoy' }, '');
if (S.draft && S.draft.started) { UI.wid = S.draft.workoutId; UI.wdate = S.draft.date; history.pushState({ v: 'workout' }, ''); UI.view = 'workout'; }
render();
