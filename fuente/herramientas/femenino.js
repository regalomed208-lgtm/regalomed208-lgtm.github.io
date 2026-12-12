// Piezas del modo femenino, colocadas en el marco del cuerpo de Z-Anatomy (cm, +X = izquierda del paciente, Y arriba, +Z anterior).
//  · Pelvis ósea, útero, trompas, ovarios y vejiga del Human Reference Atlas (VH_F, CC BY 4.0): semejanza (escala 0,95)
//    más una deformación suave (thin-plate spline) que apoya los acetábulos en las cabezas femorales, el platillo de S1
//    bajo L5 y la sínfisis, las espinas ilíacas y las tuberosidades en su sitio. Los 10 puntos de control se midieron
//    con las herramientas de registro (esferas de las cabezas y acetábulos, detección del platillo de S1).
//  · Mama izquierda del HRA (la derecha es su reflejo): semejanza sobre el esternón y apoyo en el pectoral mayor.
//  · Piezas modeladas a mano a partir de medidas anatómicas habituales (esquema, no escaneo): vagina, uretra femenina,
//    vulva, cuerpo perineal, músculos superficiales del periné, tramo pélvico del uréter y la silueta de la piel.
const SRC = [[8.4177, 3.2195, -6.4532], [-10.1235, 2.9993, -6.7696], [-0.8387, 12.2704, -10.1509], [11.9586, 9.2473, 0.029], [-14.4157, 8.9032, -0.3941], [0.5101, -0.4713, -0.8633], [-2.088, -0.51, -0.838], [-0.7889, -0.4907, -0.8506], [5.0425, -4.5369, -9.1394], [-6.6341, -4.6834, -9.2848]];
const DST = [[8.3948, 86.0673, 4.8753], [-8.3948, 86.0673, 4.8753], [-0.0038, 95.9311, 3.1543], [12.3451, 91.3672, 11.3124], [-12.7157, 91.3363, 11.3362], [1.3474, 82.3222, 10.0932], [-1.1204, 82.3107, 10.1587], [0.1135, 82.3164, 10.126], [5.4722, 78.9049, 1.9335], [-5.6222, 78.8942, 1.9841]];
const MAMA = { o: [0, 47.866, -0.7648], R: [[1, 0, 0], [0, 0.9937, 0.1122], [0, -0.1122, 0.9937]], s: 1.1172, t: [0, 132.3629, 13.3673] };

/* ---------- vectores ---------- */
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a) => Math.hypot(a[0], a[1], a[2]), unit = (a) => mul(a, 1 / (len(a) || 1));
const lerp = (a, b, t) => a + (b - a) * t;
const tabla = (P) => (x) => { // interpolación lineal en una tabla [[x, y], …]
  if (x <= P[0][0]) return P[0][1];
  for (let i = 1; i < P.length; i++) if (x <= P[i][0]) return lerp(P[i - 1][1], P[i][1], (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0]));
  return P[P.length - 1][1];
};

/* ---------- deformación (thin-plate spline 3D, núcleo r) ---------- */
function resolver(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < n; i++) {
    let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
    [M[i], M[p]] = [M[p], M[i]];
    for (let k = i + 1; k < n; k++) { const f = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) { let s = M[i][n]; for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
  return x;
}
function tps(src, dst) {
  const n = src.length, N = n + 4, A = Array.from({ length: N }, () => new Array(N).fill(0));
  for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] = len(sub(src[i], src[j])); const p = [1, ...src[i]]; for (let k = 0; k < 4; k++) { A[i][n + k] = p[k]; A[n + k][i] = p[k]; } }
  const w = [0, 1, 2].map((d) => resolver(A, [...dst.map((q) => q[d]), 0, 0, 0, 0]));
  return (p) => [0, 1, 2].map((d) => { const c = w[d]; let v = c[n] + c[n + 1] * p[0] + c[n + 2] * p[1] + c[n + 3] * p[2]; for (let i = 0; i < n; i++) v += c[i] * len(sub(p, src[i])); return v; });
}

/* ---------- primitivas ---------- */
const malla = () => ({ pos: [], idx: [] });
const vert = (M, p) => { M.pos.push(p[0], p[1], p[2]); return M.pos.length / 3 - 1; };
function catmull(P, n) { // curva suave que pasa por los puntos de control
  const out = [];
  for (let i = 0; i + 1 < P.length; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1, 2].map((d) => 0.5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3)));
    }
  }
  out.push(P[P.length - 1].slice());
  return out;
}
/* tubo de sección elíptica a lo largo de una línea; rad(f) → [r1, r2] con f∈[0,1]; r1 va según «ref» (por defecto lateral) */
function tubo(C, rad, o = {}) {
  const M = malla(), K = o.k || 14, n = C.length, ref = o.ref || [1, 0, 0], anillos = [];
  const T = C.map((_, i) => unit(sub(C[Math.min(n - 1, i + 1)], C[Math.max(0, i - 1)])));
  let L = 0; const s = [0]; for (let i = 1; i < n; i++) { L += len(sub(C[i], C[i - 1])); s.push(L); }
  const marco = (i) => { const r = typeof ref === 'function' ? ref(i) : ref; let A = sub(r, mul(T[i], dot(r, T[i]))); if (len(A) < 1e-3) A = cross(T[i], [0, 0, 1]); A = unit(A); return [A, cross(T[i], A)]; };
  const anillo = (c, A, B, r) => { const a = []; for (let k = 0; k < K; k++) { const t = (k / K) * Math.PI * 2; a.push(vert(M, add(c, add(mul(A, r[0] * Math.cos(t)), mul(B, r[1] * Math.sin(t)))))); } return a; };
  const tapa = (i, signo) => { // cúpula elíptica
    const [A, B] = marco(i), r = rad(s[i] / L), h = o.cupula !== undefined ? o.cupula : Math.min(r[0], r[1]), out = [];
    for (let j = 1; j <= 3; j++) { const f = Math.cos((j / 4) * Math.PI / 2), d = Math.sin((j / 4) * Math.PI / 2) * h; out.push(anillo(add(C[i], mul(T[i], signo * d)), A, B, [r[0] * f, r[1] * f])); }
    return { an: out, polo: vert(M, add(C[i], mul(T[i], signo * h))) };
  };
  for (let i = 0; i < n; i++) { const [A, B] = marco(i); anillos.push(anillo(C[i], A, B, rad(s[i] / L))); }
  const unir = (a, b) => { for (let k = 0; k < K; k++) { const k2 = (k + 1) % K; M.idx.push(a[k], b[k], b[k2], a[k], b[k2], a[k2]); } };
  const cerrar = (a, p) => { for (let k = 0; k < K; k++) M.idx.push(a[k], a[(k + 1) % K], p); };
  for (let i = 0; i + 1 < n; i++) unir(anillos[i], anillos[i + 1]);
  if (o.tapas !== false && o.tapa0 !== false) { const t = tapa(0, -1); let prev = anillos[0]; for (const a of t.an) { unir(a, prev); prev = a; } cerrar(prev, t.polo); }
  if (o.tapas !== false && o.tapa1 !== false) { const t = tapa(n - 1, 1); let prev = anillos[n - 1]; for (const a of t.an) { unir(prev, a); prev = a; } cerrar(prev, t.polo); }
  return M;
}
function elipsoide(c, r, ejes, o = {}) { // ejes: tres vectores unitarios; r: tres radios
  const M = malla(), nu = o.nu || 18, nv = o.nv || 10, E = ejes || [[1, 0, 0], [0, 1, 0], [0, 0, 1]], ids = [];
  for (let j = 0; j <= nv; j++) {
    const v = (j / nv) * Math.PI, fila = [];
    for (let i = 0; i < nu; i++) {
      const u = (i / nu) * Math.PI * 2, l = [Math.sin(v) * Math.cos(u) * r[0], Math.sin(v) * Math.sin(u) * r[1], Math.cos(v) * r[2]];
      fila.push(vert(M, add(c, add(add(mul(E[0], l[0]), mul(E[1], l[1])), mul(E[2], l[2])))));
    }
    ids.push(fila);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const i2 = (i + 1) % nu, a = ids[j][i], b = ids[j][i2], cc = ids[j + 1][i], d = ids[j + 1][i2]; M.idx.push(a, cc, d, a, d, b); }
  return M;
}
const espejoX = (M) => { const pos = M.pos.slice(); for (let i = 0; i < pos.length; i += 3) pos[i] = -pos[i]; const idx = []; for (let t = 0; t < M.idx.length; t += 3) idx.push(M.idx[t], M.idx[t + 2], M.idx[t + 1]); return { pos, idx }; };
const juntar = (...Ms) => { const out = malla(); for (const M of Ms) { const b = out.pos.length / 3; out.pos.push(...M.pos); for (const i of M.idx) out.idx.push(i + b); } return out; };

/* ---------- marco de la vulva: s = cm a lo largo del suelo de la hendidura (de la comisura anterior al periné) ---------- */
// puntos del suelo en la línea media (y, z), medidos sobre la salida pélvica ya colocada: sínfisis (borde inferior y≈80,6 z≈7,5),
// tuberosidades isquiáticas (y≈78,9) y la piel perineal del modelo (y≈77–78).
const SUELO = [[83.4, 11.95], [80.8, 10.0], [79.95, 9.35], [78.75, 7.75], [78.2, 5.9], [77.75, 4.9], [77.25, 4.0]];
function marcoVulva() {
  const P = catmull(SUELO.map(([y, z]) => [0, y, z]), 24), s = [0];
  for (let i = 1; i < P.length; i++) s.push(s[i - 1] + len(sub(P[i], P[i - 1])));
  const L = s[s.length - 1];
  const en = (q) => { // punto y tangente del suelo en la abscisa q
    q = Math.max(0, Math.min(L, q)); let i = 1; while (i < s.length - 1 && s[i] < q) i++;
    const f = (q - s[i - 1]) / (s[i] - s[i - 1] || 1), p = add(P[i - 1], mul(sub(P[i], P[i - 1]), f)), t = unit(sub(P[i], P[i - 1]));
    return { p, t, n: [0, t[2], -t[1]] }; // n: normal hacia fuera (abajo y adelante)
  };
  const W = (q, x, h) => { const e = en(q); return add(add(e.p, [x, 0, 0]), mul(e.n, h)); };
  const abscisa = (yz) => { let b = 0, bd = 1e9; for (let i = 0; i < P.length; i++) { const d = Math.hypot(P[i][1] - yz[0], P[i][2] - yz[1]); if (d < bd) { bd = d; b = s[i]; } } return b; };
  return { L, en, W, abscisa };
}

module.exports = function femenino(meshes, leer, pseudo, mover) {
  let n = 0;
  const pon = (nombre, M, extra) => { const b = caja(M.pos); meshes.push(pseudo(nombre, { pos: M.pos, idx: M.idx, mn: b.mn, mx: b.mx }, Object.assign({ sexo: 'f' }, extra))); n++; };
  /* ---- pelvis y órganos pélvicos del HRA ---- */
  const W = tps(SRC, DST), org = {};
  for (const f of ['VH_F_Pelvis', 'VH_F_Uterus', 'VH_F_Ovary_L', 'VH_F_Ovary_R', 'VH_F_Fallopian_Tube_L', 'VH_F_Fallopian_Tube_R', 'VH_F_Urinary_Bladder'])
    for (const h of leer(f)) { if (/spongy/.test(h.name)) continue; mover(h, (x, y, z) => W([x, y, z])); meshes.push(pseudo(h.name, h, { sexo: 'f' })); org[h.name.replace(/^VH_F_/, '')] = h; n++; }
  const centro = (h) => { if (!h) return null; let c = [0, 0, 0]; const k = h.pos.length / 3; for (let i = 0; i < h.pos.length; i += 3) c = add(c, [h.pos[i], h.pos[i + 1], h.pos[i + 2]]); return mul(c, 1 / k); };
  const cuello = centro(org.urinary_bladder_neck_smooth_muscle) || [-0.4, 81.5, 6.0];
  const oriL = centro(org.ureteral_orifice_L) || [1.65, 84.12, 6.32], oriR = centro(org.ureteral_orifice_R) || [-2.42, 84.3, 6.0];
  const union = centro(org.cervicovaginal_junction) || [-0.37, 84.55, 3.91];
  /* ---- mama (izquierda; la derecha se dibuja reflejada) ---- */
  const aplicar = (T, p) => { const q = sub(p, T.o); return add(T.t, mul([dot(T.R[0], q), dot(T.R[1], q), dot(T.R[2], q)], T.s)); };
  let alturaMama = null;
  for (const h of leer('VH_F_Mammary_Gland_L')) {
    mover(h, (x, y, z) => aplicar(MAMA, [x, y, z]));
    const k = h.name.replace(/^VH_F_/, '').replace(/_L$/, '').toLowerCase();
    meshes.push(pseudo(h.name, h, { key: 'hra_mama_' + k, side: 'left', lado: 'L', sexo: 'f' })); n++;
    if (k === 'fat') alturaMama = campoAltura(h);
  }
  /* ---- silueta del tórax: la piel de Z-Anatomy se subdivide y se levanta lo que la mama sobresale (desplazamiento suavizado) ---- */
  if (alturaMama) {
    const cand = meshes.filter((m) => m.sys === 'regions' && m.mx[1] > 110 && m.mn[1] < 145 && m.mx[2] > 8 && !/hair/.test(m.key));
    const piel = campoAltura({ pos: [].concat(...cand.map((m) => Array.from(m.pos))), idx: [].concat(...cand.map((m, i) => { const b = cand.slice(0, i).reduce((s, q) => s + q.pos.length / 3, 0); const o = []; for (let t = 0; t < m.idx.length; t += 3) if (!m.mat || !m.mat[t / 3] || m.mat[t / 3].key !== 'skin-in') o.push(m.idx[t] + b, m.idx[t + 1] + b, m.idx[t + 2] + b); return o; })) }, -2);
    const D = campoSuave((x, y) => { const h = alturaMama(x, y), z = piel(x, y); return h === null || z === null ? 0 : Math.max(0, h + 0.3 - z); }, [0, 20], [110, 145], 0.4, 3);
    for (const m of cand) {
      if (!verts(m).some((p) => D(Math.abs(p[0]), p[1]) > 0.05)) continue;
      const d = subdividir(m, 0.7), pos = d.pos, N = normales({ pos, idx: d.idx });
      for (let i = 0; i < pos.length; i += 3) { const w = Math.min(1, Math.max(0, (N[i + 2] + 0.1) / 0.5)); pos[i + 2] += D(Math.abs(pos[i]), pos[i + 1]) * (m.mat ? 1 : w); }
      const b = caja(pos);
      meshes.push(Object.assign({}, m, { id: 'hra.fem_piel_' + m.key + '_' + m.lado, key: 'fem_piel_torax', sys: 'hra', pos, idx: d.idx, mat: d.mat, mn: b.mn, mx: b.mx, sexo: 'f' }));
      m.sexo = 'm'; n++;
    }
  }
  /* ---- piezas modeladas ---- */
  const V = marcoVulva(), sM = V.abscisa([78.75, 7.75]), sI = V.abscisa([78.2, 5.9]), sF = V.abscisa([77.75, 4.9]), sG = V.abscisa([79.95, 9.35]), sH = V.abscisa([80.8, 10.0]), L = V.L;
  const lado = (nombre, M, clave) => { pon(nombre + '_L', M, { key: clave, side: 'left', lado: 'L' }); pon(nombre + '_R', espejoX(M), { key: clave, side: 'right', lado: 'R' }); };
  const medio = (nombre, M, clave) => pon(nombre, M, { key: clave, side: '', lado: '' });
  const curvaV = (s0, s1, fx, fh, k = 24) => { const C = []; for (let i = 0; i <= k; i++) { const q = lerp(s0, s1, i / k); C.push(V.W(q, fx(q), fh(q))); } return C; };
  const refV = (C) => (i) => [1, 0, 0];
  // vagina: de la cúpula (alrededor de la unión cervicovaginal) al introito; tubo abierto abajo
  const Ivag = V.W(sI, 0, 0);
  const vag = catmull([add(union, [0.07, 0.05, -0.7]), [-0.2, 83.0, 3.85], [-0.1, 80.6, 4.9], Ivag], 10);
  medio('vagina', tubo(vag, (f) => [tabla([[0, 1.8], [0.3, 1.55], [0.65, 1.25], [1, 1.0]])(f), tabla([[0, 0.9], [0.3, 0.7], [0.65, 0.55], [1, 0.6]])(f)], { k: 20, tapa1: false, cupula: 0.8 }), 'fem_vagina');
  // uretra femenina (≈3,5–4 cm): del cuello vesical al meato, por detrás y debajo de la sínfisis
  const Mea = V.W(sM, 0, 0);
  medio('uretra', tubo(catmull([cuello, [-0.2, 79.9, 6.4], Mea], 10), (f) => [0.32 - 0.07 * f, 0.32 - 0.07 * f], { k: 12, tapa1: false }), 'fem_uretra');
  const en = (q) => V.en(q);
  const aro = (c, nrm, r1, r2, g, k = 20) => { // anillo (toro) en el plano de normal nrm
    const A = [1, 0, 0], B = unit(cross(nrm, A)), C = []; for (let i = 0; i <= k; i++) { const t = (i / k) * Math.PI * 2; C.push(add(c, add(mul(A, r1 * Math.cos(t)), mul(B, r2 * Math.sin(t))))); }
    C[k] = C[0].slice(); return tubo(C, () => [g, g], { k: 8, tapas: false, ref: nrm });
  };
  medio('meato', aro(Mea, en(sM).n, 0.26, 0.2, 0.06), 'fem_meato');
  medio('himen', aro(Ivag, en(sI).n, 1.0, 0.58, 0.09), 'fem_himen');
  // vestíbulo: suelo entre los labios menores, con los orificios uretral y vaginal
  const xMen = tabla([[sH, 0.3], [sG, 0.55], [sM, 0.85], [sI, 1.2], [sF - 0.3, 0.8], [sF, 0.3]]);
  {
    const M = malla(), ns = 40, nx = 10, s0 = sH + 0.25, s1 = sF - 0.05, id = [];
    for (let i = 0; i <= ns; i++) { const q = lerp(s0, s1, i / ns), w = xMen(q) - 0.06, fila = []; for (let j = 0; j <= nx; j++) fila.push(vert(M, V.W(q, lerp(-w, w, j / nx), -0.02))); id.push(fila); }
    const hueco = (q, x) => (x / 1.02) ** 2 + ((q - sI) / 0.6) ** 2 < 1 || (x / 0.24) ** 2 + ((q - sM) / 0.22) ** 2 < 1;
    for (let i = 0; i < ns; i++) for (let j = 0; j < nx; j++) {
      const q = lerp(s0, s1, (i + 0.5) / ns), w = xMen(q) - 0.06, x = lerp(-w, w, (j + 0.5) / nx);
      if (!hueco(q, x)) M.idx.push(id[i][j], id[i + 1][j], id[i + 1][j + 1], id[i][j], id[i + 1][j + 1], id[i][j + 1]);
    }
    medio('vestibulo', M, 'fem_vestibulo');
  }
  // labios menores y mayores
  lado('labio_menor', tubo(curvaV(sH - 0.1, sF + 0.05, (q) => xMen(q) + 0.05, () => 0.32), (f) => { const a = Math.sin(Math.PI * Math.min(1, Math.max(0, f))) ** 0.5; return [0.1 + 0.04 * a, 0.12 + 0.36 * a]; }, { k: 10 }), 'fem_labio_menor');
  const Wv = tabla([[0, 3.3], [2, 3.0], [4, 2.6], [6, 2.4], [8, 2.1], [sF, 1.5], [L, 0.9]]), Lm = tabla([[0, 0.1], [1.5, 0.3], [3, 0.55], [5, 0.8], [8, 0.9], [sF, 0.55], [L, 0]]);
  lado('labio_mayor', tubo(curvaV(0.7, sF + 0.4, (q) => 0.47 * Wv(q), (q) => 0.45 * Lm(q)), (f) => { const q = lerp(0.7, sF + 0.4, f), a = Math.sin(Math.PI * f) ** 0.45; return [(0.24 * Wv(q)) * a + 0.05, (0.42 * Lm(q) + 0.1) * a + 0.05]; }, { k: 16 }), 'fem_labio_mayor');
  // clítoris: glande y capuchón (prepucio); cuerpo y pilares sobre las ramas isquiopubianas
  const G = V.W(sG, 0, 0.2);
  medio('glande_clitoris', juntar(elipsoide(G, [0.3, 0.3, 0.3]), elipsoide(V.W(sG - 0.3, 0, 0.38), [0.5, 0.5, 0.22], [[1, 0, 0], en(sG).t, en(sG).n], { nu: 16, nv: 8 })), 'fem_clitoris');
  lado('pilar_clitoris', tubo(catmull([G, [0.12, 80.8, 9.35], [0.55, 80.55, 8.55], [1.25, 79.95, 7.2], [2.3, 79.6, 5.85], [3.25, 78.95, 4.7]], 8), (f) => { const r = tabla([[0, 0.28], [0.2, 0.32], [0.45, 0.3], [0.75, 0.22], [1, 0.12]])(f); return [r, r]; }, { k: 12 }), 'fem_pilar_clitoris');
  // bulbos del vestíbulo y glándulas vestibulares mayores (Bartholin)
  lado('bulbo', tubo(curvaV(sG + 0.4, sI + 0.45, (q) => tabla([[sG, 0.95], [sM, 1.35], [sI + 0.5, 1.5]])(q), () => -0.7), (f) => [0.22 + 0.16 * f, 0.3 + 0.2 * f], { k: 12 }), 'fem_bulbo');
  { const c = V.W(sI + 0.6, 1.45, -0.6); lado('bartholin', elipsoide(c, [0.42, 0.5, 0.36], [[1, 0, 0], en(sI + 0.6).t, en(sI + 0.6).n], { nu: 14, nv: 8 }), 'fem_bartholin'); }
  // cuerpo perineal (núcleo fibroso central del periné)
  const Cp = V.W(Math.min(L - 0.2, sF + 0.75), 0, -1.15);
  medio('cuerpo_perineal', elipsoide(Cp, [1.05, 0.85, 0.85], [[1, 0, 0], en(sF + 0.75).t, en(sF + 0.75).n]), 'fem_cuerpo_perineal');
  // músculos superficiales del periné
  lado('bulboesponjoso', tubo(curvaV(Math.min(L - 0.3, sF + 0.6), sG + 0.2, (q) => tabla([[sG, 0.45], [sM, 1.45], [sI, 1.85], [sF, 1.2], [L, 0.5]])(q), (q) => tabla([[sG, -0.55], [sI, -0.75], [L, -1.0]])(q)), (f) => [0.17, 0.36 - 0.12 * Math.abs(f - 0.5)], { k: 10 }), 'fem_bulboesponjoso');
  lado('isquiocavernoso', tubo(catmull([[4.4, 78.75, 3.2], [3.3, 78.75, 4.6], [2.35, 79.3, 5.85], [1.35, 79.65, 7.15], [0.7, 80.1, 8.3]], 8), (f) => { const r = 0.32 - 0.14 * f; return [r, r * 0.8]; }, { k: 10 }), 'fem_isquiocavernoso');
  lado('transverso_perine', tubo(catmull([[4.5, 78.95, 2.35], [2.6, 78.7, 2.95], add(Cp, [0.7, 0, 0])], 8), () => [0.2, 0.28], { k: 10, ref: [0, 1, 0] }), 'fem_transverso_perine');
  // monte del pubis (almohadilla grasa delante de la sínfisis)
  { const nm = unit([0, -0.48, 0.88]), ty = unit(cross(nm, [1, 0, 0])); medio('monte_pubis', elipsoide([0, 84.0, 11.45], [2.9, 2.1, 0.75], [[1, 0, 0], ty, nm]), 'fem_monte_pubis'); }
  // tramo pélvico del uréter: del corte del uréter de Z-Anatomy (y=88,8) a los orificios ureterales del HRA, por fuera del cuello uterino
  for (const [lt, ori] of [['l', oriL], ['r', oriR]]) {
    const U = meshes.find((m) => m.id === 'visceral.ureter_' + lt); if (!U) continue;
    let c = [0, 0, 0], k = 0; for (let i = 0; i < U.pos.length; i += 3) if (Math.abs(U.pos[i + 1] - 88.8) < 0.35) { c = add(c, [U.pos[i], U.pos[i + 1], U.pos[i + 2]]); k++; }
    if (!k) continue; c = mul(c, 1 / k);
    const sg = lt === 'l' ? 1 : -1, C = catmull([c, [sg * 3.1, 86.7, 3.4], add(ori, [sg * 0.35, 0.25, -0.35])], 10);
    pon('ureter_f_' + lt, tubo(C, () => [0.24, 0.24], { k: 10 }), { key: 'fem_ureter', side: lt === 'l' ? 'left' : 'right', lado: lt.toUpperCase() });
  }
  /* ---- silueta de la piel en la región urogenital ---- */
  {
    const M = malla(), ns = 44, nx = 24, id = [];
    const perfil = (a) => (a < 0.9 ? Math.sin((Math.PI * a) / 0.9) ** 0.6 : -3 * (a - 0.9));
    for (let i = 0; i <= ns; i++) {
      const q = (L * i) / ns, w = Wv(q), fila = [];
      for (let j = 0; j <= nx; j++) { const v = lerp(-1, 1, j / nx); fila.push(vert(M, V.W(q, v * w, Lm(q) * perfil(Math.abs(v)) + 0.05))); }
      id.push(fila);
    }
    for (let i = 0; i < ns; i++) for (let j = 0; j < nx; j++) M.idx.push(id[i][j], id[i][j + 1], id[i + 1][j + 1], id[i][j], id[i + 1][j + 1], id[i + 1][j]);
    medio('piel_vulva', M, 'fem_piel_vulva');
  }
  const MASC = /^(urogenital_region|urinary_bladder|prostate|seminal_gland|testis|epididymis|ductus_deferens|ejaculatory_duct|corpus_cavernosum_of_penis|corpus_spongiosum_of_penis|glans_penis|urethra|(left|right)_testicular_(artery|vein)|dorsal_artery_of_penis|deep_dorsal_vein_of_penis|superficial_dorsal_veins_of_penis|hip_bone|sacrum|coccyx)$/;
  const huesoM = new Set(), cl = (p) => Math.floor(p[0] / 0.5) + ',' + Math.floor(p[1] / 0.5) + ',' + Math.floor(p[2] / 0.5);
  for (const m of meshes) if (m.sys !== 'hra' && MASC.test(m.key)) { m.sexo = 'm'; if (/^(hip_bone|sacrum|coccyx)$/.test(m.key)) for (const p of verts(m)) huesoM.add(cl(p)); }
  let nIns = 0;
  for (const m of meshes) {
    if (m.sys !== 'insertions') continue;
    const V = verts(m); let k = 0;
    for (const p of V) { let f = false; for (let a = -1; a <= 1 && !f; a++) for (let b = -1; b <= 1 && !f; b++) for (let c = -1; c <= 1 && !f; c++) f = huesoM.has(cl([p[0] + a * 0.5, p[1] + b * 0.5, p[2] + c * 0.5])); if (f) k++; }
    if (k > V.length * 0.5) { m.sexo = 'm'; nIns++; }
  }
  console.log('  modo femenino: inserciones sobre la pelvis masculina', nIns);
  console.log('  modo femenino: mallas', n, '· vulva', L.toFixed(1), 'cm (meato', sM.toFixed(1), 'introito', sI.toFixed(1), ')');
  return n;
};
function caja(P) { const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (let i = 0; i < P.length; i += 3) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], P[i + k]); mx[k] = Math.max(mx[k], P[i + k]); } return { mn, mx }; }
function normales(m) {
  const P = m.pos, I = m.idx, N = new Float64Array(P.length);
  for (let t = 0; t < I.length; t += 3) {
    const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, u = [P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]], v = [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]], x = cross(u, v);
    for (const o of [a, b, c]) { N[o] += x[0]; N[o + 1] += x[1]; N[o + 2] += x[2]; }
  }
  for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l; }
  return N;
}
function verts(m) { const V = []; for (let i = 0; i < m.pos.length; i += 3) V.push([m.pos[i], m.pos[i + 1], m.pos[i + 2]]); return V; }
const maxSuave = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + (h * h * k) / 4; };
/* campo de alturas z(x, y) de la cara anterior de una malla cerrada (rejilla de 0,4 cm) */
function campoAltura(h, umbral = -0.3) {
  const N = normales(h), G = new Map(), D = 0.4, kk = (i, j) => i + ',' + j;
  for (let t = 0; t < h.idx.length; t += 3) {
    const v = [0, 1, 2].map((j) => h.idx[t + j]); let nz = 0; for (const a of v) nz += N[a * 3 + 2];
    if (nz / 3 < umbral) continue;
    const P = v.map((a) => [h.pos[a * 3], h.pos[a * 3 + 1], h.pos[a * 3 + 2]]), L = Math.max(len(sub(P[0], P[1])), len(sub(P[1], P[2])), len(sub(P[0], P[2]))), m = Math.max(1, Math.ceil(L / (D * 0.5)));
    for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) {
      const a = i / m, b = j / m, c = 1 - a - b, p = add(add(mul(P[0], a), mul(P[1], b)), mul(P[2], c)), q = kk(Math.round(p[0] / D), Math.round(p[1] / D));
      if (!(G.get(q) >= p[2])) G.set(q, p[2]);
    }
  }
  return (x, y) => {
    const fx = x / D, fy = y / D, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j;
    const z = [G.get(kk(i, j)), G.get(kk(i + 1, j)), G.get(kk(i, j + 1)), G.get(kk(i + 1, j + 1))];
    if (z.some((q) => q === undefined)) { const q = G.get(kk(Math.round(fx), Math.round(fy))); return q === undefined ? null : q; }
    return lerp(lerp(z[0], z[1], u), lerp(z[2], z[3], u), v);
  };
}
/* subdivisión 1→4 hasta que ninguna arista supere «max» cm (conserva el material de cada triángulo) */
function subdividir(m, max) {
  let pos = Array.from(m.pos), idx = Array.from(m.idx), mat = m.mat.slice();
  for (let nivel = 0; nivel < 4; nivel++) {
    let larga = false;
    for (let t = 0; t < idx.length && !larga; t += 3) for (let k = 0; k < 3; k++) { const a = idx[t + k] * 3, b = idx[t + (k + 1) % 3] * 3; if (Math.hypot(pos[a] - pos[b], pos[a + 1] - pos[b + 1], pos[a + 2] - pos[b + 2]) > max) larga = true; }
    if (!larga) break;
    const medio = new Map(), ni = [], nm = [];
    const md = (a, b) => { const q = a < b ? a + ',' + b : b + ',' + a; let v = medio.get(q); if (v === undefined) { v = pos.length / 3; pos.push((pos[a * 3] + pos[b * 3]) / 2, (pos[a * 3 + 1] + pos[b * 3 + 1]) / 2, (pos[a * 3 + 2] + pos[b * 3 + 2]) / 2); medio.set(q, v); } return v; };
    for (let t = 0; t < idx.length; t += 3) {
      const [a, b, c] = [idx[t], idx[t + 1], idx[t + 2]], ab = md(a, b), bc = md(b, c), ca = md(c, a);
      ni.push(a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca); const q = mat[t / 3]; nm.push(q, q, q, q);
    }
    idx = ni; mat = nm;
  }
  return { pos, idx, mat };
}
/* muestrea f(x, y) en una rejilla y la suaviza (cajas sucesivas ≈ gaussiana); devuelve un interpolador bilineal */
function campoSuave(f, [x0, x1], [y0, y1], D, r) {
  const nx = Math.ceil((x1 - x0) / D) + 1, ny = Math.ceil((y1 - y0) / D) + 1;
  let A = new Float64Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) A[j * nx + i] = f(x0 + i * D, y0 + j * D);
  for (let pas = 0; pas < 3; pas++) for (const eje of [0, 1]) {
    const B = new Float64Array(A.length);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      let s = 0, k = 0;
      for (let d = -r; d <= r; d++) { const ii = eje ? i : i + d, jj = eje ? j + d : j; if (ii < 0 || jj < 0 || ii >= nx || jj >= ny) continue; s += A[jj * nx + ii]; k++; }
      B[j * nx + i] = s / k;
    }
    A = B;
  }
  return (x, y) => {
    const fx = (x - x0) / D, fy = (y - y0) / D, i = Math.floor(fx), j = Math.floor(fy);
    if (i < 0 || j < 0 || i + 1 >= nx || j + 1 >= ny) return 0;
    const u = fx - i, v = fy - j;
    return lerp(lerp(A[j * nx + i], A[j * nx + i + 1], u), lerp(A[(j + 1) * nx + i], A[(j + 1) * nx + i + 1], u), v);
  };
}
