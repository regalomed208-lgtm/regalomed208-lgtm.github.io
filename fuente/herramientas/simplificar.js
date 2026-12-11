// Simplificación de mallas por métricas de error cuádrico (Garland–Heckbert), con bordes y
// fronteras entre tejidos protegidos. Entrada: {pos, idx, cls}; salida del mismo tipo.
module.exports = function simplificar(m, maxErr, minTris) {
  const nV = m.pos.length / 3, nT0 = m.idx.length / 3;
  const X = Float64Array.from(m.pos), T = Int32Array.from(m.idx), C = Int32Array.from(m.cls || new Array(nT0).fill(0));
  const Q = new Float64Array(nV * 10), W = new Float64Array(nV), aliveT = new Uint8Array(nT0).fill(1), aliveV = new Uint8Array(nV).fill(1), stamp = new Int32Array(nV);
  const VT = Array.from({ length: nV }, () => []);
  const addQ = (v, a, b, c, d, w) => {
    const o = v * 10;
    Q[o] += w * a * a; Q[o + 1] += w * a * b; Q[o + 2] += w * a * c; Q[o + 3] += w * a * d;
    Q[o + 4] += w * b * b; Q[o + 5] += w * b * c; Q[o + 6] += w * b * d; Q[o + 7] += w * c * c; Q[o + 8] += w * c * d; Q[o + 9] += w * d * d;
  };
  const nrm = (a, b, c) => {
    const ux = X[b * 3] - X[a * 3], uy = X[b * 3 + 1] - X[a * 3 + 1], uz = X[b * 3 + 2] - X[a * 3 + 2];
    const vx = X[c * 3] - X[a * 3], vy = X[c * 3 + 1] - X[a * 3 + 1], vz = X[c * 3 + 2] - X[a * 3 + 2];
    return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
  };
  const E = new Map();
  let alive = 0;
  for (let t = 0; t < nT0; t++) {
    const v = [T[t * 3], T[t * 3 + 1], T[t * 3 + 2]], n = nrm(v[0], v[1], v[2]), l = Math.hypot(n[0], n[1], n[2]);
    if (v[0] === v[1] || v[1] === v[2] || v[0] === v[2]) { aliveT[t] = 0; continue; }
    alive++;
    for (const q of v) VT[q].push(t);
    if (l > 1e-12) {
      const a = n[0] / l, b = n[1] / l, c = n[2] / l, d = -(a * X[v[0] * 3] + b * X[v[0] * 3 + 1] + c * X[v[0] * 3 + 2]);
      for (const q of v) { addQ(q, a, b, c, d, l / 2); W[q] += l / 2; }
    }
    for (let k = 0; k < 3; k++) {
      const p = v[k], q = v[(k + 1) % 3], key = p < q ? p * nV + q : q * nV + p;
      const e = E.get(key); if (e) e.push(t); else E.set(key, [t]);
    }
  }
  for (const [key, ts] of E) {
    const p = Math.floor(key / nV), q = key % nV;
    if (ts.length === 2 && C[ts[0]] === C[ts[1]]) continue;
    const ex = X[q * 3] - X[p * 3], ey = X[q * 3 + 1] - X[p * 3 + 1], ez = X[q * 3 + 2] - X[p * 3 + 2], len2 = ex * ex + ey * ey + ez * ez;
    for (const t of ts) {
      const n = nrm(T[t * 3], T[t * 3 + 1], T[t * 3 + 2]);
      let a = ey * n[2] - ez * n[1], b = ez * n[0] - ex * n[2], c = ex * n[1] - ey * n[0];
      const l = Math.hypot(a, b, c); if (l < 1e-14) continue;
      a /= l; b /= l; c /= l;
      const d = -(a * X[p * 3] + b * X[p * 3 + 1] + c * X[p * 3 + 2]), w = len2 * 1.5;
      addQ(p, a, b, c, d, w); addQ(q, a, b, c, d, w);
    }
  }
  // montículo
  let cap = E.size * 4 + 64, hn = 0, hc = new Float64Array(cap), ha = new Int32Array(cap), hb = new Int32Array(cap), hs = new Int32Array(cap), hp = new Float64Array(cap * 3);
  const grow = () => { cap *= 2; const g = (A, k, Ty) => { const B = new Ty(cap * k); B.set(A); return B; }; hc = g(hc, 1, Float64Array); ha = g(ha, 1, Int32Array); hb = g(hb, 1, Int32Array); hs = g(hs, 1, Int32Array); hp = g(hp, 3, Float64Array); };
  const ev = (o1, o2, x, y, z) => {
    let s = 0;
    for (const o of [o1, o2]) s += Q[o] * x * x + 2 * Q[o + 1] * x * y + 2 * Q[o + 2] * x * z + 2 * Q[o + 3] * x + Q[o + 4] * y * y + 2 * Q[o + 5] * y * z + 2 * Q[o + 6] * y + Q[o + 7] * z * z + 2 * Q[o + 8] * z + Q[o + 9];
    return s;
  };
  const R = [0, 0, 0];
  const best = (a, b) => {
    const o1 = a * 10, o2 = b * 10, A = Q[o1] + Q[o2], B = Q[o1 + 1] + Q[o2 + 1], Cc = Q[o1 + 2] + Q[o2 + 2], D = Q[o1 + 4] + Q[o2 + 4], F = Q[o1 + 5] + Q[o2 + 5], G = Q[o1 + 7] + Q[o2 + 7];
    const r1 = -(Q[o1 + 3] + Q[o2 + 3]), r2 = -(Q[o1 + 6] + Q[o2 + 6]), r3 = -(Q[o1 + 8] + Q[o2 + 8]);
    const ax = X[a * 3], ay = X[a * 3 + 1], az = X[a * 3 + 2], bx = X[b * 3], by = X[b * 3 + 1], bz = X[b * 3 + 2];
    const L2 = (ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2;
    const c1 = D * G - F * F, c2 = B * G - F * Cc, c3 = B * F - D * Cc, det = A * c1 - B * c2 + Cc * c3, tr = A + D + G;
    let bc = Infinity;
    const tryP = (x, y, z) => { const e = ev(o1, o2, x, y, z); if (e < bc) { bc = e; R[0] = x; R[1] = y; R[2] = z; } };
    const mx = (ax + bx) / 2, my = (ay + by) / 2, mz = (az + bz) / 2;
    if (Math.abs(det) > 1e-4 * tr * tr * tr) {
      const x = (r1 * c1 - B * (r2 * G - F * r3) + Cc * (r2 * F - D * r3)) / det;
      const y = (A * (r2 * G - F * r3) - r1 * c2 + Cc * (B * r3 - r2 * Cc)) / det;
      const z = (A * (D * r3 - r2 * F) - B * (B * r3 - r2 * Cc) + r1 * c3) / det;
      if ((x - mx) ** 2 + (y - my) ** 2 + (z - mz) ** 2 < L2 * 1.2) tryP(x, y, z);
    }
    if (bc === Infinity) { tryP(mx, my, mz); tryP(ax, ay, az); tryP(bx, by, bz); }
    return Math.max(0, bc) / (W[a] + W[b] + 1e-9) + 4e-6 * L2;
  };
  const push = (a, b) => {
    const c = best(a, b); if (c > maxErr * maxErr * 4) return;
    if (hn >= cap - 1) grow();
    let i = hn++;
    while (i > 0) { const p = (i - 1) >> 1; if (hc[p] <= c) break; hc[i] = hc[p]; ha[i] = ha[p]; hb[i] = hb[p]; hs[i] = hs[p]; hp[i * 3] = hp[p * 3]; hp[i * 3 + 1] = hp[p * 3 + 1]; hp[i * 3 + 2] = hp[p * 3 + 2]; i = p; }
    hc[i] = c; ha[i] = a; hb[i] = b; hs[i] = stamp[a] + stamp[b]; hp[i * 3] = R[0]; hp[i * 3 + 1] = R[1]; hp[i * 3 + 2] = R[2];
  };
  const pop = () => {
    const out = { c: hc[0], a: ha[0], b: hb[0], s: hs[0], p: [hp[0], hp[1], hp[2]] };
    hn--;
    if (hn > 0) {
      const c = hc[hn], a = ha[hn], b = hb[hn], s = hs[hn], p0 = hp[hn * 3], p1 = hp[hn * 3 + 1], p2 = hp[hn * 3 + 2];
      let i = 0;
      for (;;) {
        let k = 2 * i + 1; if (k >= hn) break;
        if (k + 1 < hn && hc[k + 1] < hc[k]) k++;
        if (hc[k] >= c) break;
        hc[i] = hc[k]; ha[i] = ha[k]; hb[i] = hb[k]; hs[i] = hs[k]; hp[i * 3] = hp[k * 3]; hp[i * 3 + 1] = hp[k * 3 + 1]; hp[i * 3 + 2] = hp[k * 3 + 2]; i = k;
      }
      hc[i] = c; ha[i] = a; hb[i] = b; hs[i] = s; hp[i * 3] = p0; hp[i * 3 + 1] = p1; hp[i * 3 + 2] = p2;
    }
    return out;
  };
  for (const key of E.keys()) push(Math.floor(key / nV), key % nV);
  E.clear();
  const lim = maxErr * maxErr;
  const neigh = (v) => { const s = new Set(); for (const t of VT[v]) if (aliveT[t]) for (let k = 0; k < 3; k++) { const q = T[t * 3 + k]; if (q !== v) s.add(q); } return s; };
  while (hn > 0 && alive > minTris) {
    const e = pop(); if (e.c > lim) break;
    const a = e.a, b = e.b;
    if (!aliveV[a] || !aliveV[b] || stamp[a] + stamp[b] !== e.s) continue;
    const na = neigh(a), nb = neigh(b); if (!na.has(b)) continue;
    let common = 0; for (const q of na) if (nb.has(q)) common++;
    let shared = 0; for (const t of VT[a]) if (aliveT[t] && (T[t * 3] === b || T[t * 3 + 1] === b || T[t * 3 + 2] === b)) shared++;
    if (common !== shared) continue;
    // comprobar que no se dé la vuelta ningún triángulo
    let bad = false;
    for (const v of [a, b]) {
      const w = v === a ? b : a;
      for (const t of VT[v]) {
        if (!aliveT[t]) continue;
        const i = T[t * 3], j = T[t * 3 + 1], k = T[t * 3 + 2];
        if (i === w || j === w || k === w) continue;
        const n0 = nrm(i, j, k), sx = X[v * 3], sy = X[v * 3 + 1], sz = X[v * 3 + 2];
        X[v * 3] = e.p[0]; X[v * 3 + 1] = e.p[1]; X[v * 3 + 2] = e.p[2];
        const n1 = nrm(i, j, k);
        X[v * 3] = sx; X[v * 3 + 1] = sy; X[v * 3 + 2] = sz;
        const l0 = Math.hypot(...n0), l1 = Math.hypot(...n1);
        if (l0 > 1e-10 && (n0[0] * n1[0] + n0[1] * n1[1] + n0[2] * n1[2] < 0.25 * l0 * l1 || l1 < 1e-9)) { bad = true; break; }
      }
      if (bad) break;
    }
    if (bad) continue;
    // colapsar b sobre a
    X[a * 3] = e.p[0]; X[a * 3 + 1] = e.p[1]; X[a * 3 + 2] = e.p[2];
    for (let k = 0; k < 10; k++) Q[a * 10 + k] += Q[b * 10 + k];
    W[a] += W[b]; aliveV[b] = 0; stamp[a]++;
    const keep = [];
    for (const t of VT[a]) { if (!aliveT[t]) continue; if (T[t * 3] === b || T[t * 3 + 1] === b || T[t * 3 + 2] === b) { aliveT[t] = 0; alive--; } else keep.push(t); }
    for (const t of VT[b]) { if (!aliveT[t]) continue; for (let k = 0; k < 3; k++) if (T[t * 3 + k] === b) T[t * 3 + k] = a; keep.push(t); }
    VT[a] = keep; VT[b] = [];
    for (const q of neigh(a)) push(a, q);
  }
  const map = new Int32Array(nV).fill(-1), pos = [], idx = [], cls = [];
  for (let t = 0; t < nT0; t++) {
    if (!aliveT[t]) continue;
    for (let k = 0; k < 3; k++) { const v = T[t * 3 + k]; if (map[v] < 0) { map[v] = pos.length / 3; pos.push(X[v * 3], X[v * 3 + 1], X[v * 3 + 2]); } idx.push(map[v]); }
    cls.push(C[t]);
  }
  return { pos, idx, cls };
};
