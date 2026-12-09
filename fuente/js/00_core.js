'use strict';
/* =====================================================================
   NÚCLEO: matemática vectorial y generación de geometría procedural
   ===================================================================== */
const V3 = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
  addS: (a, b, s) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a) => Math.hypot(a[0], a[1], a[2]),
  dist: (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]),
  norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
};
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const smooth = (t) => t * t * (3 - 2 * t);
const D2R = Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t;

/* Calidad geométrica: multiplica la subdivisión de tubos, elipsoides y láminas.
   Alta en equipos normales; ahorro en dispositivos muy modestos (o si el usuario lo elige). */
const GQ = (() => {
  let q = null;
  try { q = typeof localStorage !== 'undefined' ? localStorage.getItem('medatlas.gq') : null; } catch (e) { /* sin almacenamiento */ }
  if (q) return clamp(+q || 1, 0.8, 2);
  const nav = typeof navigator !== 'undefined' ? navigator : {};
  const mem = nav.deviceMemory || 4, cores = nav.hardwareConcurrency || 4;
  return mem <= 2 || cores <= 2 ? 1 : 1.5;
})();
const gq = (n, min) => Math.max(min || 3, Math.round(n * GQ));

/* Interpolación de tabla [[x, y], ...] (x ascendente) */
function interp(tab, x) {
  if (x <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) {
    if (x <= tab[i][0]) {
      const t = (x - tab[i - 1][0]) / (tab[i][0] - tab[i - 1][0]);
      return lerp(tab[i - 1][1], tab[i][1], smooth(t));
    }
  }
  return tab[tab.length - 1][1];
}

/* ---------- Catmull-Rom centrípeta ---------- */
function crSeg(p0, p1, p2, p3, t) {
  const d = (a, b) => Math.pow(Math.max(V3.dist(a, b), 1e-4), 0.5);
  const t0 = 0, t1 = t0 + d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
  const tt = t1 + (t2 - t1) * t;
  const L = (a, b, ta, tb) => {
    const w = (tt - ta) / (tb - ta);
    return [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, a[2] + (b[2] - a[2]) * w];
  };
  const A1 = L(p0, p1, t0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3);
  const B1 = L(A1, A2, t0, t2), B2 = L(A2, A3, t1, t3);
  return L(B1, B2, t1, t2);
}

/* Muestrea una curva por longitud de arco. Devuelve puntos, fracción s y
   índice de control k (fraccionario) de cada muestra. */
function curve(pts, n, closed) {
  const m = pts.length;
  if (m === 1) return { p: Array(n).fill(pts[0]), s: Array.from({ length: n }, (_, i) => i / Math.max(1, n - 1)), k: Array(n).fill(0), len: 0 };
  const segs = closed ? m : m - 1;
  const get = (i) => {
    if (closed) return pts[(i + m) % m];
    if (i < 0) return V3.sub(V3.mul(pts[0], 2), pts[1]);
    if (i >= m) return V3.sub(V3.mul(pts[m - 1], 2), pts[m - 2]);
    return pts[i];
  };
  const dense = [], dk = [], SUB = 14;
  for (let s = 0; s < segs; s++) {
    const p0 = get(s - 1), p1 = get(s), p2 = get(s + 1), p3 = get(s + 2);
    for (let j = 0; j < SUB; j++) { const t = j / SUB; dense.push(crSeg(p0, p1, p2, p3, t)); dk.push(s + t); }
  }
  dense.push(closed ? pts[0] : pts[m - 1]); dk.push(segs);
  const cum = [0];
  for (let i = 1; i < dense.length; i++) cum.push(cum[i - 1] + V3.dist(dense[i], dense[i - 1]));
  const total = cum[cum.length - 1];
  const out = [], S = [], K = [];
  if (total < 1e-6) { for (let i = 0; i < n; i++) { out.push(pts[0]); S.push(i / Math.max(1, n - 1)); K.push(0); } return { p: out, s: S, k: K, len: 0 }; }
  let j = 0;
  for (let i = 0; i < n; i++) {
    const target = closed ? (total * i) / n : (total * i) / (n - 1);
    while (j < cum.length - 2 && cum[j + 1] < target) j++;
    const seg = cum[j + 1] - cum[j] || 1;
    const w = clamp((target - cum[j]) / seg, 0, 1);
    out.push(V3.lerp(dense[j], dense[j + 1], w));
    S.push(target / total);
    K.push(dk[j] + (dk[j + 1] - dk[j]) * w);
  }
  return { p: out, s: S, k: K, len: total };
}

function polyLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += V3.dist(pts[i], pts[i - 1]); return L; }

/* ---------- Malla a partir de una rejilla de puntos ---------- */
function gridGeo(rows, wrap) {
  const R = rows.length, C = rows[0].length;
  const cols = wrap ? C + 1 : C;
  const nv = R * cols;
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2);
  let cx = 0, cy = 0, cz = 0;
  for (const r of rows) for (const p of r) { cx += p[0]; cy += p[1]; cz += p[2]; }
  const cnt = R * C; cx /= cnt; cy /= cnt; cz /= cnt;
  const P = (i, j) => rows[clamp(i, 0, R - 1)][wrap ? ((j % C) + C) % C : clamp(j, 0, C - 1)];
  for (let i = 0; i < R; i++) {
    for (let j = 0; j < cols; j++) {
      const p = P(i, j);
      const k = i * cols + j;
      pos[k * 3] = p[0]; pos[k * 3 + 1] = p[1]; pos[k * 3 + 2] = p[2];
      const du = V3.sub(P(i, j + 1), P(i, j - 1));
      let dv = V3.sub(P(i + 1, j), P(i - 1, j));
      let n = V3.cross(du, dv);
      if (V3.len(n) < 1e-7) {
        // fila colapsada (polo/punta): usar dirección desde la fila vecina
        const nb = i === 0 ? P(1, j) : i === R - 1 ? P(R - 2, j) : null;
        n = nb ? V3.sub(p, nb) : [p[0] - cx, p[1] - cy, p[2] - cz];
        if (V3.len(n) < 1e-7) n = [0, 1, 0];
      }
      n = V3.norm(n);
      nor[k * 3] = n[0]; nor[k * 3 + 1] = n[1]; nor[k * 3 + 2] = n[2];
      uv[k * 2] = R > 1 ? i / (R - 1) : 0;
      uv[k * 2 + 1] = wrap ? j / C : j / Math.max(1, C - 1);
    }
  }
  const idx = [];
  for (let i = 0; i < R - 1; i++) {
    for (let j = 0; j < cols - 1; j++) {
      const a = i * cols + j, b = a + 1, c = a + cols, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  return { pos, nor, uv, idx: new Uint16Array(idx) };
}

/* ---------- Tubo a lo largo de una curva ----------
   o.r: número | array por punto de control | función(s,k)
   o.flat: relación eje menor/mayor (eje menor orientado según o.up)
   o.up: vector o función(p,s) => dirección del eje menor (p.ej. hacia afuera)
   o.cap: largo relativo de la tapa redondeada (0 = plana)          */
function tube(pts, o = {}) {
  const rad = gq(o.rad || 10, 5), closed = !!o.closed;
  const L = polyLen(pts) + (closed ? V3.dist(pts[0], pts[pts.length - 1]) : 0);
  const n = o.n || clamp(Math.round(L / (o.step || 0.7)), 4, 140);
  const C = curve(pts, n, closed);
  const N = C.p.length;
  const rv = (i) => {
    const r = o.r === undefined ? 1 : o.r;
    if (typeof r === 'function') return r(C.s[i], C.k[i]);
    if (Array.isArray(r)) {
      const k = C.k[i], k0 = Math.floor(k), k1 = Math.min(r.length - 1, k0 + 1);
      return lerp(r[Math.min(k0, r.length - 1)], r[k1], smooth(k - k0));
    }
    return r;
  };
  const fv = (i) => (typeof o.flat === 'function' ? o.flat(C.s[i]) : o.flat || 1);
  const T = [];
  for (let i = 0; i < N; i++) {
    let a, b;
    if (closed) { a = C.p[(i - 1 + N) % N]; b = C.p[(i + 1) % N]; }
    else { a = C.p[Math.max(0, i - 1)]; b = C.p[Math.min(N - 1, i + 1)]; }
    T.push(V3.norm(V3.sub(b, a)));
  }
  const Nn = [], Bn = [];
  for (let i = 0; i < N; i++) {
    let nn;
    if (o.up) {
      const u = typeof o.up === 'function' ? o.up(C.p[i], C.s[i]) : o.up;
      nn = V3.sub(u, V3.mul(T[i], V3.dot(u, T[i])));
      if (V3.len(nn) < 1e-4) nn = i > 0 ? Nn[i - 1] : [1, 0, 0];
    } else if (i === 0) {
      const t = T[0];
      const ax = Math.abs(t[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0];
      nn = V3.cross(V3.cross(t, ax), t);
    } else {
      const prev = Nn[i - 1];
      nn = V3.sub(prev, V3.mul(T[i], V3.dot(prev, T[i])));
    }
    nn = V3.norm(nn);
    Nn.push(nn); Bn.push(V3.norm(V3.cross(T[i], nn)));
  }
  const ring = (c, nn, bb, r, f) => {
    const out = [];
    for (let j = 0; j < rad; j++) {
      const th = (j / rad) * Math.PI * 2;
      out.push(V3.add(c, V3.add(V3.mul(nn, Math.cos(th) * r * f), V3.mul(bb, Math.sin(th) * r))));
    }
    return out;
  };
  const rows = [];
  for (let i = 0; i < N; i++) rows.push(ring(C.p[i], Nn[i], Bn[i], rv(i), fv(i)));
  if (closed) { rows.push(rows[0]); }
  else {
    const cap = o.cap === undefined ? 0.8 : o.cap;
    const r0 = rv(0), r1 = rv(N - 1), f0 = fv(0), f1 = fv(N - 1);
    const s0 = V3.addS(C.p[0], T[0], -r0 * cap * 0.55), t0 = V3.addS(C.p[0], T[0], -r0 * cap);
    const s1 = V3.addS(C.p[N - 1], T[N - 1], r1 * cap * 0.55), t1 = V3.addS(C.p[N - 1], T[N - 1], r1 * cap);
    rows.unshift(ring(s0, Nn[0], Bn[0], r0 * (cap > 0 ? 0.8 : 0.5), f0));
    rows.unshift(ring(t0, Nn[0], Bn[0], 0, f0));
    rows.push(ring(s1, Nn[N - 1], Bn[N - 1], r1 * (cap > 0 ? 0.8 : 0.5), f1));
    rows.push(ring(t1, Nn[N - 1], Bn[N - 1], 0, f1));
  }
  return gridGeo(rows, true);
}

/* ---------- Ejes locales ---------- */
function axesY(yDir, zHint) {
  const y = V3.norm(yDir);
  const x = V3.norm(V3.cross(y, zHint || [0, 0, 1]));
  const z = V3.cross(x, y);
  return [x, y, z];
}
function axesZ(zDir, yHint) {
  const z = V3.norm(zDir);
  const x = V3.norm(V3.cross(yHint || [0, 1, 0], z));
  const y = V3.cross(z, x);
  return [x, y, z];
}

/* ---------- Elipsoide / superelipsoide ----------
   o.e1 (vertical) y o.e2 (alrededor): exponentes <1 = más "cuadrado" */
function ell(c, r, o = {}) {
  const nl = gq(o.nl || 14, 6), nm = gq(o.nm || 20, 8);
  const e1 = o.e1 || 1, e2 = o.e2 || 1;
  const ax = o.axes || [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const la0 = (o.latMin === undefined ? -90 : o.latMin) * D2R, la1 = (o.latMax === undefined ? 90 : o.latMax) * D2R;
  const sp = (x, e) => Math.sign(x) * Math.pow(Math.abs(x), e);
  const rows = [];
  for (let i = 0; i <= nl; i++) {
    const lat = la0 + ((la1 - la0) * i) / nl;
    const cl = Math.cos(lat), sl = Math.sin(lat);
    const row = [];
    for (let j = 0; j < nm; j++) {
      const lon = (j / nm) * Math.PI * 2;
      const f = [sp(cl, e1) * sp(Math.sin(lon), e2), sp(sl, e1), sp(cl, e1) * sp(Math.cos(lon), e2)];
      let l = [f[0] * r[0], f[1] * r[1], f[2] * r[2]];
      if (o.deform) l = o.deform(l, f);
      row.push([
        c[0] + ax[0][0] * l[0] + ax[1][0] * l[1] + ax[2][0] * l[2],
        c[1] + ax[0][1] * l[0] + ax[1][1] * l[1] + ax[2][1] * l[2],
        c[2] + ax[0][2] * l[0] + ax[1][2] * l[1] + ax[2][2] * l[2],
      ]);
    }
    rows.push(row);
  }
  return gridGeo(rows, true);
}

/* Elipsoide orientado entre dos puntos (eje largo a->b) */
function ellAB(a, b, rw, rd, o = {}) {
  const c = V3.lerp(a, b, 0.5), h = V3.dist(a, b) / 2;
  const axes = axesY(V3.sub(b, a), o.zHint || [0, 0, 1]);
  return ell(c, [rw, h, rd], Object.assign({}, o, { axes }));
}

/* ---------- Lámina con grosor (músculos planos, huesos planos) ----------
   rows: filas de puntos de control (origen -> inserción). */
function sheet(rows, o = {}) {
  const nu = gq(o.nu || 12, 4), nv = gq(o.nv || 18, 4), th = o.th === undefined ? 1 : o.th;
  const pu = o.pu === undefined ? 0.5 : o.pu, pv = o.pv === undefined ? 0.35 : o.pv;
  const R1 = rows.map((r) => curve(r, nu, false).p);
  const S = Array.from({ length: nv }, () => []);
  for (let j = 0; j < nu; j++) {
    const cc = curve(R1.map((r) => r[j]), nv, false).p;
    for (let i = 0; i < nv; i++) S[i][j] = cc[i];
  }
  const Sg = (i, j) => S[clamp(i, 0, nv - 1)][clamp(j, 0, nu - 1)];
  const loop = [];
  const thMin = o.thMin || 0;
  for (let i = 0; i < nv; i++) {
    const v = i / (nv - 1);
    const top = [], bot = [];
    for (let j = 0; j < nu; j++) {
      const u = j / (nu - 1);
      let n = V3.cross(V3.sub(Sg(i, j + 1), Sg(i, j - 1)), V3.sub(Sg(i + 1, j), Sg(i - 1, j)));
      if (V3.len(n) < 1e-8) n = [0, 0, 1];
      n = V3.norm(n);
      const tv = typeof th === 'function' ? th(u, v) : th;
      const h = Math.max(thMin, tv * Math.pow(Math.sin(Math.PI * u), pu) * Math.pow(Math.max(0, Math.sin(Math.PI * clamp(v, 0, 1))), pv)) * 0.5;
      const off = o.shift ? o.shift * h : 0;
      top.push(V3.addS(S[i][j], n, h + off));
      bot.push(V3.addS(S[i][j], n, -h + off));
    }
    const row = top.slice();
    for (let j = nu - 2; j >= 1; j--) row.push(bot[j]);
    loop.push(row);
  }
  return gridGeo(loop, true);
}

/* ---------- Utilidades de mallas ---------- */
function merge(list) {
  list = list.filter(Boolean);
  let nv = 0, ni = 0;
  for (const g of list) { nv += g.pos.length / 3; ni += g.idx.length; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2);
  const idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  let ov = 0, oi = 0;
  for (const g of list) {
    pos.set(g.pos, ov * 3); nor.set(g.nor, ov * 3); uv.set(g.uv, ov * 2);
    for (let i = 0; i < g.idx.length; i++) idx[oi + i] = g.idx[i] + ov;
    ov += g.pos.length / 3; oi += g.idx.length;
  }
  return { pos, nor, uv, idx };
}

function mirrorX(g) {
  const pos = new Float32Array(g.pos), nor = new Float32Array(g.nor);
  for (let i = 0; i < pos.length; i += 3) { pos[i] = -pos[i]; nor[i] = -nor[i]; }
  return { pos, nor, uv: g.uv, idx: g.idx };
}

/* Divide una malla en varias según una función que clasifica el centroide de cada triángulo */
function splitGeo(g, fn) {
  const groups = {};
  for (let t = 0; t < g.idx.length; t += 3) {
    const a = g.idx[t], b = g.idx[t + 1], c = g.idx[t + 2];
    const cen = [0, 1, 2].map((k) => (g.pos[a * 3 + k] + g.pos[b * 3 + k] + g.pos[c * 3 + k]) / 3);
    const key = fn(cen);
    if (!key) continue;
    (groups[key] = groups[key] || []).push(a, b, c);
  }
  const out = {};
  for (const key in groups) {
    const map = new Map(), tri = groups[key];
    const P = [], N = [], U = [], I = [];
    for (const v of tri) {
      if (!map.has(v)) {
        map.set(v, P.length / 3);
        P.push(g.pos[v * 3], g.pos[v * 3 + 1], g.pos[v * 3 + 2]);
        N.push(g.nor[v * 3], g.nor[v * 3 + 1], g.nor[v * 3 + 2]);
        U.push(g.uv[v * 2], g.uv[v * 2 + 1]);
      }
      I.push(map.get(v));
    }
    out[key] = { pos: new Float32Array(P), nor: new Float32Array(N), uv: new Float32Array(U), idx: new Uint16Array(I) };
  }
  return out;
}

/* Desplaza vértices con una función (p => nuevo p) */
function deformGeo(g, fn) {
  for (let i = 0; i < g.pos.length; i += 3) {
    const p = fn([g.pos[i], g.pos[i + 1], g.pos[i + 2]]);
    g.pos[i] = p[0]; g.pos[i + 1] = p[1]; g.pos[i + 2] = p[2];
  }
  return g;
}

function bounds(g) {
  let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  for (let i = 0; i < g.pos.length; i += 3) {
    for (let k = 0; k < 3; k++) { const v = g.pos[i + k]; if (v < mn[k]) mn[k] = v; if (v > mx[k]) mx[k] = v; }
  }
  const c = V3.lerp(mn, mx, 0.5);
  return { min: mn, max: mx, c, r: Math.max(0.5, V3.dist(mn, mx) / 2) };
}

/* ---------- Matrices 4x4 (column-major) ---------- */
const M4 = {
  persp(fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  },
  lookAt(e, c, up) {
    const z = V3.norm(V3.sub(e, c)), x = V3.norm(V3.cross(up, z)), y = V3.cross(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V3.dot(x, e), -V3.dot(y, e), -V3.dot(z, e), 1]);
  },
  mul(a, b) {
    const o = new Float32Array(16);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k];
      o[i * 4 + j] = s;
    }
    return o;
  },
};
