/* =====================================================================
   HERRAMIENTAS · núcleo (registro, formularios, listas, motor de escalas)
   ===================================================================== */
const TOOLS = [];
const TOOL_VIEWS = {
  calc: { el: 'v-calc', t: 'Calculadoras', s: 'Cálculos clínicos al instante', ph: 'Buscar calculadora…', ic: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M8 18h2M12 18h2M16 11v7"/>' },
  scores: { el: 'v-scores', t: 'Escalas', s: 'Puntuaciones y criterios clínicos', ph: 'Buscar escala…', ic: '<path d="M4 19V9M10 19V5M16 19v-7M21 19H3"/>' },
  ref: { el: 'v-ref', t: 'Guías', s: 'Urgencias, referencias y notas', ph: 'Buscar guía…', ic: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>' },
};
const TOOL_DISC = '<div class="disc">Herramienta de apoyo al estudio y la práctica supervisada. No sustituye el juicio clínico ni los protocolos de tu centro: verifica siempre dosis, unidades y resultados.</div>';
let TOOL_CUR = null;
let TOOL_CLEAN = null;
let TOOL_IGNORE_POP = false;

function addTool(o) { TOOLS.push(o); }

/* ---------- lectura y formato ---------- */
function nf(x, d = 1) {
  if (x == null || !isFinite(x)) return '—';
  return Number(x).toLocaleString('es', { maximumFractionDigits: d });
}
function gv(id) {
  const e = document.getElementById(id);
  if (!e) return NaN;
  const s = String(e.value).replace(',', '.').trim();
  return s === '' ? NaN : Number(s);
}
function gs(id) {
  const e = document.getElementById(id);
  if (!e) return '';
  return e.classList.contains('seg') ? e.dataset.val : e.value;
}
const okN = (...xs) => xs.every((x) => isFinite(x));
const pos = (...xs) => xs.every((x) => isFinite(x) && x > 0);
function out(h) { const o = document.getElementById('out'); if (o) o.innerHTML = h; }

/* ---------- constructores de formulario ---------- */
function fIn(id, lbl, unit, o = {}) {
  return '<div class="f"><label for="' + id + '">' + lbl + '</label><div class="in"><input id="' + id + '" type="number" inputmode="decimal" step="any"' +
    (o.ph != null ? ' placeholder="' + o.ph + '"' : '') + (o.v != null ? ' value="' + o.v + '"' : '') + (o.p ? ' data-p="' + o.p + '"' : '') +
    '>' + (unit ? '<span>' + unit + '</span>' : '') + '</div></div>';
}
function fDate(id, lbl) {
  return '<div class="f"><label for="' + id + '">' + lbl + '</label><div class="in"><input id="' + id + '" type="date"></div></div>';
}
function fSel(id, lbl, opts, def) {
  return '<div class="f"><label for="' + id + '">' + lbl + '</label><div class="in"><select id="' + id + '">' +
    opts.map(([v, t]) => '<option value="' + v + '"' + (String(v) === String(def) ? ' selected' : '') + '>' + t + '</option>').join('') + '</select></div></div>';
}
function fSeg(id, lbl, opts, def, p) {
  return '<div class="f">' + (lbl ? '<label>' + lbl + '</label>' : '') + '<div class="seg" id="' + id + '" data-val="' + def + '"' + (p ? ' data-p="' + p + '"' : '') + '>' +
    opts.map(([v, t]) => '<button type="button" data-v="' + v + '"' + (String(v) === String(def) ? ' class="on"' : '') + '>' + t + '</button>').join('') + '</div></div>';
}
function setSeg(sg, v) {
  sg.dataset.val = v;
  sg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === String(v)));
}
const SEXO = (lbl = 'Sexo') => fSeg('sexo', lbl, [['M', 'Hombre'], ['F', 'Mujer']], 'M', 'sexo');

/* Datos del «paciente actual» (peso, talla, edad, sexo) compartidos entre herramientas */
function bindLive(body, fn) {
  const pt = store.get('pt', {});
  body.querySelectorAll('[data-p]').forEach((e) => {
    const k = e.dataset.p;
    if (pt[k] == null || pt[k] === '') return;
    if (e.classList.contains('seg')) setSeg(e, pt[k]);
    else if (e.value === '') e.value = pt[k];
  });
  const run = () => { try { fn(); } catch (err) { console.error(err); } };
  const save = (e) => {
    const k = e.dataset.p; if (!k) return;
    const p = store.get('pt', {});
    p[k] = e.classList.contains('seg') ? e.dataset.val : e.value;
    store.set('pt', p);
  };
  body.addEventListener('input', (ev) => { if (ev.target.dataset && ev.target.dataset.p) save(ev.target); run(); });
  body.addEventListener('change', run);
  body.querySelectorAll('.seg').forEach((sg) => sg.addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    setSeg(sg, b.dataset.v); if (sg.dataset.p) save(sg); run();
  }));
  run();
}

/* ---------- caja de resultado ---------- */
function resBox(o) {
  let h = '<div class="res">';
  if (o.lbl) h += '<div class="lbl">' + o.lbl + '</div>';
  if (o.big != null) h += '<div class="big">' + o.big + (o.unit ? ' <small class="u">' + o.unit + '</small>' : '') + '</div>';
  if (o.pill) h += '<span class="pill ' + o.pill[0] + '">' + o.pill[1] + '</span>';
  if (o.sub) h += '<div class="sub">' + o.sub + '</div>';
  if (o.kv && o.kv.length) h += '<div class="kv">' + o.kv.map(([k, v]) => '<span>' + k + '</span><span>' + v + '</span>').join('') + '</div>';
  if (o.list && o.list.length) h += '<ul class="rl">' + o.list.map((x) => '<li>' + x + '</li>').join('') + '</ul>';
  return h + '</div>';
}
const EMPTY = (t) => resBox({ lbl: 'Resultado', sub: t || 'Completa los datos para calcular.' });

/* ---------- tablas y cajas de referencia ---------- */
function tbl(head, rows) {
  return '<div class="tw"><table class="t"><thead><tr>' + head.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' +
    rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
}
function boxH(title, items) {
  return '<div class="box"><h4>' + title + '</h4>' + (Array.isArray(items) ? '<ul>' + items.map((x) => '<li>' + x + '</li>').join('') + '</ul>' : '<p>' + items + '</p>') + '</div>';
}

/* ---------- motor genérico de escalas ----------
   o.q: elementos en orden: { t, p, h } casilla  |  { g, o: [[texto, puntos], ...], d } elección única
   o.res(suma, st) → opciones de resBox (st.done, st.pts[i], st.chk[i], st.sel[i]) */
function scoreTool(o) {
  return (body) => {
    let h = '<div id="out" class="stk"></div>';
    o.q.forEach((q, i) => {
      if (q.g) {
        h += '<div class="sel"><b>' + q.g + '</b><div class="opts2" data-g="' + i + '">' +
          q.o.map(([t, p], j) => '<button type="button" data-j="' + j + '"' + (q.d === j ? ' class="on"' : '') + '><span>' + t + '</span><em>' + fmtPts(p) + '</em></button>').join('') + '</div></div>';
      } else {
        h += '<div class="item" data-i="' + i + '"><div class="ck">✓</div><div class="tx">' + q.t + (q.h ? '<div class="hint2">' + q.h + '</div>' : '') + '</div><div class="pt">' + fmtPts(q.p) + '</div></div>';
      }
    });
    h += '<button type="button" class="btn" id="scReset" style="width:100%;margin-top:6px">Reiniciar</button>';
    if (o.note) h += '<div class="note">' + o.note + '</div>';
    body.innerHTML = h;
    const chk = o.q.map(() => false);
    const sel = o.q.map((q) => (q.g && q.d != null ? q.d : null));
    const calc = () => {
      let sum = 0, miss = 0;
      const pts = o.q.map((q, i) => {
        if (q.g) { if (sel[i] == null) { miss++; return 0; } return q.o[sel[i]][1]; }
        return chk[i] ? q.p : 0;
      });
      pts.forEach((p) => (sum += p));
      sum = Math.round(sum * 10) / 10;
      const st = { done: miss === 0, miss, pts, chk, sel };
      const r = o.res(sum, st) || {};
      if (!st.done && !r.keep) {
        out(resBox({ lbl: o.lbl || 'Puntuación', big: nf(sum), sub: 'Faltan ' + miss + ' apartado' + (miss > 1 ? 's' : '') + ' por responder.', pill: ['info', 'Incompleto'] }));
      } else out(resBox(Object.assign({ lbl: o.lbl || 'Puntuación', big: nf(sum) }, r)));
    };
    body.querySelectorAll('.item').forEach((el) => (el.onclick = () => {
      const i = +el.dataset.i; chk[i] = !chk[i]; el.classList.toggle('on', chk[i]); calc();
    }));
    body.querySelectorAll('.opts2').forEach((g) => (g.onclick = (ev) => {
      const b = ev.target.closest('button'); if (!b) return;
      const i = +g.dataset.g; sel[i] = +b.dataset.j;
      g.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); calc();
    }));
    body.querySelector('#scReset').onclick = () => {
      o.q.forEach((q, i) => { chk[i] = false; sel[i] = q.g && q.d != null ? q.d : null; });
      body.querySelectorAll('.item').forEach((el) => el.classList.remove('on'));
      body.querySelectorAll('.opts2').forEach((g) => g.querySelectorAll('button').forEach((x) => x.classList.toggle('on', o.q[+g.dataset.g].d === +x.dataset.j)));
      calc(); body.scrollTop = 0;
    };
    calc();
  };
}
function fmtPts(p) { return (p > 0 ? '+' : '') + String(p).replace('.', ','); }

/* ---------- listas por carrera, apertura y favoritos ---------- */
const HERR = { car: '' };
const herrCar = () => HERR.car || store.get('carrera', '') || 'medicina';
const deCarrera = (t, c) => c === 'todas' || !t.car || t.car.includes('*') || t.car.includes(c);
function herrSeguirCarrera(id) {
  if (!id || HERR.car === id) return;
  HERR.car = id;
  Object.keys(TOOL_VIEWS).forEach((k) => { const el = document.getElementById(TOOL_VIEWS[k].el), sl = el && el.querySelector('.carsel select'); if (sl) sl.value = id; fillToolList(k); });
}
function setupToolList(cat) {
  const V = TOOL_VIEWS[cat];
  const el = document.getElementById(V.el);
  const cars = typeof CARRERAS !== 'undefined' ? CARRERAS : [];
  el.innerHTML = '<div class="ph"><div class="logo"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + V.ic + '</svg></div><div><h1>' + V.t + '</h1><p>' + V.s + '</p></div><button class="tema" type="button" aria-label="Cambiar tema"></button></div>' +
    '<div class="carsel">' + ico('lente') + '<label for="cs-' + cat + '">Carrera</label><select id="cs-' + cat + '">' +
    cars.map((c) => '<option value="' + c.id + '">' + esc(c.n) + '</option>').join('') + '<option value="todas">Todas las carreras</option></select><span class="n"></span></div>' +
    '<div class="lsearch"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" placeholder="' + V.ph + '" autocomplete="off"></div>' +
    '<div class="tlist"></div>' + TOOL_DISC;
  const sl = el.querySelector('.carsel select');
  sl.value = herrCar();
  sl.onchange = () => { HERR.car = sl.value; Object.keys(TOOL_VIEWS).forEach((k) => { const o = document.getElementById(TOOL_VIEWS[k].el).querySelector('.carsel select'); if (o) o.value = sl.value; fillToolList(k); }); };
  el.querySelector('.lsearch input').oninput = () => fillToolList(cat);
  fillToolList(cat);
  if (typeof pintarBotonesTema === 'function') pintarBotonesTema();
}
function iconoHerr(t) { return ico(t.ico || 'libro'); }
function fillToolList(cat) {
  const el = document.getElementById(TOOL_VIEWS[cat].el);
  const box = el.querySelector('.tlist'); if (!box) return;
  const q = normTxt(el.querySelector('.lsearch input').value.trim());
  const favs = store.get('favs', []);
  const car = el.querySelector('.carsel select').value || herrCar();
  const cars = typeof CARRERAS !== 'undefined' ? CARRERAS : [];
  const cv = el.querySelector('.carsel>svg'), cc = cars.find((c) => c.id === car);
  if (cv) cv.outerHTML = ico(cc ? cc.ico : 'lista');
  const todas = TOOLS.filter((t) => t.cat === cat);
  const list = todas.filter((t) => deCarrera(t, car));
  el.querySelector('.carsel .n').innerHTML = '<b>' + list.length + '</b><span>' + (list.length === 1 ? ' herramienta' : ' herramientas') + '</span>';
  const card = (t) => '<button class="card" data-t="' + t.id + '">' + (favs.includes(t.id) ? '<span class="st">★</span>' : '') +
    '<span class="ic">' + iconoHerr(t) + '</span><b>' + t.n + '</b><small>' + t.d + '</small></button>';
  let h = '';
  if (q) {
    // la búsqueda recorre todas las carreras
    const r = todas.filter((t) => normTxt(t.n + ' ' + t.d + ' ' + t.sec + ' ' + (t.k || '')).includes(q));
    h = r.length ? '<div class="cards">' + r.map(card).join('') + '</div>' : '<p class="note">Sin resultados para esa búsqueda.</p>';
  } else {
    const fl = todas.filter((t) => favs.includes(t.id));
    if (fl.length) h += '<div class="cat">★ Favoritos</div><div class="cards">' + fl.map(card).join('') + '</div>';
    // primero las secciones propias de la carrera (donde aparece antes en la lista de la herramienta)
    const rk = (t) => (car === 'todas' || !t.car || t.car.includes('*') ? 99 : Math.max(0, t.car.indexOf(car)));
    const rs = {};
    for (const t of list) rs[t.sec] = Math.min(rs[t.sec] == null ? 99 : rs[t.sec], rk(t));
    const secs = [...new Set(list.map((t) => t.sec))].map((x, i) => [x, i]).sort((p, q) => rs[p[0]] - rs[q[0]] || p[1] - q[1]).map((x) => x[0]);
    secs.forEach((sc) => {
      const ts = list.filter((t) => t.sec === sc).map((t, i) => [t, i]).sort((p, q) => rk(p[0]) - rk(q[0]) || p[1] - q[1]).map((x) => x[0]);
      h += '<div class="cat">' + sc + '</div><div class="cards">' + ts.map(card).join('') + '</div>';
    });
    if (!list.length) h += '<p class="note">Esta carrera aún no tiene herramientas en esta sección. Elige «Todas las carreras» para verlas todas.</p>';
  }
  box.innerHTML = h;
  box.querySelectorAll('.card').forEach((b) => (b.onclick = () => openTool(b.dataset.t)));
}
function openTool(id, push = true) {
  const t = TOOLS.find((x) => x.id === id);
  if (!t) return;
  if (TOOL_CLEAN) { try { TOOL_CLEAN(); } catch (e) { /* */ } TOOL_CLEAN = null; }
  TOOL_CUR = t;
  $('#toolTitle').textContent = t.n;
  updFav();
  // cuerpo nuevo en cada apertura: así no se acumulan listeners de herramientas anteriores
  const old = $('#toolBody');
  const body = old.cloneNode(false);
  old.replaceWith(body);
  const r = t.render(body);
  if (typeof r === 'function') TOOL_CLEAN = r;
  if (!t.noDisc) body.insertAdjacentHTML('beforeend', TOOL_DISC);
  $('#tool').classList.remove('hidden');
  if (push) { try { history.pushState({ tool: id }, ''); } catch (e) { /* file:// sin historial */ } }
}
function closeTool(fromPop) {
  const tp = document.getElementById('tool');
  if (!tp || tp.classList.contains('hidden')) return;
  if (TOOL_CLEAN) { try { TOOL_CLEAN(); } catch (e) { /* */ } TOOL_CLEAN = null; }
  tp.classList.add('hidden');
  TOOL_CUR = null;
  Object.keys(TOOL_VIEWS).forEach(fillToolList);
  if (!fromPop) { try { if (history.state && history.state.tool) { TOOL_IGNORE_POP = true; history.back(); } } catch (e) { /* */ } }
}
function updFav() {
  const favs = store.get('favs', []);
  const on = TOOL_CUR && favs.includes(TOOL_CUR.id);
  const b = $('#toolFav');
  b.textContent = on ? '★' : '☆';
  b.classList.toggle('on', !!on);
}
function initTools() {
  Object.keys(TOOL_VIEWS).forEach(setupToolList);
  $('#toolBack').onclick = () => closeTool(false);
  $('#toolFav').onclick = () => {
    if (!TOOL_CUR) return;
    let favs = store.get('favs', []);
    favs = favs.includes(TOOL_CUR.id) ? favs.filter((x) => x !== TOOL_CUR.id) : favs.concat(TOOL_CUR.id);
    store.set('favs', favs);
    updFav();
  };
  window.addEventListener('popstate', () => {
    if (TOOL_IGNORE_POP) { TOOL_IGNORE_POP = false; return; }
    if (typeof LB !== 'undefined' && LB.open) return; // el «atrás» cierra primero el visor de fotos
    closeTool(true);
  });
}
