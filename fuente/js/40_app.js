/* =====================================================================
   APLICACIÓN: atlas 3D interactivo, búsqueda, examen y navegación
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const normTxt = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const store = {
  get(k, d) { try { const v = localStorage.getItem('medatlas.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('medatlas.' + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } },
};
const FIELD_LBL = {
  d: 'Descripción', f: 'Función', o: 'Origen', i: 'Inserción', inv: 'Inervación', a: 'Acción', irr: 'Irrigación',
  art: 'Articulaciones', or: 'Origen', rec: 'Trayecto', m: 'Motor', s: 'Sensitivo', r: 'Ramas principales', t: 'Territorio',
  dr: 'Drena', des: 'Desemboca en', rel: 'Relaciones', ex: 'Exploración', c: 'Clínica',
};
const FIELD_ORDER = ['d', 'or', 'o', 'i', 'rec', 'inv', 'a', 'm', 's', 'r', 't', 'dr', 'des', 'f', 'art', 'irr', 'rel', 'ex', 'c'];
const SIDE_TXT = { L: 'Izquierdo', R: 'Derecho', '': '' };

let R = null;
const GROUPS = new Map();
let GLIST = [];
let SEL = null;
const HIDDEN = new Set();

function groupKey(m) { return m.sid + '|' + m.side + '|' + (m.label || '') + (m.esc ? '|' + m.esc : ''); }
function gName(g) { const I = INFO[g.sid]; return g.label || (I ? I.n : g.sid); }
/* sexo del modelo: 'm' o 'f'; un grupo sin sexo existe en ambos */
const sexoOk = (g) => !g.sexo || g.sexo === (R.sexo || 'm');
function gFull(g) { return gName(g) + (g.side ? ' (' + SIDE_TXT[g.side].toLowerCase() + ')' : ''); }

/* ---------------- Inicio del atlas ---------------- */
async function initAtlas() {
  const cv = $('#gl');
  try { R = new Renderer(cv); }
  catch (e) { $('#loading').innerHTML = '<p style="padding:24px;text-align:center">No se pudo iniciar el visor 3D (WebGL).<br>' + esc(e.message) + '<br><br>Las calculadoras y guías siguen disponibles en las pestañas inferiores.</p>'; return; }
  const t0 = performance.now();
  const builders = [buildBones, typeof buildMuscles === 'function' && buildMuscles, typeof buildNerves === 'function' && buildNerves,
    typeof buildVessels === 'function' && buildVessels, typeof buildOrgans === 'function' && buildOrgans, typeof buildSkin === 'function' && buildSkin];
  let real = false;
  try {
    const ms = await cargarModeloReal((f) => { const p = $('#loading p'); if (p) p.textContent = 'Cargando modelo anatómico… ' + Math.round(f * 100) + ' %'; });
    real = true; console.log('Modelo real reconstruido en ' + ms + ' ms');
  } catch (e) { console.error('Modelo real no disponible; se usa el procedural', e); MODEL.meshes.length = 0; }
  if (!real) for (const b of builders) if (b) { try { b(); } catch (e) { console.error(e); } }
  const tb = performance.now();
  let aoMs = 0;
  for (const m of MODEL.meshes) assignMaterial(m);
  if (!real) try { aoMs = bakeAO(MODEL.meshes); } catch (e) { console.error(e); }
  // ordenar por aspecto para dibujar por lotes
  const looks = new Map(), LK = Object.keys(LAYERS);
  for (const m of MODEL.meshes) { const k = m.layer + '|' + m.mat + '|' + m.color.join() + '|' + (m.stripe || 0); if (!looks.has(k)) looks.set(k, looks.size + 1); m.look = looks.get(k); }
  MODEL.meshes.sort((a, b) => LK.indexOf(a.layer) - LK.indexOf(b.layer) || a.look - b.look);
  for (const m of MODEL.meshes) {
    R.addMesh(m);
    const k = groupKey(m);
    let g = GROUPS.get(k);
    if (!g) { g = { key: k, sid: m.sid, side: m.side, label: m.label, layer: m.layer, esc: m.esc || '', meshes: [] }; GROUPS.set(k, g); }
    g.meshes.push(m);
  }
  R.flush();
  for (const g of GROUPS.values()) {
    let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    for (const m of g.meshes) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], m.bmin[k]); mx[k] = Math.max(mx[k], m.bmax[k]); }
    g.center = V3.lerp(mn, mx, 0.5); g.radius = Math.max(1.2, V3.dist(mn, mx) / 2);
    const sx = g.meshes[0].sexo || '';
    g.sexo = g.meshes.every((m) => (m.sexo || '') === sx) ? sx : '';
    g.search = normTxt(gName(g) + ' ' + ((INFO[g.sid] && ((INFO[g.sid].syn || '') + ' ' + (INFO[g.sid].n || '') + ' ' + (INFO[g.sid].g || ''))) || ''));
  }
  GLIST = Array.from(GROUPS.values()).filter((g) => g.layer !== 'piel');
  console.log('Modelo: ' + MODEL.meshes.length + ' mallas, ' + GLIST.length + ' estructuras, geometría ' + Math.round(tb - t0) + ' ms, oclusión ' + aoMs + ' ms, total ' + Math.round(performance.now() - t0) + ' ms (calidad ' + GQ + ')');
  MODEL.meshes.length = 0;
  R.sexo = store.get('sexo', 'm') === 'f' ? 'f' : 'm';
  if (typeof renderChips === 'function') renderChips();
  setupControls(cv);
  setupAtlasUI();
  resetView(true);
  applyPreset(store.get('preset', 'Músculos'));
  $('#loading').classList.add('hidden');
  requestAnimationFrame(loop);
  setTimeout(() => $('#hint').style.opacity = '0', 6000);
}

/* Resolución adaptativa: si al girar no se alcanzan ~30 fps, baja la densidad de píxeles */
const PERF = { last: 0, acc: 0, n: 0 };
function loop(now) {
  requestAnimationFrame(loop);
  if (!R || !$('#v-atlas').classList.contains('on')) return;
  const anim = R.step();
  if (RUTA.on) rutaFrame(now);
  R.pulseOn = !!R.selected && now - R.selT < 2600;
  if (R.dirty || anim || R.pulseOn) {
    const dt = now - PERF.last;
    if (PERF.last && dt < 150) {
      PERF.acc += dt; PERF.n++;
      if (PERF.n >= 30) {
        if (PERF.acc / PERF.n > 34 && R.dprCap > 1) { R.dprCap = Math.max(1, R.dprCap - 0.25); console.log('Resolución reducida a ' + R.dprCap + 'x'); }
        PERF.acc = 0; PERF.n = 0;
      }
    }
    PERF.last = now;
    R.draw(now); R.dirty = false;
  }
}

function fitDist(r) {
  const asp = R.cv.clientWidth / Math.max(1, R.cv.clientHeight);
  const hf = 2 * Math.atan(Math.tan(R.cam.fov / 2) * asp);
  const f = Math.min(R.cam.fov, hf);
  return clamp((r / Math.sin(f / 2)) * 1.05, 2.2, 560);
}
function resetView(instant) {
  const asp = R.cv.clientWidth / Math.max(1, R.cv.clientHeight), tv = Math.tan(R.cam.fov / 2);
  // encuadre del cuerpo entero (171 cm) dejando libres el buscador (arriba) y el borde inferior
  const H = Math.max(360, R.cv.clientHeight), alto = H - 142, cmpx = 178 / alto;
  const tgt = [0, 86 + 36 * cmpx, 0], d = clamp(Math.max(cmpx * H / 2 / tv, 40 / (tv * asp)), 8, 560);
  if (instant) { R.cam.tgt = tgt; R.cam.dist = d; R.cam.yaw = 0; R.cam.pitch = 0.04; R.dirty = true; }
  else R.flyTo(tgt, d, 0, 0.04);
}
function focusGroup(g, min) { R.flyTo(g.center, fitDist(Math.max(g.radius * 1.15, min || 4.5))); }

/* ---------------- Controles táctiles / ratón ---------------- */
function setupControls(cv) {
  const pts = new Map();
  let start = null, moved = 0, pinch = null, lastTap = { t: 0, g: null };
  const pinchState = () => {
    const [a, b] = Array.from(pts.values());
    return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 };
  };
  cv.addEventListener('pointerdown', (e) => {
    cv.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) { start = { x: e.clientX, y: e.clientY, t: performance.now(), pan: e.button === 2 || e.button === 1 || e.shiftKey || e.ctrlKey }; moved = 0; }
    else { start = null; pinch = pinchState(); }
    $('#hint').style.opacity = '0';
    closePanel();
  });
  cv.addEventListener('pointermove', (e) => {
    const p = pts.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (pts.size === 1) {
      moved += Math.abs(dx) + Math.abs(dy);
      if (start && start.pan) R.pan(dx, dy); else R.orbit(dx * 0.0085, dy * 0.0085);
    } else if (pts.size === 2) {
      const s = pinchState();
      if (pinch) { R.zoom(pinch.d / s.d); R.pan(s.cx - pinch.cx, s.cy - pinch.cy); }
      pinch = s; moved = 999;
    }
  });
  const up = (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch = null;
    if (pts.size === 0 && start && moved < 10 && performance.now() - start.t < 600) {
      const r = cv.getBoundingClientRect();
      const m = R.pick(e.clientX - r.left, e.clientY - r.top);
      const g = m ? GROUPS.get(groupKey(m)) : null;
      const now = performance.now();
      if (g && lastTap.g === g && now - lastTap.t < 350) focusGroup(g);
      lastTap = { t: now, g };
      onTapGroup(g);
    }
    if (pts.size === 0) start = null;
  };
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); R.zoom(Math.exp(e.deltaY * 0.0012)); }, { passive: false });
  cv.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('resize', () => { if (R) R.dirty = true; });
}

function onTapGroup(g) {
  if (disecarTap(g)) return;
  if (QUIZ.on && QUIZ.mode === 'find') { quizAnswerTap(g); return; }
  if (QUIZ.on) return;
  select(g);
}

function select(g, fly) {
  SEL = g || null;
  R.selected = g ? new Set(g.meshes) : null;
  R.selT = performance.now();
  R.dirty = true;
  showInfo(SEL);
  if (g && fly) focusGroup(g);
}

/* ---------------- Hoja de información ---------------- */
function infoHTML(g, compact) {
  const I = INFO[g.sid] || { n: g.sid };
  const L = LAYERS[g.layer];
  const col = 'rgb(' + g.meshes[0].color.map((v) => Math.round(v * 255)).join(',') + ')';
  let html = '<div class="s-peek"><div class="s-head"><div style="flex:1"><h3>' + esc(gName(g)) + '</h3>';
  html += '<div class="s-sub">' + esc(I.g || '') + '</div>';
  html += '<span class="tag"><i class="dot" style="background:' + col + '"></i>' + esc(L.n.replace(/s$/, '').replace(/ne$/, 'n')) + '</span>';
  if (g.side) html += '<span class="tag">' + SIDE_TXT[g.side] + '</span>';
  if (g.label && I.n && g.label !== I.n) html += '<span class="tag">' + esc(I.n) + '</span>';
  html += '</div>';
  if (!compact) html += '<button class="s-x" id="sClose" aria-label="Cerrar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  html += '</div>';
  if (!compact) html += '<div class="s-act"><button class="pri" id="sFocus">Enfocar</button><button id="sIso">Aislar</button><button id="sHide">Ocultar</button><button id="sMore">Ficha y fotos</button></div>';
  html += '</div>';
  if (!compact && typeof galleryHTML === 'function') html += galleryHTML(g);
  for (const k of FIELD_ORDER) {
    if (!I[k]) continue;
    html += '<div class="fld' + (k === 'c' ? ' cli' : '') + '"><b>' + FIELD_LBL[k] + '</b><p>' + esc(I[k]) + '</p></div>';
  }
  if (!I.d && !I.o && !I.or) html += '<div class="fld"><p>Sin ficha detallada.</p></div>';
  return html;
}
function showInfo(g) {
  const sh = $('#sheet');
  if (!g) { sh.className = 'sheet'; return; }
  $('#sheetBody').innerHTML = infoHTML(g);
  $('#sheetBody').scrollTop = 0;
  sh.className = 'sheet peek';
  requestAnimationFrame(() => sh.style.setProperty('--peek', ($('.s-peek').offsetHeight + 26) + 'px'));
  $('#sClose').onclick = () => select(null);
  if (typeof mountGallery === 'function') mountGallery(g);
  $('#sFocus').onclick = () => focusGroup(g);
  $('#sMore').onclick = () => sh.classList.toggle('full');
  $('#sIso').onclick = () => isolate(g);
  $('#sHide').onclick = () => { for (const m of g.meshes) m.hidden = true; HIDDEN.add(g); select(null); updateBars(); };
}
function isolate(g) {
  const set = new Set(g.meshes);
  // contexto: mantener los huesos cercanos como referencia si la estructura no es un hueso
  R.isolate = set;
  for (const L in LAYERS) if (L === g.layer) LAYERS[L].on = true;
  R.dirty = true; focusGroup(g, 1.4); updateBars(); $('#sheet').className = 'sheet peek';
}
function updateBars() {
  $('#isoBar').classList.toggle('hidden', !R.isolate);
  $('#hiddenBar').classList.toggle('hidden', HIDDEN.size === 0);
  $('#hidCount').textContent = HIDDEN.size + ' oculta' + (HIDDEN.size === 1 ? '' : 's');
  updateBarsExtra();
}

/* ---------------- UI del atlas ---------------- */
const PRESETS = {
  'Todo': { hueso: 1, ligamento: 1, musculo: 1, nervio: 1, arteria: 1, vena: 1, organo: 1, piel: 0.5 },
  'Esqueleto': { hueso: 1, piel: 0.5 },
  'Articulaciones': { hueso: 1, ligamento: 1, piel: 0.45 },
  'Músculos': { hueso: 1, ligamento: 1, musculo: 1, piel: 0.45 },
  'Nervios': { hueso: 1, nervio: 1, piel: 0.45 },
  'Vasos': { hueso: 1, arteria: 1, vena: 1, piel: 0.45 },
  'Neurovascular': { hueso: 1, nervio: 1, arteria: 1, vena: 1, piel: 0.45 },
  'Órganos': { hueso: 0.3, organo: 1, arteria: 1, vena: 1, piel: 0.45 },
  'Rayos X': { hueso: 1, musculo: 0.22, organo: 0.25, piel: 0.6 },
};
let curPreset = null;
function applyPreset(name) {
  const p = PRESETS[name] || PRESETS['Músculos'];
  focoSalir();
  curPreset = name;
  for (const k in LAYERS) { LAYERS[k].on = p[k] !== undefined; if (p[k] !== undefined) LAYERS[k].op = p[k]; }
  R.dirty = true;
  store.set('preset', name);
  renderChips();
  if (!$('#panel').classList.contains('hidden') && $('#panel').dataset.k === 'layers') renderLayersPanel();
}

const VIEWS = [['Anterior', 0, 0.04], ['Posterior', Math.PI, 0.04], ['Lateral izq.', Math.PI / 2, 0.04], ['Lateral der.', -Math.PI / 2, 0.04], ['Superior', 0, 1.45], ['Inferior', 0, -1.35]];
const REGIONS = [
  ['Cuerpo completo', [0, 86, 0], 86], ['Cabeza y cuello', [0, 157, 1], 15], ['Tórax', [0, 127, 1], 20], ['Abdomen', [0, 106, 2], 17],
  ['Pelvis y cadera', [0, 90, 0], 16], ['Columna', [0, 122, -3], 36], ['Hombro', [14.5, 137, -2], 10], ['Brazo y codo', [20, 122, -2], 19],
  ['Antebrazo y mano', [26, 91, 1], 21], ['Mano', [28, 76, 3.5], 10], ['Muslo y rodilla', [9, 65, 0], 25], ['Rodilla', [8, 43, 0], 9], ['Pierna y pie', [8, 24, 0], 25], ['Pie', [8, 4, 3], 12],
];

function setupAtlasUI() {
  initCarreras();
  $('#bLayers').onclick = () => togglePanel('layers');
  $('#bViews').onclick = () => togglePanel('views');
  $('#bQuiz').onclick = () => togglePanel('quiz');
  $('#bReset').onclick = () => { resetExtra(); disecarSalir(); if (R.escena) setEscena('', true); R.isolate = null; for (const g of HIDDEN) for (const m of g.meshes) m.hidden = false; HIDDEN.clear(); R.clipOn = false; clipState.mode = 'none'; select(null); updateBars(); resetView(); };
  $('#bUnIso').onclick = () => { focoSalir(); R.isolate = null; R.dirty = true; updateBars(); };
  $('#bUnhide').onclick = () => { for (const g of HIDDEN) for (const m of g.meshes) m.hidden = false; HIDDEN.clear(); R.dirty = true; updateBars(); };
  // búsqueda
  const q = $('#q'), qr = $('#qres');
  q.addEventListener('input', () => {
    const s = normTxt(q.value.trim());
    if (s.length < 2) { qr.classList.remove('on'); return; }
    const words = s.split(/\s+/);
    const res = GLIST.filter((g) => words.every((w) => g.search.includes(w)))
      .sort((a, b) => (sexoOk(a) ? 0 : 1) - (sexoOk(b) ? 0 : 1) || (a.search.startsWith(s) ? 0 : 1) - (b.search.startsWith(s) ? 0 : 1) || gName(a).length - gName(b).length).slice(0, 40);
    qr.innerHTML = res.length ? res.map((g, i) => '<button data-i="' + i + '"><i class="dot" style="background:rgb(' + g.meshes[0].color.map((v) => Math.round(v * 255)).join(',') + ')"></i>' + esc(gName(g)) + '<small>' + (g.side ? SIDE_TXT[g.side] + ' · ' : '') + LAYERS[g.layer].n + (sexoOk(g) ? '' : ' · modelo ' + (g.sexo === 'f' ? 'femenino' : 'masculino')) + '</small></button>').join('') : '<button disabled>Sin resultados</button>';
    qr.classList.add('on');
    $$('button[data-i]', qr).forEach((b) => (b.onclick = () => {
      const g = res[+b.dataset.i];
      if ((g.esc || '') !== (R.escena || '')) { if (TOUR.on) tourStop(true); focoSalir(); setEscena(g.esc, true); }
      if (!sexoOk(g)) setSexo(g.sexo, true);
      LAYERS[g.layer].on = true; if (LAYERS[g.layer].op < 0.45) LAYERS[g.layer].op = 1;
      for (const m of g.meshes) m.hidden = false; HIDDEN.delete(g);
      if (R.isolate && !R.isolate.has(g.meshes[0])) R.isolate = null;
      qr.classList.remove('on'); q.value = ''; q.blur(); updateBars();
      select(g, true);
    }));
  });
  q.addEventListener('blur', () => setTimeout(() => qr.classList.remove('on'), 250));
  // hoja deslizable
  const sh = $('#sheet'), grab = $('.grab');
  let sy = null;
  grab.addEventListener('pointerdown', (e) => { sy = e.clientY; grab.setPointerCapture(e.pointerId); });
  grab.addEventListener('pointerup', (e) => {
    if (sy === null) return;
    const d = e.clientY - sy; sy = null;
    if (Math.abs(d) < 8) sh.classList.toggle('full');
    else if (d < 0) { sh.classList.add('full'); }
    else if (sh.classList.contains('full')) sh.classList.remove('full');
    else select(null);
  });
}

const clipState = { mode: 'none', v: 0, inv: false };
const CLIP_RANGES = { sagital: [-34, 34, 0], coronal: [-14, 16, 0], axial: [0, 172, 120] };
function applyClip() {
  const c = clipState, s = c.inv ? -1 : 1;
  if (c.mode === 'none') R.clipOn = false;
  else {
    R.clipOn = true;
    const n = c.mode === 'sagital' ? [1, 0, 0] : c.mode === 'coronal' ? [0, 0, 1] : [0, 1, 0];
    R.clip = [n[0] * s, n[1] * s, n[2] * s, -c.v * s];
  }
  R.dirty = true;
}
function closePanel() { $('#panel').classList.add('hidden'); $$('.a-side .fab').forEach((b) => b.classList.remove('on')); }
function togglePanel(k) {
  const p = $('#panel');
  if (!p.classList.contains('hidden') && p.dataset.k === k) { closePanel(); return; }
  p.dataset.k = k; p.classList.remove('hidden');
  $$('.a-side .fab').forEach((b) => b.classList.remove('on'));
  const FB = { layers: '#bLayers', views: '#bViews', quiz: '#bQuiz', aprende: '#bAprende', nutri: '#bAprende', carrera: '#bAprende' };
  if (FB[k]) $(FB[k]).classList.add('on');
  renderPanelExtra(k);
  if (k === 'layers') renderLayersPanel();
  if (k === 'views') renderViewsPanel();
  if (k === 'quiz') renderQuizPanel();
}
function renderLayersPanel() {
  const p = $('#panel');
  let h = '<h4>Modelo</h4><div class="seg" id="sexSeg">' + [['m', 'Masculino'], ['f', 'Femenino']].map(([k, n]) => '<button data-s="' + k + '" class="' + ((R.sexo || 'm') === k ? 'on' : '') + '">' + n + '</button>').join('') + '</div>' +
    '<p class="note" style="margin-top:6px">Cambia pelvis, genitales, vejiga, periné y mamas. El resto del cuerpo es el mismo modelo en ambos.</p>';
  h += '<h4 style="margin-top:12px">Capas y transparencia</h4>';
  for (const k in LAYERS) {
    const L = LAYERS[k];
    h += '<div class="lrow"><label><span class="sw"><input type="checkbox" data-l="' + k + '"' + (L.on ? ' checked' : '') + '><span></span></span><i class="dot" style="background:rgb(' + L.c.map((v) => Math.round(v * 255)).join(',') + ')"></i>' + L.n + '</label><span></span><input type="range" min="0.05" max="1" step="0.05" value="' + L.op + '" data-o="' + k + '" aria-label="Opacidad ' + L.n + '"></div>';
  }
  h += '<p class="note" style="margin-top:4px">Con opacidad baja (&lt;45 %) una capa deja pasar los toques a las estructuras de atrás.</p>';
  h += '<h4 style="margin-top:12px">Corte anatómico</h4><div class="seg" id="clipSeg">' + ['none', 'sagital', 'coronal', 'axial'].map((m) => '<button data-m="' + m + '" class="' + (clipState.mode === m ? 'on' : '') + '">' + (m === 'none' ? 'Sin corte' : m[0].toUpperCase() + m.slice(1)) + '</button>').join('') + '</div>';
  if (clipState.mode !== 'none') {
    const [a, b] = CLIP_RANGES[clipState.mode];
    h += '<input type="range" id="clipV" min="' + a + '" max="' + b + '" step="0.5" value="' + clipState.v + '" style="width:100%;margin-top:6px"><button class="btn" id="clipInv" style="width:100%">Invertir lado del corte</button>';
  }
  h += '<h4 style="margin-top:12px">Opciones</h4><div class="lrow"><label><span class="sw"><input type="checkbox" id="dimO"' + (R.dimOthers ? ' checked' : '') + '><span></span></span>Atenuar lo no seleccionado</label></div>';
  h += '<div class="lrow"><label><span class="sw"><input type="checkbox" id="hqO"' + (GQ >= 1.3 ? ' checked' : '') + '><span></span></span>Gráficos de alta calidad</label></div><p class="note">Desactívalo si el atlas va lento en tu móvil (se recarga con menor resolución).</p>';
  h += '<details class="cred"><summary>Créditos del modelo 3D</summary>' + CREDITOS_MODELO.map((c) => '<p><a href="' + c[2] + '" target="_blank" rel="noopener">' + esc(c[0]) + '</a><br>' + esc(c[1]) + '</p>').join('') + '<p>' + esc(CAMBIOS_MODELO) + '</p></details>';
  p.innerHTML = h;
  $$('#sexSeg button', p).forEach((b) => (b.onclick = () => { setSexo(b.dataset.s); renderLayersPanel(); }));
  $$('input[data-l]', p).forEach((i) => (i.onchange = () => { LAYERS[i.dataset.l].on = i.checked; R.dirty = true; markCustom(); }));
  $$('input[data-o]', p).forEach((i) => (i.oninput = () => { const L = LAYERS[i.dataset.o]; L.op = +i.value; L.on = true; $('input[data-l="' + i.dataset.o + '"]', p).checked = true; R.dirty = true; markCustom(); }));
  $$('#clipSeg button', p).forEach((b) => (b.onclick = () => { clipState.mode = b.dataset.m; if (b.dataset.m !== 'none') clipState.v = CLIP_RANGES[b.dataset.m][2]; applyClip(); renderLayersPanel(); }));
  if ($('#clipV', p)) { $('#clipV', p).oninput = (e) => { clipState.v = +e.target.value; applyClip(); }; $('#clipInv', p).onclick = () => { clipState.inv = !clipState.inv; applyClip(); }; }
  $('#dimO', p).onchange = (e) => { R.dimOthers = e.target.checked; R.dirty = true; };
  $('#hqO', p).onchange = (e) => { store.set('gq', e.target.checked ? 1.5 : 1); location.reload(); };
}
function markCustom() { const had = curPreset; curPreset = null; if (had) renderChips(); }
function renderViewsPanel() {
  const p = $('#panel');
  p.innerHTML = '<h4>Orientación</h4><div class="grid2">' + VIEWS.map((v, i) => '<button class="btn" data-v="' + i + '">' + v[0] + '</button>').join('') + '</div>' +
    '<h4 style="margin-top:12px">Ir a región</h4><div class="grid2">' + REGIONS.map((r, i) => '<button class="btn" data-r="' + i + '">' + r[0] + '</button>').join('') + '</div>' +
    '<p class="note">En vista anterior el lado izquierdo del paciente queda a la derecha de la pantalla.</p>';
  $$('[data-v]', p).forEach((b) => (b.onclick = () => { const v = VIEWS[+b.dataset.v]; R.flyTo(R.cam.tgt, R.cam.dist, v[1], v[2]); }));
  $$('[data-r]', p).forEach((b) => (b.onclick = () => { const r = REGIONS[+b.dataset.r]; R.flyTo(r[1], fitDist(r[2]), r[0].includes('Columna') ? Math.PI * 0.85 : R.cam.yaw); closePanel(); }));
}

/* ---------------- Modo examen ---------------- */
const QUIZ = { on: false, mode: 'find', layer: 'all', target: null, score: 0, total: 0, streak: 0, answered: false };
function renderQuizPanel() {
  const p = $('#panel');
  const best = store.get('quizBest', 0);
  p.innerHTML = '<h4>Modo examen</h4><p class="note" style="margin-top:0">Pon a prueba tu anatomía usando el modelo 3D. Se usan solo las capas visibles.</p>' +
    '<div class="seg" id="qMode" style="margin:8px 0"><button data-m="find" class="' + (QUIZ.mode === 'find' ? 'on' : '') + '">Encuéntralo</button><button data-m="name" class="' + (QUIZ.mode === 'name' ? 'on' : '') + '">¿Qué es?</button></div>' +
    '<div class="f"><label>Tema</label><div class="in"><select id="qLayer">' + opcionQuizCarrera() + '<option value="all"' + (QUIZ.layer === 'all' ? ' selected' : '') + '>Capas visibles</option>' + ['hueso', 'ligamento', 'musculo', 'nervio', 'arteria', 'vena', 'organo'].map((k) => '<option value="' + k + '"' + (QUIZ.layer === k ? ' selected' : '') + '>' + LAYERS[k].n + '</option>').join('') + '</select></div></div>' +
    '<button class="btn pri" id="qGo" style="width:100%">Comenzar</button><p class="note">Mejor racha: <b>' + best + '</b></p>';
  $$('#qMode button', p).forEach((b) => (b.onclick = () => { QUIZ.mode = b.dataset.m; renderQuizPanel(); }));
  $('#qLayer', p).onchange = (e) => (QUIZ.layer = e.target.value);
  $('#qGo', p).onclick = () => { closePanel(); quizStart(); };
}
function quizPool() {
  return GLIST.filter((g) => {
    if (['orbita', 'disco', 'cartilago_costal', 'dientes', 'raices_espinales', 'musculos_planta'].includes(g.sid)) return false;
    if ((g.esc || '') !== (R.escena || '') || !sexoOk(g) || g.layer === 'insercion' || HIDDEN.has(g)) return false;
    if (QUIZ.layer === 'car') return enPoolCarrera(g);
    if (QUIZ.layer !== 'all') return g.layer === QUIZ.layer;
    const L = LAYERS[g.layer];
    return L.on && L.op >= 0.45 && !HIDDEN.has(g);
  });
}
function quizStart() {
  if (TOUR.on) tourStop(); focoSalir(); disecarSalir();
  if (QUIZ.layer !== 'all' && QUIZ.layer !== 'car') { LAYERS[QUIZ.layer].on = true; LAYERS[QUIZ.layer].op = 1; R.dirty = true; markCustom(); }
  R.isolate = null; if (QUIZ.layer === 'car') prepQuizCarrera(); updateBars();
  Object.assign(QUIZ, { on: true, score: 0, total: 0, streak: 0 });
  select(null);
  quizNext();
}
function quizStop() {
  QUIZ.on = false; $('#quizBar').classList.add('hidden'); select(null);
  R.isolate = null; R.dirty = true; updateBars();
}
function quizNext() {
  const pool = quizPool();
  if (pool.length < 4) { $('#quizBar').innerHTML = '<div class="q">Activa más capas para jugar.</div><div class="row"><button class="btn" id="qx">Salir</button></div>'; $('#quizBar').classList.remove('hidden'); $('#qx').onclick = quizStop; return; }
  let t; do { t = pool[(Math.random() * pool.length) | 0]; } while (t === QUIZ.target && pool.length > 1);
  QUIZ.target = t; QUIZ.answered = false;
  const bar = $('#quizBar');
  const sc = '<span class="sc">Puntos ' + QUIZ.score + '/' + QUIZ.total + ' · racha ' + QUIZ.streak + '</span>';
  if (QUIZ.mode === 'find') {
    R.selected = null; R.dirty = true;
    bar.innerHTML = '<div class="q">Toca en el modelo: <b>' + esc(gFull(t)) + '</b></div><div class="fb" id="qfb"></div><div class="row">' + sc + '<button class="btn" id="qskip">Saltar</button><button class="btn" id="qx">Salir</button></div>';
  } else {
    // distractores: estructuras vecinas de la misma capa
    const same = pool.filter((g) => g.layer === t.layer && gName(g) !== gName(t)).sort((a, b) => V3.dist(a.center, t.center) - V3.dist(b.center, t.center)).slice(0, 24);
    const opts = [t];
    while (opts.length < 4 && same.length) { const o = same.splice((Math.random() * same.length) | 0, 1)[0]; if (!opts.some((x) => gName(x) === gName(o))) opts.push(o); }
    opts.sort(() => Math.random() - 0.5);
    R.selected = new Set(t.meshes); R.selT = performance.now(); R.dirty = true; focusGroup(t, 11);
    bar.innerHTML = '<div class="q">¿Qué estructura está resaltada?</div><div class="opts">' + opts.map((o, i) => '<button data-i="' + i + '">' + esc(gName(o)) + '</button>').join('') + '</div><div class="fb" id="qfb"></div><div class="row">' + sc + '<button class="btn" id="qskip">Saltar</button><button class="btn" id="qx">Salir</button></div>';
    $$('.opts button', bar).forEach((b) => (b.onclick = () => {
      if (QUIZ.answered) return;
      const o = opts[+b.dataset.i], ok = gName(o) === gName(t);
      b.classList.add(ok ? 'ok' : 'bad');
      if (!ok) $$('.opts button', bar).forEach((x) => { if (gName(opts[+x.dataset.i]) === gName(t)) x.classList.add('ok'); });
      quizResult(ok, ok ? '¡Correcto!' : 'Era: ' + gName(t));
    }));
  }
  bar.classList.remove('hidden');
  $('#qskip').onclick = () => { QUIZ.total++; QUIZ.streak = 0; quizNext(); };
  $('#qx').onclick = quizStop;
}
function quizAnswerTap(g) {
  if (QUIZ.answered || !g) return;
  const t = QUIZ.target;
  const okSid = g.sid === t.sid && (g.label || '') === (t.label || '');
  const ok = okSid && g.side === t.side;
  R.selected = new Set(t.meshes); R.selT = performance.now(); R.dirty = true;
  if (!ok) focusGroup(t, 9);
  quizResult(ok, ok ? '¡Correcto!' : okSid ? 'Estructura correcta, pero del lado ' + SIDE_TXT[g.side].toLowerCase() + '. Recuerda: en vista anterior el lado izquierdo del paciente está a tu derecha.' : 'Tocaste: ' + gFull(g) + '. Está resaltada la correcta.');
}
function quizResult(ok, msg) {
  QUIZ.answered = true; QUIZ.total++;
  if (ok) { QUIZ.score++; QUIZ.streak++; if (QUIZ.streak > store.get('quizBest', 0)) store.set('quizBest', QUIZ.streak); } else QUIZ.streak = 0;
  const fb = $('#qfb'); fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.textContent = msg;
  const sk = $('#qskip'); sk.textContent = 'Siguiente'; sk.classList.add('pri');
  sk.onclick = quizNext;
  if (ok) setTimeout(() => { if (QUIZ.on && QUIZ.answered) quizNext(); }, 1300);
}

/* ---------------- Navegación por pestañas ---------------- */
function showView(id) {
  $$('.view').forEach((v) => v.classList.toggle('on', v.id === id));
  $$('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.v === id));
  if (typeof closeTool === 'function') closeTool(false); else $('#tool').classList.add('hidden');
  if (id === 'v-atlas' && R) R.dirty = true;
  store.set('view', id);
}
function initApp() {
  $$('#tabs button').forEach((b) => (b.onclick = () => showView(b.dataset.v)));
  if (typeof initTools === 'function') initTools();
  setTimeout(initAtlas, 30);
}
document.addEventListener('DOMContentLoaded', initApp);
