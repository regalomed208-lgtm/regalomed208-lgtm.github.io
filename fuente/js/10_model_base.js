/* =====================================================================
   MODELO ANATÓMICO: capas, registro de estructuras y puntos de referencia
   Sistema de coordenadas (cm): Y = altura desde la planta del pie,
   X = lateral (+X = lado IZQUIERDO del paciente), Z = anterior (+Z).
   Se modela el lado izquierdo y se refleja al derecho.
   ===================================================================== */
const LAYERS = {
  hueso:   { n: 'Huesos',     c: [0.90, 0.86, 0.76], on: true,  op: 1, icon: '' },
  musculo: { n: 'Músculos',   c: [0.66, 0.22, 0.20], on: true,  op: 1, icon: '' },
  insercion: { n: 'Inserciones', c: [0.88, 0.30, 0.26], on: false, op: 1, icon: '' },
  ligamento: { n: 'Ligamentos', c: [0.88, 0.86, 0.80], on: false, op: 1, icon: '' },
  nervio:  { n: 'Nervios',    c: [0.98, 0.83, 0.22], on: true,  op: 1, icon: '' },
  arteria: { n: 'Arterias',   c: [0.88, 0.09, 0.12], on: true,  op: 1, icon: '' },
  vena:    { n: 'Venas',      c: [0.20, 0.36, 0.88], on: true,  op: 1, icon: '' },
  organo:  { n: 'Órganos',    c: [0.78, 0.45, 0.42], on: false, op: 1, icon: '' },
  piel:    { n: 'Silueta',    c: [0.45, 0.70, 1.00], on: true,  op: 0.55, icon: '' },
};
const COL = {
  cart: [0.70, 0.80, 0.84], tendon: [0.88, 0.86, 0.80], disco: [0.62, 0.74, 0.86], diente: [0.97, 0.96, 0.92],
  orbita: [0.30, 0.24, 0.20], art2: [0.80, 0.12, 0.30], venaPulm: [0.75, 0.20, 0.35], artPulm: [0.35, 0.30, 0.80],
  encefalo: [0.93, 0.72, 0.70], medula: [0.98, 0.88, 0.45],
};
const MODEL = { meshes: [] };

/* Registra una estructura. Por defecto es bilateral: se crea la izquierda
   y su reflejo derecho. o.mid = estructura única (línea media o ya completa). */
function add(layer, sid, geo, o = {}) {
  const base = {
    sid, layer, label: o.label || null, color: o.c || LAYERS[layer].c,
    stripe: o.stripe !== undefined ? o.stripe : layer === 'musculo' ? 14 : 0, alpha: o.alpha || 1,
  };
  if (o.mid) MODEL.meshes.push(Object.assign({}, base, { geo, side: o.side || '' }));
  else {
    MODEL.meshes.push(Object.assign({}, base, { geo, side: 'L' }));
    MODEL.meshes.push(Object.assign({}, base, { geo: mirrorX(geo), side: 'R' }));
  }
}
const both = (g) => merge([g, mirrorX(g)]);

/* ---------- Columna vertebral ---------- */
const VERTS = [];
for (let i = 1; i <= 7; i++) VERTS.push({ n: 'C' + i, t: 'C', i, y: 155.6 - (i - 1) * 1.75, z: -3.4 + 1.2 * Math.sin((Math.PI * (i - 1)) / 6) });
for (let i = 1; i <= 12; i++) VERTS.push({ n: 'T' + i, t: 'T', i, y: 143.5 - (i - 1) * 2.45, z: -4.2 - 2.8 * Math.sin((Math.PI * (i - 1)) / 11) });
for (let i = 1; i <= 5; i++) VERTS.push({ n: 'L' + i, t: 'L', i, y: 113 - (i - 1) * 3.5, z: -3.5 + 1.7 * Math.sin((Math.PI * (i - 1)) / 4.5) });
const VBY = {}; VERTS.forEach((v) => (VBY[v.n] = v));
const SPINE_TAB = [[84, -9.2], [88, -7.6], [92, -5.8], [95.8, -4.0]].concat(VERTS.slice().reverse().map((v) => [v.y, v.z])).concat([[158, -3.4]]);
/* z del centro del cuerpo vertebral a una altura y */
function SZ(y) {
  if (y <= SPINE_TAB[0][0]) return SPINE_TAB[0][1];
  for (let i = 1; i < SPINE_TAB.length; i++) {
    if (y <= SPINE_TAB[i][0]) { const t = (y - SPINE_TAB[i - 1][0]) / (SPINE_TAB[i][0] - SPINE_TAB[i - 1][0]); return lerp(SPINE_TAB[i - 1][1], SPINE_TAB[i][1], t); }
  }
  return SPINE_TAB[SPINE_TAB.length - 1][1];
}
/* radios del cuerpo vertebral */
function vbody(v) {
  if (v.t === 'C') return { rx: 1.15 + 0.04 * v.i, rz: 0.8 + 0.03 * v.i, h: 1.1 };
  if (v.t === 'T') return { rx: 1.45 + 0.07 * (v.i - 1), rz: 1.2 + 0.05 * (v.i - 1), h: 1.55 + 0.05 * (v.i - 1) };
  return { rx: 2.3 + 0.06 * (v.i - 1), rz: 1.7, h: 2.5 };
}
/* centro del conducto vertebral a una altura y */
function canal(y) {
  let rz = 1.5;
  if (y > 145) rz = 0.9; else if (y > 114) rz = interp([[115, 1.75], [143, 1.2]], y); else rz = 1.7;
  return [0, y, SZ(y) - rz - (y > 145 ? 1.0 : 1.05)];
}

/* ---------- Caja torácica (barril) ----------
   Superficie aproximada de tórax/abdomen a nivel esquelético. ang en grados:
   0 = anterior, 90 = lateral izquierdo, 180 = posterior */
const CAGE_W = [[95, 14.2], [100, 13.4], [105, 12.6], [110, 13.6], [116, 14.4], [122, 14.5], [128, 13.9], [133, 12.8], [138, 11.0], [142, 8.6], [146, 5.4]];
const CAGE_D = [[95, 8.6], [100, 8.4], [105, 8.4], [110, 9.2], [116, 9.8], [122, 10.1], [128, 10.0], [133, 9.6], [138, 8.8], [142, 7.6], [146, 5.6]];
const CAGE_Z = [[95, -0.8], [105, -1.0], [112, -0.5], [122, -0.2], [133, -0.3], [142, -0.8], [146, -1.0]];
function C(y, ang, off = 0) {
  const a = ang * D2R, W = interp(CAGE_W, y) + off, D = interp(CAGE_D, y) + off, zc = interp(CAGE_Z, y);
  return [W * Math.sin(a), y, zc + D * Math.cos(a)];
}

/* ---------- Segmentos de las extremidades ----------
   LP(seg, t, ang, frac): punto en el segmento a fracción t de su eje,
   ángulo ang (0 anterior, 90 lateral, 180 posterior, 270 medial) y a
   frac × radio de piel. */
function mkSeg(A, B, R, flat) {
  const d = V3.norm(V3.sub(B, A));
  let a = V3.sub([0, 0, 1], V3.mul(d, d[2])); a = V3.norm(a);
  const l = V3.norm(V3.cross(d, a)); // apunta a +X
  return { A, B, d, a, l: l[0] < 0 ? V3.mul(l, -1) : l, R, flat: flat || [[0, 1], [1, 1]] };
}
const SEG = {
  arm: mkSeg([17.9, 139.5, -2.3], [21.5, 107.5, -2.4], [[0, 5.1], [0.25, 4.8], [0.6, 4.4], [1, 3.9]]),
  fore: mkSeg([21.6, 107.5, -2.4], [25.4, 82.0, -1.3], [[0, 4.3], [0.3, 4.0], [0.75, 3.0], [1, 2.6]], [[0, 0.92], [0.6, 0.8], [1, 0.62]]),
  thigh: mkSeg([8.8, 88.5, 1.0], [10.0, 51.5, 0.2], [[0, 8.3], [0.3, 7.7], [0.7, 6.3], [1, 5.4]]),
  leg: mkSeg([10.0, 50.5, -0.4], [10.3, 8.5, -0.9], [[0, 5.3], [0.22, 5.6], [0.5, 4.6], [0.85, 3.3], [1, 3.2]]),
};
function LP(s, t, ang, frac = 1) {
  const p = V3.lerp(s.A, s.B, t), R = interp(s.R, t) * frac, f = interp(s.flat, t);
  const a = ang * D2R;
  // la pantorrilla sobresale hacia atrás
  let extra = 0;
  if (s === SEG.leg) extra = Math.max(0, -Math.cos(a)) * 1.1 * Math.exp(-Math.pow((t - 0.25) / 0.18, 2)) * frac;
  return V3.add(p, V3.add(V3.mul(s.a, Math.cos(a) * (R * f + extra)), V3.mul(s.l, Math.sin(a) * R)));
}
/* dirección "hacia afuera" respecto del eje de un segmento */
function outFrom(s) {
  return (p) => {
    const t = clamp(V3.dot(V3.sub(p, s.A), s.d) / V3.dist(s.A, s.B), 0, 1);
    const c = V3.lerp(s.A, s.B, t);
    return V3.norm(V3.sub(p, c));
  };
}
/* dirección hacia afuera del tronco */
const outTrunk = (p) => { const zc = interp(CAGE_Z, p[1]); return V3.norm([p[0], 0, p[2] - zc]); };

/* Puntos de referencia (lado izquierdo) */
const LM = {
  humHead: [17.6, 139, -2.5], glen: [16.0, 139, -3.2], acromion: [18.0, 143.4, -2.3], coracoid: [14.6, 139.4, 0.9],
  elbow: [21.5, 107.5, -2.5], latEpi: [24.3, 108, -2.6], medEpi: [18.7, 108, -3.4], olecranon: [19.9, 109.5, -5.4],
  wrist: [25.5, 82, -1.2],
  hip: [9.0, 90.2, 2.0], gTroch: [15.8, 89.8, -0.2], lTroch: [12.6, 85.2, -0.6],
  knee: [10.0, 50.2, 0.4], ankle: [10.2, 7.8, -0.5],
  asis: [12.2, 97.6, 5.4], aiis: [11.2, 94.6, 4.4], psis: [4.6, 99, -8.6], pubTub: [2.4, 88.2, 7.0], ischTub: [6.6, 83.2, -3.0],
  mastoid: [5.8, 156.6, -5.6],
};
