/* =====================================================================
   MÓDULOS POR CARRERA
   · selector de carrera con vistas rápidas, recorridos y examen propios
   · modelo masculino o femenino (pelvis, genitales, periné y mamas) y escena aparte de la placenta
   · modo disección: tocar para retirar estructuras, con deshacer
   · recorridos guiados (procedimientos y enfermedades) con rutas animadas
   · simulador de nutrición: alimento × situación clínica × fármaco
   ===================================================================== */

/* ---------------- selección de estructuras por nombre ----------------
   'sid'            todas las del identificador (las dos mitades si es par)
   'sid/Rótulo'     solo la parte con ese rótulo ('sid/-' = la que no tiene rótulo)
   'sid@L'|'sid@R'  un lado ('@*' = ambos aunque el recorrido fije un lado)
   'ins:sid'        áreas de origen/inserción de ese músculo                     */
function gruposDe(lista, lado, esc) {
  const out = [];
  if (!lista) return out;
  const e0 = esc === undefined ? (R.escena || '') : esc || '';
  for (const tk of [].concat(lista)) {
    const m = /^(ins:)?([a-z0-9_]+)(?:\/([^@]+))?(?:@([LR*]))?$/.exec(tk);
    if (!m) { console.warn('Estructura mal escrita: ' + tk); continue; }
    const ins = !!m[1], sid = m[2], lab = m[3], sd = m[4] === '*' ? '' : m[4] || lado || '';
    let n = 0, otro = 0;
    for (const g of GLIST) {
      if (g.sid !== sid || (g.esc || '') !== e0 || (g.layer === 'insercion') !== ins) continue;
      if (!sexoOk(g)) { otro++; continue; } // estructura del otro sexo: se omite sin aviso
      if (lab !== undefined && (lab === '-' ? g.label : g.label !== lab)) continue;
      if (sd && g.side && g.side !== sd) continue;
      if (!out.includes(g)) out.push(g);
      n++;
    }
    if (!n && !otro) console.warn('Sin estructuras para «' + tk + '» en la escena «' + e0 + '»');
  }
  return out;
}
const mallasDe = (gs) => { const s = new Set(); for (const g of gs) for (const m of g.meshes) s.add(m); return s; };
function cajaDe(gs) {
  const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  for (const g of gs) for (const m of g.meshes) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], m.bmin[k]); mx[k] = Math.max(mx[k], m.bmax[k]); }
  return { c: V3.lerp(mn, mx, 0.5), r: V3.dist(mn, mx) / 2 };
}
const VISTA = { ant: [0, 0.06], post: [Math.PI, 0.06], izq: [Math.PI / 2, 0.06], der: [-Math.PI / 2, 0.06], sup: [0, 1.25], inf: [0, -1.1],
  ai: [0.65, 0.18], ad: [-0.65, 0.18], pi: [2.35, 0.16], pd: [-2.35, 0.16], ais: [0.55, 0.62], ads: [-0.55, 0.62] };
const CAPA_BASE = { hueso: 1, ligamento: 1, musculo: 1, nervio: 1, arteria: 1, vena: 1, organo: 1, piel: 0.35 };

function aplicarCapas(c) {
  for (const k in LAYERS) { LAYERS[k].on = c[k] !== undefined; if (c[k] !== undefined) LAYERS[k].op = c[k]; }
  markCustom(); R.dirty = true;
}
/* Encuadra una caja dejando libres la barra superior y, si hay recorrido, la tarjeta inferior */
function encuadrar(c, r, yaw, pitch) {
  const H = Math.max(300, R.cv.clientHeight), Wc = R.cv.clientWidth, tb = $('#tourBar');
  const vis = TOUR.on && tb && !tb.classList.contains('hidden'), alLado = vis && window.innerWidth >= 900;
  const top = 112, bot = vis && !alLado ? tb.offsetHeight + 18 : 24;
  const izq = alLado ? tb.offsetWidth + 28 : 50, der = 70;
  const libreV = Math.max(150, H - top - bot), libreH = Math.max(200, Wc - izq - der), tv = Math.tan(R.cam.fov / 2);
  // distancia para que el radio quepa en el espacio libre (alto y ancho, descontando tarjeta y botones)
  const d = clamp(Math.max(r * H / (libreV * tv), r * H / (libreH * tv)) * 1.08, 2.2, 560);
  const wpp = (2 * d * tv) / H, sy = (bot - top) / 2, sx = (izq - der) / 2;
  const cp = Math.cos(pitch), fw = [-cp * Math.sin(yaw), -Math.sin(pitch), -cp * Math.cos(yaw)];
  const rr = V3.norm(V3.cross(fw, [0, 1, 0])), u = V3.cross(rr, fw);
  R.flyTo(V3.add(c, V3.add(V3.mul(u, -sy * wpp), V3.mul(rr, -sx * wpp))), d, yaw, pitch);
}

/* ---------------- paso: capas, aislar, ocultar, atenuar, marcar, corte, cámara y ruta ---------------- */
const PASO = { ocultas: [], alfas: [] };
function limpiarPaso() {
  for (const m of PASO.ocultas) m.hidden = false;
  for (const [m, a] of PASO.alfas) m.alpha = a;
  PASO.ocultas = []; PASO.alfas = [];
  R.dirty = true;
}
function aplicarPaso(p, d) {
  d = d || {};
  const v = (k) => (p[k] !== undefined ? p[k] : d[k]);
  limpiarPaso();
  const esc = v('esc') || '', lado = v('lado') || '', sx = v('sexo');
  if ((R.escena || '') !== esc) setEscena(esc, true);
  if (sx && sx !== R.sexo) setSexo(sx, true);
  aplicarCapas(v('capas') || CAPA_BASE);
  const gs = v('solo') ? gruposDe(v('solo'), lado, esc) : null, gat = gruposDe(v('atenuar'), lado, esc);
  const mk = gruposDe(p.marcar, lado, esc);
  if (gs) {
    for (const g of gs.concat(gat, mk)) LAYERS[g.layer].on = true;
    R.isolate = mallasDe(gs.concat(gat, mk));
    if (v('conPiel')) for (const m of R.meshes) if (m.layer === 'piel') R.isolate.add(m); // aislar sin perder la silueta
  } else R.isolate = null;
  for (const m of mallasDe(gruposDe(v('ocultar'), lado, esc))) if (!m.hidden) { m.hidden = true; PASO.ocultas.push(m); }
  for (const m of mallasDe(gat)) { PASO.alfas.push([m, m.alpha]); m.alpha = Math.min(m.alpha || 1, 0.2); }
  R.selected = mk.length ? mallasDe(mk) : null; R.selT = performance.now();
  const ct = v('corte');
  if (ct) {
    let cv = ct[1], inv = !!ct[2];
    if (ct[0] === 'coronal') cv += MODELO_DZ;
    if (ct[0] === 'sagital' && lado === 'R') { cv = -cv; inv = !inv; }
    Object.assign(clipState, { mode: ct[0], v: cv, inv });
  } else clipState.mode = 'none';
  applyClip();
  const vi = typeof v('vista') === 'string' ? VISTA[v('vista')] : v('vista') || [R.cam.yaw, R.cam.pitch];
  const fo = v('foco') && !p.marcar ? gruposDe(v('foco'), lado, esc) : p.foco ? gruposDe(p.foco, lado, esc) : mk.length ? mk : gs || [];
  if (p.cam) encuadrar([lado === 'R' ? -p.cam[0] : p.cam[0], p.cam[1], p.cam[2] + MODELO_DZ], p.cam[3], vi[0], vi[1]);
  else if (fo.length) { const b = cajaDe(fo); encuadrar(b.c, Math.max(b.r * (v('z') || 1.1), v('min') || 1.3), vi[0], vi[1]); }
  else if (esc) { const b = cajaDe(GLIST.filter((g) => (g.esc || '') === esc)); encuadrar(b.c, b.r * 0.85, vi[0], vi[1]); }
  else R.flyTo(R.cam.tgt, R.cam.dist, vi[0], vi[1]);
  if (p.ruta) iniciarRuta(p.ruta, lado); else pararRuta();
  R.dirty = true; updateBars();
}

/* ---------------- escenas aparte ---------------- */
const ESCENAS = { '': 'Cuerpo completo', pl: 'Placenta a término y cordón · modelo HRA' };
/* ---------------- modelo masculino / femenino ---------------- */
function setSexo(s, silencioso) {
  s = s === 'f' ? 'f' : 'm';
  if (R.sexo === s) return;
  R.sexo = s; store.set('sexo', s);
  if (SEL && !sexoOk(SEL)) select(null);
  if (R.isolate) { const ok = [...R.isolate].some((m) => !m.sexo || m.sexo === s); if (!ok) R.isolate = null; }
  R.dirty = true; renderChips(); updateBars();
  if (!silencioso) toast(s === 'f' ? 'Modelo femenino' : 'Modelo masculino');
}
function setEscena(e, sinCamara) {
  e = e || '';
  R.escena = e; R.isolate = null; select(null);
  if (e) { LAYERS.hueso.on = true; LAYERS.organo.on = true; if (LAYERS.organo.op < 0.45) LAYERS.organo.op = 1; if (LAYERS.hueso.op < 0.3) LAYERS.hueso.op = 1; }
  if (!sinCamara) encuadrarEscena();
  R.dirty = true; updateBars();
}
function encuadrarEscena(instant) {
  const gs = GLIST.filter((g) => (g.esc || '') === (R.escena || ''));
  if (!gs.length) return;
  const b = cajaDe(gs), d = fitDist(b.r * 0.92);
  if (instant) { R.cam.tgt = b.c; R.cam.dist = d; R.cam.yaw = 0.35; R.cam.pitch = 0.2; R.dirty = true; }
  else R.flyTo(b.c, d, 0.35, 0.2);
}

/* ---------------- rutas animadas (punto que recorre un trayecto 3D) ---------------- */
const RUTA = { on: false, pts: null, cum: null, L: 0, t0: 0, dur: 4000 };
function rutaPts(spec, lado) {
  const out = [];
  for (const s of [].concat(spec)) {
    const parts = typeof s === 'string' ? s.split('+').map((n) => (n.endsWith('~') ? RUTAS[n.slice(0, -1)] && RUTAS[n.slice(0, -1)].slice().reverse() : RUTAS[n])) : [s];
    for (const P of parts) {
      if (!P) { console.warn('Ruta desconocida: ' + s); continue; }
      for (const q of P) {
        const r = [lado === 'R' ? -q[0] : q[0], q[1], q[2] + MODELO_DZ], l = out[out.length - 1];
        if (!l || V3.dist(l, r) > 0.01) out.push(r);
      }
    }
  }
  return out;
}
function iniciarRuta(spec, lado) {
  const pts = rutaPts(spec, lado);
  if (pts.length < 2) { pararRuta(); return; }
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + V3.dist(pts[i - 1], pts[i]));
  Object.assign(RUTA, { on: true, pts, cum, L: cum[cum.length - 1], t0: performance.now(), dur: clamp(2200 + 1100 * Math.sqrt(cum[cum.length - 1]), 2600, 9000) });
  $('#rutaSvg').classList.remove('hidden');
}
function pararRuta() { RUTA.on = false; const s = $('#rutaSvg'); if (s) s.classList.add('hidden'); }
function rutaFrame(now) {
  if (!RUTA.on) return;
  const svg = $('#rutaSvg'), W = R.cv.clientWidth, H = R.cv.clientHeight, M = R.vp().m;
  const pr = (p) => {
    const w = M[3] * p[0] + M[7] * p[1] + M[11] * p[2] + M[15];
    if (w <= 0.01) return null;
    return [((M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12]) / w * 0.5 + 0.5) * W, (0.5 - (M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13]) / w * 0.5) * H];
  };
  const S = RUTA.pts.map(pr), txt = (a) => a.filter(Boolean).map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  let u = ((now - RUTA.t0) % (RUTA.dur + 1100)) / RUTA.dur; if (u > 1) u = 1;
  const dd = u * RUTA.L; let i = 1;
  while (i < RUTA.cum.length - 1 && RUTA.cum[i] < dd) i++;
  const f = clamp((dd - RUTA.cum[i - 1]) / (RUTA.cum[i] - RUTA.cum[i - 1] || 1), 0, 1);
  const pd = pr(V3.lerp(RUTA.pts[i - 1], RUTA.pts[i], f));
  const [l1, l2] = svg.querySelectorAll('polyline'), c = svg.querySelector('circle');
  l1.setAttribute('points', txt(S));
  l2.setAttribute('points', txt(S.slice(0, i).concat([pd])));
  if (pd) { c.setAttribute('cx', pd[0].toFixed(1)); c.setAttribute('cy', pd[1].toFixed(1)); c.style.display = ''; } else c.style.display = 'none';
}

/* ---------------- recorridos guiados ---------------- */
const TOUR = { on: false, def: null, i: 0, prev: null };
function guardarEstado() {
  const cap = {}; for (const k in LAYERS) cap[k] = [LAYERS[k].on, LAYERS[k].op];
  return { cap, preset: curPreset, iso: R.isolate, clip: Object.assign({}, clipState), esc: R.escena || '', sexo: R.sexo, cam: { tgt: R.cam.tgt.slice(), dist: R.cam.dist, yaw: R.cam.yaw, pitch: R.cam.pitch } };
}
function restaurarEstado(s) {
  if (!s) return;
  for (const k in s.cap) { LAYERS[k].on = s.cap[k][0]; LAYERS[k].op = s.cap[k][1]; }
  if ((R.escena || '') !== s.esc) setEscena(s.esc, true);
  if (s.sexo && s.sexo !== R.sexo) setSexo(s.sexo, true);
  R.isolate = s.iso; Object.assign(clipState, s.clip); applyClip();
  curPreset = s.preset; renderChips();
  R.flyTo(s.cam.tgt, s.cam.dist, s.cam.yaw, s.cam.pitch);
  R.dirty = true; updateBars();
}
function tourStart(def) {
  if (!def || !def.pasos || !def.pasos.length) return;
  if (QUIZ.on) quizStop();
  closePanel(); select(null);
  if (!TOUR.on) TOUR.prev = guardarEstado();
  FOCO.on = false; renderChips();
  TOUR.on = true; TOUR.def = def; TOUR.i = 0;
  $('#v-atlas').classList.add('touring');
  pintarTour();
  aplicarPaso(def.pasos[0], def);
}
function tourIr(i) {
  const n = TOUR.def.pasos.length;
  if (i >= n) { tourStop(); return; }
  TOUR.i = clamp(i, 0, n - 1);
  select(null); pintarTour();
  aplicarPaso(TOUR.def.pasos[TOUR.i], TOUR.def);
}
function tourStop(sinRestaurar) {
  if (!TOUR.on) return;
  TOUR.on = false; limpiarPaso(); pararRuta();
  $('#tourBar').classList.add('hidden'); $('#v-atlas').classList.remove('touring');
  select(null);
  if (!sinRestaurar) restaurarEstado(TOUR.prev);
  TOUR.prev = null; updateBars();
}
function pintarTour() {
  const d = TOUR.def, p = d.pasos[TOUR.i], n = d.pasos.length, b = $('#tourBar');
  b.innerHTML = '<div class="tb-h"><div><span class="k">' + esc(d.cat || 'Recorrido') + '</span><b>' + esc(d.t) + '</b></div><button class="tb-x" id="tbM" aria-label="Minimizar texto" title="Minimizar o mostrar el texto"><svg viewBox="0 0 24 24"><path d="' + (TOUR.min ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6') + '"/></svg></button><button class="tb-x" id="tbX" aria-label="Cerrar recorrido"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<div class="tb-pr"><i style="width:' + Math.round(((TOUR.i + 1) / n) * 100) + '%"></i></div>' +
    '<div class="tb-t">' + (p.t ? '<h5>' + esc(p.t) + '</h5>' : '') + (p.x || '') + (p.boton ? '<button class="btn pri" id="tbB" style="width:100%;margin-top:4px">' + esc(p.boton[0]) + '</button>' : '') + '</div>' +
    '<div class="tb-r"><button id="tbP"' + (TOUR.i ? '' : ' disabled style="opacity:.4"') + '>‹ Anterior</button><span>' + (TOUR.i + 1) + ' / ' + n + '</span><button class="pri" id="tbN">' + (TOUR.i === n - 1 ? 'Terminar' : 'Siguiente ›') + '</button></div>';
  b.classList.remove('hidden'); b.classList.toggle('min', !!TOUR.min);
  $('.tb-t', b).scrollTop = 0;
  $('#tbM').onclick = () => { TOUR.min = !TOUR.min; pintarTour(); };
  $('#tbX').onclick = () => tourStop();
  $('#tbP').onclick = () => tourIr(TOUR.i - 1);
  $('#tbN').onclick = () => tourIr(TOUR.i + 1);
  if (p.boton) $('#tbB').onclick = p.boton[1];
}

/* ---------------- vistas rápidas de cada carrera ---------------- */
const FOCO = { on: false, i: -1 };
function aplicarFoco(i) {
  const f = carActual().focos[i];
  if (!f) return;
  if (TOUR.on) tourStop(true);
  if (QUIZ.on) quizStop();
  closePanel(); select(null);
  aplicarPaso(f, {});
  FOCO.on = true; FOCO.i = i;
  renderChips(); updateBars();
}
function focoSalir() {
  if (!FOCO.on) return;
  FOCO.on = false; limpiarPaso(); pararRuta();
  renderChips();
  R.isolate = null; clipState.mode = 'none'; applyClip(); updateBars();
}

/* ---------------- modo disección ---------------- */
const DIS = { on: false, pila: [] };
function disecarEntrar() {
  if (QUIZ.on) quizStop();
  DIS.on = true; select(null);
  $('#bDis').classList.add('on'); closePanel();
  toast('Disección: toca una estructura para retirarla');
  updateBars();
}
function disecarSalir() { DIS.on = false; const b = $('#bDis'); if (b) b.classList.remove('on'); updateBars(); }
function disecarTap(g) {
  if (!DIS.on) return false;
  if (!g) return true;
  for (const m of g.meshes) m.hidden = true;
  HIDDEN.add(g); DIS.pila.push(g);
  R.dirty = true; toast('Retirado: ' + gFull(g)); updateBars();
  return true;
}
function disecarDeshacer() {
  const g = DIS.pila.pop();
  if (!g) return;
  for (const m of g.meshes) m.hidden = false;
  HIDDEN.delete(g); R.dirty = true; toast('Repuesto: ' + gFull(g)); updateBars();
}
let toastT = 0;
function toast(t) {
  const e = $('#toast'); if (!e) return;
  e.textContent = t; e.classList.add('on'); clearTimeout(toastT);
  toastT = setTimeout(() => e.classList.remove('on'), 1900);
}
function updateBarsExtra() {
  const n = DIS.pila.length;
  $('#disBar').classList.toggle('hidden', !DIS.on);
  $('#disTxt').textContent = n ? 'Disección · ' + n + ' retirada' + (n === 1 ? '' : 's') : 'Disección: toca para retirar';
  $('#disUndo').classList.toggle('hidden', !n);
  if (DIS.on) $('#hiddenBar').classList.add('hidden');
  const e = R.escena || '';
  $('#escBar').classList.toggle('hidden', !e);
  $('#escTxt').textContent = ESCENAS[e] || '';
  if (TOUR.on || FOCO.on) $('#isoBar').classList.add('hidden');
}
function resetExtra() {
  tourStop(true); focoSalir(); limpiarPaso(); pararRuta(); DIS.pila = [];
}

/* ---------------- carreras ---------------- */
let CAR_ID = '';
const carActual = () => CARRERAS.find((c) => c.id === CAR_ID) || CARRERAS[0];
let EXAMEN_CAR = new Set();
function elegirCarrera(id, sinGuardar) {
  CAR_ID = id; if (!sinGuardar) store.set('carrera', id);
  const c = carActual();
  EXAMEN_CAR = new Set();
  for (const f of c.focos) for (const t of [].concat(f.solo || [], f.marcar || [])) EXAMEN_CAR.add(t.replace(/^ins:/, '').split(/[/@]/)[0]);
  for (const s of c.examen || []) EXAMEN_CAR.add(s);
  QUIZ.layer = id ? 'car' : QUIZ.layer === 'car' ? 'all' : QUIZ.layer;
  renderChips();
  if (typeof herrSeguirCarrera === 'function') herrSeguirCarrera(id);
}
/* Barra superior: carrera (con sus vistas apiladas), vista activa y sistema de capas */
function renderChips() {
  const P = $('#presets'); if (!P) return;
  const c = carActual(), f = FOCO.on ? c.focos[FOCO.i] : null;
  let h = '<button class="chip car" id="chCar" aria-label="Vistas de ' + esc(c.n) + '">' + ico(c.ico) + esc(c.corto || c.n) + (f ? '' : ' · ' + c.focos.length + ' vistas') + ico('chev', 'dd') + '</button>';
  if (f) h += '<span class="chip vis"><span id="chVis" style="max-width:150px;overflow:hidden;text-overflow:ellipsis">' + esc(f.n) + '</span><button class="x" id="chVisX" aria-label="Quitar vista">' + ico('x') + '</button></span>';
  h += '<button class="chip sx" id="chSexo" aria-label="Cambiar entre modelo masculino y femenino" title="Modelo masculino o femenino">' + (R && R.sexo === 'f' ? 'Femenino' : 'Masculino') + '</button>';
  h += '<button class="chip' + (curPreset && !f ? ' on' : '') + '" id="chSis">' + ico('capas') + (curPreset && !f ? esc(curPreset) : 'Sistemas') + ico('chev', 'dd') + '</button>';
  P.innerHTML = h;
  $('#chCar').onclick = () => togglePanel('vistas');
  $('#chSis').onclick = () => togglePanel('sistemas');
  $('#chSexo').onclick = () => setSexo(R.sexo === 'f' ? 'm' : 'f');
  if (f) { $('#chVis').onclick = () => togglePanel('vistas'); $('#chVisX').onclick = (e) => { e.stopPropagation(); focoSalir(); }; }
}
function renderPanelExtra(k) {
  if (k === 'carrera') renderCarreraPanel();
  if (k === 'aprende') renderAprende();
  if (k === 'nutri') renderNutri();
  if (k === 'vistas') renderVistasPanel();
  if (k === 'sistemas') renderSistemasPanel();
}
/* Menú de la carrera: sus vistas y cortes agrupados por región */
function renderVistasPanel() {
  const p = $('#panel'), c = carActual();
  let h = '<div class="psel"><span class="ci">' + ico(c.ico) + '</span><select id="vsCar" aria-label="Carrera">' +
    CARRERAS.map((x) => '<option value="' + x.id + '"' + (x.id === c.id ? ' selected' : '') + '>' + esc(x.n) + '</option>').join('') + '</select></div>';
  h += '<h4>Vistas y cortes</h4>';
  for (const [rk, rn] of REG_ORDEN) {
    const items = c.focos.map((fo, i) => [fo, i]).filter(([fo]) => fo.reg === rk);
    if (!items.length) continue;
    h += '<div class="cat2">' + esc(rn) + '</div><div class="vlist">' + items.map(([fo, i]) => '<button class="vb' + (FOCO.on && FOCO.i === i ? ' on' : '') + '" data-f="' + i + '">' + esc(fo.n) +
      '<small>' + (fo.esc ? 'modelo aparte' : fo.sexo ? (fo.sexo === 'f' ? 'modelo femenino' : 'modelo masculino') : fo.corte ? 'en corte' : '') + '</small></button>').join('') + '</div>';
  }
  if (FOCO.on) h += '<button class="btn" id="vsOff" style="width:100%;margin-top:10px">Quitar la vista</button>';
  h += '<p class="note">Cada vista aísla la zona, aplica el corte y encuadra la cámara. Los recorridos guiados están en <b>Aprende</b>.</p><button class="lnk" id="vsTodas">Ver la descripción de cada carrera</button>';
  p.innerHTML = h;
  $('#vsCar', p).onchange = (e) => { focoSalir(); elegirCarrera(e.target.value); renderVistasPanel(); };
  $$('[data-f]', p).forEach((b) => (b.onclick = () => aplicarFoco(+b.dataset.f)));
  if ($('#vsOff', p)) $('#vsOff', p).onclick = () => { focoSalir(); closePanel(); };
  $('#vsTodas', p).onclick = () => renderCarreraPanel();
}
function renderSistemasPanel() {
  const p = $('#panel');
  p.innerHTML = '<h4>Sistemas</h4><div class="pgrid">' + Object.keys(PRESETS).map((k) => '<button class="btn' + (k === curPreset && !FOCO.on ? ' on' : '') + '" data-p="' + esc(k) + '">' + esc(k) + '</button>').join('') + '</div>' +
    '<p class="note">Muestra solo las capas de ese sistema. Para ajustar cada capa, su transparencia o un corte, usa <b>Capas</b>.</p><button class="btn" id="siCap" style="width:100%">Abrir Capas</button>';
  $$('[data-p]', p).forEach((b) => (b.onclick = () => { applyPreset(b.dataset.p); renderSistemasPanel(); }));
  $('#siCap', p).onclick = () => togglePanel('layers');
}
function renderCarreraPanel() {
  const p = $('#panel');
  p.innerHTML = '<h4>¿Qué estudias?</h4><p class="note" style="margin-top:0">Cada carrera trae sus vistas y cortes (botón de arriba a la izquierda), recorridos guiados, examen y herramientas propias. Puedes cambiarla cuando quieras.</p><div class="carlist">' +
    CARRERAS.map((c) => '<button data-c="' + c.id + '" class="' + (c.id === carActual().id ? 'on' : '') + '"><span class="ci">' + ico(c.ico) + '</span><span><b>' + esc(c.n) + '</b><small>' + esc(c.d) + '</small></span></button>').join('') + '</div>';
  $$('[data-c]', p).forEach((b) => (b.onclick = () => { elegirCarrera(b.dataset.c); togglePanel('aprende'); }));
}
function itemTour(t) {
  return '<button class="tl" data-t="' + t.id + '"><b>' + esc(t.t) + '</b><small>' + esc(t.cat) + ' · ' + t.pasos.length + ' pasos' + (t.esc ? ' · modelo aparte' : t.sexo ? (t.sexo === 'f' ? ' · modelo femenino' : ' · modelo masculino') : '') + '</small></button>';
}
function renderAprende() {
  const p = $('#panel'), c = carActual();
  const mios = RECORRIDOS.filter((t) => t.car.includes(c.id));
  let h = '<h4>Recorridos · ' + esc(c.n) + '</h4>';
  h += mios.length ? mios.map(itemTour).join('') : '<p class="note">Elige una carrera para ver sus recorridos.</p>';
  h += '<button class="tl nut" id="apNut"><b>Simulador de nutrición</b><small>Alimento × situación clínica × fármaco, paso a paso</small></button>';
  h += '<button class="tl dis" id="apDis"><b>Modo disección</b><small>Toca para retirar capas y estructuras; deshacer cuando quieras</small></button>';
  const cats = {};
  for (const t of RECORRIDOS) if (!mios.includes(t)) (cats[t.cat] = cats[t.cat] || []).push(t);
  h += '<details class="todos"><summary>Recorridos de otras carreras (' + (RECORRIDOS.length - mios.length) + ')</summary>' +
    Object.keys(cats).map((k) => '<div class="cat2">' + esc(k) + '</div>' + cats[k].map(itemTour).join('')).join('') + '</details>';
  h += '<p class="note">Durante un recorrido puedes girar, hacer zoom, tocar estructuras para ver su ficha y activar la disección.</p>';
  p.innerHTML = h;
  $$('[data-t]', p).forEach((b) => (b.onclick = () => tourStart(RECORRIDOS.find((t) => t.id === b.dataset.t))));
  $('#apNut').onclick = () => togglePanel('nutri');
  $('#apDis').onclick = () => { closePanel(); disecarEntrar(); };
}
function prepQuizCarrera() {
  const ce = carActual().escExamen, cs = carActual().sexoExamen;
  if (ce !== undefined && (R.escena || '') !== ce) setEscena(ce, true);
  if (cs && cs !== R.sexo) setSexo(cs, true);
  const gs = GLIST.filter((g) => EXAMEN_CAR.has(g.sid) && (g.esc || '') === (R.escena || '') && sexoOk(g) && g.layer !== 'insercion');
  for (const g of gs) { LAYERS[g.layer].on = true; if (LAYERS[g.layer].op < 0.45) LAYERS[g.layer].op = 1; }
  R.isolate = gs.length ? mallasDe(gs) : null; R.dirty = true;
}
function enPoolCarrera(g) { return EXAMEN_CAR.has(g.sid) && g.layer !== 'insercion'; }
function opcionQuizCarrera() { const c = carActual(); return CAR_ID ? '<option value="car"' + (QUIZ.layer === 'car' ? ' selected' : '') + '>' + esc(c.n) + '</option>' : ''; }

/* ---------------- arranque ---------------- */
function initCarreras() {
  $('#bAprende').onclick = () => togglePanel('aprende');
  $('#bDis').onclick = () => (DIS.on ? disecarSalir() : disecarEntrar());
  $('#disUndo').onclick = disecarDeshacer;
  $('#disOff').onclick = disecarSalir;
  $('#escOff').onclick = () => { if (TOUR.on) tourStop(true); focoSalir(); setEscena(''); resetView(); };
  const id = store.get('carrera', '');
  elegirCarrera(CARRERAS.some((c) => c.id === id) ? id : 'medicina', true);
  if (!id) setTimeout(() => { if (!QUIZ.on && !TOUR.on) togglePanel('carrera'); }, 700);
}
