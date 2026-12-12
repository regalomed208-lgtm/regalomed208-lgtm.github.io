/* =====================================================================
   MODELO ANATÓMICO REAL (Z-Anatomy / BodyParts3D)
   Descomprime y reconstruye las mallas de 17_modelo_datos.js.
   Si algo falla, el atlas usa el modelo procedural (11–15).
   ===================================================================== */
const MODELO_DZ = -4.5; // centra el cuerpo sobre el eje de giro
const TEJIDO = { tendon: 'tendon', cart: 'cartilago', disco: 'cartilago', diente: 'diente' };

/* ---------- descompresión zlib: nativa o, en navegadores antiguos, propia ---------- */
async function inflar(u8) {
  if (typeof DecompressionStream !== 'undefined') {
    try {
      const s = new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate'));
      return new Uint8Array(await new Response(s).arrayBuffer());
    } catch (e) { /* se usa la versión propia */ }
  }
  return inflarJS(u8);
}
function inflarJS(src) {
  let ip = 2, bit = 0, nb = 0, out = new Uint8Array(src.length * 3), op = 0;
  const LB0 = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
  const LE0 = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  const DB0 = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  const DE0 = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  const bits = (n) => { while (nb < n) { bit |= src[ip++] << nb; nb += 8; } const v = bit & ((1 << n) - 1); bit >>>= n; nb -= n; return v; };
  const arbol = (len) => {
    const cnt = new Uint16Array(16), off = new Uint16Array(16), sym = new Uint16Array(len.length);
    for (const l of len) cnt[l]++;
    cnt[0] = 0;
    for (let i = 1; i < 16; i++) off[i] = off[i - 1] + cnt[i - 1];
    for (let i = 0; i < len.length; i++) if (len[i]) sym[off[len[i]]++] = i;
    return { cnt, sym };
  };
  const leer = (h) => {
    let code = 0, first = 0, idx = 0;
    for (let l = 1; l < 16; l++) {
      if (!nb) { bit = src[ip++]; nb = 8; }
      code |= bit & 1; bit >>>= 1; nb--;
      const c = h.cnt[l];
      if (code - c < first) return h.sym[idx + (code - first)];
      idx += c; first = (first + c) << 1; code <<= 1;
    }
    throw new Error('datos dañados');
  };
  const cabe = (n) => { if (op + n > out.length) { const b = new Uint8Array(Math.max(out.length * 2, op + n)); b.set(out); out = b; } };
  let fin = 0;
  while (!fin) {
    fin = bits(1);
    const tipo = bits(2);
    if (tipo === 0) {
      bit = 0; nb = 0;
      const n = src[ip] | (src[ip + 1] << 8); ip += 4;
      cabe(n); out.set(src.subarray(ip, ip + n), op); ip += n; op += n;
      continue;
    }
    let L, D;
    if (tipo === 1) {
      const l = new Uint8Array(288); l.fill(8, 0, 144); l.fill(9, 144, 256); l.fill(7, 256, 280); l.fill(8, 280, 288);
      L = arbol(l); D = arbol(new Uint8Array(30).fill(5));
    } else {
      const nl = bits(5) + 257, nd = bits(5) + 1, nc = bits(4) + 4, cl = new Uint8Array(19);
      const ord = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
      for (let i = 0; i < nc; i++) cl[ord[i]] = bits(3);
      const H = arbol(cl), l = new Uint8Array(nl + nd);
      for (let i = 0; i < nl + nd;) {
        const s = leer(H);
        if (s < 16) l[i++] = s;
        else { const v = s === 16 ? l[i - 1] : 0; let n = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); while (n--) l[i++] = v; }
      }
      L = arbol(l.subarray(0, nl)); D = arbol(l.subarray(nl));
    }
    for (;;) {
      const s = leer(L);
      if (s < 256) { cabe(1); out[op++] = s; } else if (s === 256) break;
      else {
        const n = LB0[s - 257] + bits(LE0[s - 257]), ds = leer(D), d = DB0[ds] + bits(DE0[ds]);
        cabe(n); for (let i = 0; i < n; i++, op++) out[op] = out[op - d];
      }
    }
  }
  return out.subarray(0, op);
}

/* ---------- fibras: coordenadas de textura a lo largo de cada músculo ----------
   u = distancia a lo largo de las fibras; v = posición alrededor del vientre.
   El vientre se divide en tramos y en cada uno se mide su centro y su grosor, de
   modo que las fibras siguen la curva del músculo y convergen hacia el tendón. */
function fibras(g, eje, modo) {
  const P = g.pos, nv = P.length / 3, uv = new Float32Array(nv * 2), ang = new Float32Array(nv);
  let c0 = [0, 0, 0];
  for (let i = 0; i < P.length; i++) c0[i % 3] += P[i] / nv;
  let vueltas = 0;
  if (modo === 'anillo') {
    for (let v = 0; v < nv; v++) { const x = P[v * 3] - c0[0], y = P[v * 3 + 1] - c0[1], r = Math.hypot(x, y); uv[v * 2] = Math.abs(Math.atan2(y, x)) * r / 7.7; uv[v * 2 + 1] = r / 9; }
  } else if (modo === 'faja') {
    for (let v = 0; v < nv; v++) { uv[v * 2] = Math.abs(Math.atan2(P[v * 3], P[v * 3 + 2])) * 13 / 7.7; uv[v * 2 + 1] = P[v * 3 + 1] / 11; }
  } else if (modo === 'radial') {
    for (let v = 0; v < nv; v++) { const x = P[v * 3] - c0[0], z = P[v * 3 + 2] - c0[2]; uv[v * 2] = (Math.hypot(x, z) - P[v * 3 + 1] * .7) / 7.7; ang[v] = Math.atan2(x, z); }
    vueltas = 8;
  } else {
    let xx = 0, xy = 0, xz = 0, yy = 0, yz = 0, zz = 0;
    for (let v = 0; v < nv; v++) { const x = P[v * 3] - c0[0], y = P[v * 3 + 1] - c0[1], z = P[v * 3 + 2] - c0[2]; xx += x * x; xy += x * y; xz += x * z; yy += y * y; yz += y * z; zz += z * z; }
    const mul = (d) => [xx * d[0] + xy * d[1] + xz * d[2], xy * d[0] + yy * d[1] + yz * d[2], xz * d[0] + yz * d[1] + zz * d[2]];
    let d;
    if (eje) d = V3.norm(eje);
    else { d = [.3, .9, .2]; for (let i = 0; i < 40; i++) d = V3.norm(mul(d)); }
    let b = V3.norm(V3.cross(d, Math.abs(d[2]) < .8 ? [0, 0, 1] : [1, 0, 0])), c = V3.cross(d, b);
    const bb = V3.dot(b, mul(b)), cc = V3.dot(c, mul(c)), bc = V3.dot(b, mul(c)), th = .5 * Math.atan2(2 * bc, bb - cc);
    const b2 = V3.add(V3.mul(b, Math.cos(th)), V3.mul(c, Math.sin(th))); c = V3.cross(d, b2); b = b2;
    const K = 12, S = new Float32Array(nv), B = new Float32Array(nv), Cc = new Float32Array(nv);
    let mn = 1e9, mx = -1e9;
    for (let v = 0; v < nv; v++) {
      const p = [P[v * 3] - c0[0], P[v * 3 + 1] - c0[1], P[v * 3 + 2] - c0[2]];
      S[v] = V3.dot(p, d); B[v] = V3.dot(p, b); Cc[v] = V3.dot(p, c);
      mn = Math.min(mn, S[v]); mx = Math.max(mx, S[v]);
    }
    const h = (mx - mn) / K || 1, n = new Float32Array(K), mb = new Float32Array(K), mc = new Float32Array(K), vb = new Float32Array(K), vc = new Float32Array(K);
    const kb = (v) => Math.min(K - 1, ((S[v] - mn) / h) | 0);
    for (let v = 0; v < nv; v++) { const k = kb(v); n[k]++; mb[k] += B[v]; mc[k] += Cc[v]; }
    for (let k = 0; k < K; k++) if (n[k]) { mb[k] /= n[k]; mc[k] /= n[k]; }
    for (let v = 0; v < nv; v++) { const k = kb(v); vb[k] += (B[v] - mb[k]) ** 2; vc[k] += (Cc[v] - mc[k]) ** 2; }
    for (let k = 0; k < K; k++) if (n[k]) { vb[k] = Math.sqrt(vb[k] / n[k]); vc[k] = Math.sqrt(vc[k] / n[k]); }
    for (const A of [mb, mc, vb, vc]) { // rellenar huecos y suavizar
      for (let k = 1; k < K; k++) if (n[k] < 3) A[k] = A[k - 1];
      for (let k = K - 2; k >= 0; k--) if (n[k] < 3) A[k] = A[k + 1];
      for (let it = 0; it < 2; it++) { const q = A.slice(); for (let k = 0; k < K; k++) A[k] = .25 * q[Math.max(0, k - 1)] + .5 * q[k] + .25 * q[Math.min(K - 1, k + 1)]; }
    }
    let per = 0; for (let k = 0; k < K; k++) per += 2 * Math.PI * Math.hypot(vb[k], vc[k]) / K;
    const fl = Math.max(.05, per * .012);
    vueltas = Math.max(1, Math.round(per / 10));
    for (let v = 0; v < nv; v++) {
      const f = Math.max(0, Math.min(K - 1.001, (S[v] - mn) / h - .5)), k = f | 0, w = f - k, L = (A) => A[k] * (1 - w) + A[k + 1] * w;
      ang[v] = Math.atan2((Cc[v] - L(mc)) / Math.max(fl, L(vc)), (B[v] - L(mb)) / Math.max(fl, L(vb)));
      uv[v * 2] = S[v] / 7.7;
    }
  }
  g.uv = uv;
  if (!vueltas) return;
  const kv = vueltas / (2 * Math.PI) / 1.19;
  for (let v = 0; v < nv; v++) uv[v * 2 + 1] = ang[v] * kv;
  // costura: duplicar los vértices de los triángulos que cruzan ±π
  const dup = new Map(), ex = [];
  for (let t = 0; t < g.idx.length; t += 3) {
    const a = ang[g.idx[t]], b = ang[g.idx[t + 1]], c = ang[g.idx[t + 2]];
    if (Math.max(a, b, c) - Math.min(a, b, c) <= Math.PI) continue;
    for (let k = 0; k < 3; k++) {
      const v = g.idx[t + k]; if (ang[v] >= 0) continue;
      let n = dup.get(v); if (n === undefined) { n = nv + ex.length; dup.set(v, n); ex.push(v); }
      g.idx[t + k] = n;
    }
  }
  if (ex.length) {
    const N = nv + ex.length, gr = (A, k) => { const q = new A.constructor(N * k); q.set(A); ex.forEach((v, i) => { for (let j = 0; j < k; j++) q[(nv + i) * k + j] = A[v * k + j]; }); return q; };
    g.pos = gr(g.pos, 3); g.nor = gr(g.nor, 3); g.ao = gr(g.ao, 1); g.uv = gr(g.uv, 2);
    for (let i = nv; i < N; i++) g.uv[i * 2 + 1] += 2 * Math.PI * kv;
  }
}

/* ---------- reconstrucción ---------- */
async function cargarModeloReal(avance) {
  const t0 = performance.now();
  const b64 = atob(MODELO_REAL), z = new Uint8Array(b64.length);
  for (let i = 0; i < z.length; i++) z[i] = b64.charCodeAt(i);
  const D = await inflar(z);
  const n4 = D[0] | (D[1] << 8) | (D[2] << 16) | (D[3] << 24);
  const H = JSON.parse(new TextDecoder().decode(D.subarray(4, 4 + n4)));
  let o = 4 + n4;
  const F = H.flujos.map((n) => { const s = D.subarray(o, o + n); o += n; return s; });
  const [OPS, REF, POS, AOS, CLS] = F;
  const pt = [0, 0, 0, 0, 0];
  const op = () => { const i = pt[0]++; return (OPS[i >> 2] >> ((i & 3) * 2)) & 3; };
  const vi = (k) => { const A = F[k]; let n = 0, s = 0, b; do { b = A[pt[k]++]; n |= (b & 127) << s; s += 7; } while (b & 128); return n; };
  const zz = (n) => (n & 1 ? -((n + 1) >> 1) : n >> 1);
  let tp = performance.now(), hechas = 0;
  const lista = [];
  for (const u of H.u) {
    const q = new Int32Array(u.v * 3), ao = new Float32Array(u.v), idx = new Uint32Array(u.t * 3), cls = new Uint8Array(u.t);
    let nv = 0, nt = 0, lao = 31, lx = 0, ly = 0, lz = 0;
    const nuevo = (px, py, pz) => {
      const i = nv * 3;
      lx = q[i] = px + zz(vi(2)); ly = q[i + 1] = py + zz(vi(2)); lz = q[i + 2] = pz + zz(vi(2));
      lao += zz(AOS[pt[3]++]); ao[nv] = lao / 31;
      return nv++;
    };
    const suelto = () => { const r = vi(1); return r === 0 ? nuevo(lx, ly, lz) : nv - r; };
    const tri = (a, b, c) => { idx[nt * 3] = a; idx[nt * 3 + 1] = b; idx[nt * 3 + 2] = c; if (u.c.length > 1) cls[nt] = CLS[pt[4]++]; nt++; };
    const st = [];
    while (nt < u.t) {
      const a = suelto(), b = suelto(), c = suelto();
      tri(a, b, c);
      st.push([c, a, b], [b, c, a], [a, b, c]);
      while (st.length) {
        const e = st.pop(), s = op();
        if (!s) continue;
        const p = e[0] * 3, r = e[1] * 3, w = e[2] * 3;
        const v = s === 1 ? nuevo(q[p] + q[r] - q[w], q[p + 1] + q[r + 1] - q[w + 1], q[p + 2] + q[r + 2] - q[w + 2]) : nv - vi(1);
        tri(e[1], e[0], v);
        st.push([v, e[1], e[0]], [e[0], v, e[1]]);
      }
    }
    // posiciones y normales
    const pos = new Float32Array(u.v * 3), nor = new Float32Array(u.v * 3), k = 1 / H.paso;
    for (let i = 0; i < pos.length; i += 3) { pos[i] = q[i] * k; pos[i + 1] = q[i + 1] * k; pos[i + 2] = q[i + 2] * k + MODELO_DZ; }
    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
      const ux = q[b] - q[a], uy = q[b + 1] - q[a + 1], uz = q[b + 2] - q[a + 2], vx = q[c] - q[a], vy = q[c + 1] - q[a + 1], vz = q[c + 2] - q[a + 2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, w = ux * vy - uy * vx;
      nor[a] += x; nor[a + 1] += y; nor[a + 2] += w; nor[b] += x; nor[b + 1] += y; nor[b + 2] += w; nor[c] += x; nor[c + 1] += y; nor[c + 2] += w;
    }
    for (let i = 0; i < nor.length; i += 3) { const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1; nor[i] /= l; nor[i + 1] /= l; nor[i + 2] /= l; }
    const g = { pos, nor, idx, ao, uv: null }, capa = u.c[0][0];
    if (capa === 'musculo' || capa === 'ligamento') {
      const c0 = cls.slice(); // la costura solo añade vértices: las clases por triángulo no cambian
      fibras(g, u.e || null, u.u || null);
      cls.set(c0);
    } else if (capa === 'nervio') {
      g.uv = new Float32Array(u.v * 2);
      for (let i = 0; i < u.v; i++) { g.uv[i * 2] = pos[i * 3 + 1] / 7.7; g.uv[i * 2 + 1] = (pos[i * 3] + pos[i * 3 + 2]) / 7.14; }
    }
    if (!g.uv) g.uv = new Float32Array(g.pos.length / 3 * 2);
    // separar por clase (músculo/tendón, hueso/cartílago, giros…) y reflejar
    u.c.forEach((c, ci) => {
      let s = g;
      if (u.c.length > 1) s = subMalla(g, cls, ci);
      if (!s) return;
      s.idx = s.pos.length / 3 < 65536 ? Uint16Array.from(s.idx) : s.idx;
      const lb = c[0] === 'insercion' && c[2] ? (c[2][0] === 'O' ? 'Origen: ' : 'Inserción: ') + (c[2].slice(2) || (INFO[c[1]] ? INFO[c[1]].n : c[1])) : c[2] || null;
      const m = { layer: c[0], sid: c[1], label: lb, esc: c[6] || '', sexo: c[7] || '', color: c[4] || (c[3] === 'tendon' ? COL.tendon : c[3] === 'cart' ? COL.cart : c[3] === 'disco' ? COL.disco : c[3] === 'diente' ? COL.diente : LAYERS[c[0]].c), stripe: c[0] === 'musculo' && !c[3] ? 14 : 0, alpha: c[5] || 1, side: u.s, tej: c[3] || (c[0] === 'ligamento' ? 'tendon' : 0), geo: s };
      lista.push(m);
      if (u.m) {
        const p2 = s.pos.slice(), n2 = s.nor.slice(), i2 = s.idx.slice();
        for (let i = 0; i < p2.length; i += 3) { p2[i] = -p2[i]; n2[i] = -n2[i]; }
        for (let i = 0; i < i2.length; i += 3) { const t = i2[i]; i2[i] = i2[i + 1]; i2[i + 1] = t; }
        lista.push(Object.assign({}, m, { side: 'R', geo: { pos: p2, nor: n2, uv: s.uv, ao: s.ao, idx: i2 } }));
      }
    });
    hechas++;
    if (performance.now() - tp > 40) { if (avance) avance(hechas / H.u.length); await new Promise((r) => setTimeout(r, 0)); tp = performance.now(); }
  }
  for (const m of lista) MODEL.meshes.push(m);
  extrasModelo();
  return Math.round(performance.now() - t0);
}
function subMalla(g, cls, ci) {
  const map = new Int32Array(g.pos.length / 3).fill(-1), vs = [], ix = [];
  for (let t = 0; t < cls.length; t++) if (cls[t] === ci) for (let k = 0; k < 3; k++) { const v = g.idx[t * 3 + k]; if (map[v] < 0) { map[v] = vs.length; vs.push(v); } ix.push(map[v]); }
  if (!ix.length) return null;
  const tomar = (A, k) => { const q = new Float32Array(vs.length * k); for (let i = 0; i < vs.length; i++) for (let j = 0; j < k; j++) q[i * k + j] = A[vs[i] * k + j]; return q; };
  return { pos: tomar(g.pos, 3), nor: tomar(g.nor, 3), uv: tomar(g.uv, 2), ao: tomar(g.ao, 1), idx: Uint32Array.from(ix) };
}
/* Nervios que el modelo de origen no incluye: trazados a mano sobre sus referencias */
function extrasModelo() {
  const T = (sid, side, pts, r, o) => MODEL.meshes.push(Object.assign({ layer: 'nervio', sid, label: null, color: LAYERS.nervio.c, stripe: 0, alpha: 1, side, geo: tube(pts.map((p) => [p[0], p[1], p[2] + MODELO_DZ]), { r, rad: o && o.rad || 6, n: o && o.n }) }, o && o.m || {}));
  const ESP = (pts) => pts.map((p) => [-p[0], p[1], p[2]]);
  // conducto auditivo externo: de la concha a la membrana timpánica (≈2,5 cm, en «S» suave)
  const CAE = [[7.15, 157.42, 4.80], [6.55, 157.56, 4.98], [5.95, 157.72, 5.04], [5.40, 157.80, 4.98], [4.95, 157.86, 4.92]];
  const oCAE = { rad: 10, n: 18, m: { layer: 'organo', color: [0.90, 0.68, 0.60] } };
  T('conducto_auditivo_externo', 'L', CAE, [0.38, 0.34, 0.31, 0.30, 0.32], oCAE); T('conducto_auditivo_externo', 'R', ESP(CAE), [0.38, 0.34, 0.31, 0.30, 0.32], oCAE);
  // pliegues vocales (cuerdas vocales verdaderas): de la comisura anterior a la apófisis vocal del aritenoides, en abducción respiratoria
  const PV = [[0.07, 147.56, 7.90], [0.15, 147.52, 7.25], [0.24, 147.48, 6.70], [0.31, 147.46, 6.40]];
  const oPV = { rad: 8, n: 14, m: { layer: 'organo', color: [0.95, 0.90, 0.86] } };
  T('pliegues_vocales', 'L', PV, [0.06, 0.11, 0.11, 0.07], oPV); T('pliegues_vocales', 'R', ESP(PV), [0.06, 0.11, 0.11, 0.07], oPV);
  T('frenico', 'L', [[2.6, 149.5, 3.4], [4.0, 146.5, 6.1], [3.8, 143.4, 6.8], [3.5, 140.6, 6.5], [3.7, 137, 7.0], [5.0, 133.6, 8.3], [7.1, 130.8, 8.7], [8.4, 127.6, 8.3], [7.8, 124.6, 8.0]], .1);
  T('frenico', 'R', [[-2.6, 149.5, 3.4], [-4.0, 146.5, 6.1], [-3.8, 143.4, 6.8], [-3.3, 140.6, 6.9], [-3.2, 137, 7.6], [-4.1, 133, 8.3], [-4.6, 129, 8.5], [-4.6, 125.8, 8.2]], .1);
  T('laringeo_recurrente', 'L', [[1.9, 139, 4.8], [2.3, 136.2, 4.8], [1.9, 134.9, 4.0], [1.2, 135.6, 3.1], [1.1, 138.5, 3.6], [1.3, 142.5, 4.3], [1.4, 145.6, 5.2], [1.3, 147.3, 5.6]], .08);
  T('laringeo_recurrente', 'R', [[-1.8, 143.6, 5.4], [-2.3, 141.4, 6.6], [-2.3, 140.2, 5.6], [-1.7, 140.7, 4.3], [-1.4, 143, 4.4], [-1.5, 145.6, 5.2], [-1.3, 147.3, 5.6]], .08);
}

/* Créditos obligatorios (CC BY / CC BY-SA): se muestran en Capas → Créditos del modelo 3D */
const CREDITOS_MODELO = [
  ['Z-Anatomy – The libre 3D atlas of anatomy', 'Gauthier Kervyn y colaboradores · CC BY-SA 4.0. Huesos, músculos, vasos, nervios y vísceras.', 'https://github.com/Z-Anatomy/Models-of-human-anatomy'],
  ['BodyParts3D', '© The Database Center for Life Science (DBCLS) · CC BY 4.0 (CC BY-SA 2.1 Japón cuando Z-Anatomy lo adaptó). Base original de Z-Anatomy.', 'https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html'],
  ['Svitylo 3D Anatomy Atlas (authorOd)', 'Exportación y correcciones geométricas de Z-Anatomy, publicación de datos 1.2.0 · CC BY-SA 4.0.', 'https://github.com/authorOd/3d-anatomy-atlas'],
  ['Cranial Nerves and Foramina', 'Universidad de Dundee, CAHID · CC BY 4.0. Posible material en los pares craneales.', 'https://github.com/Z-Anatomy/Models-of-human-anatomy'],
  ['Brain for Blender', 'Anderson M. Winkler, brainder.org · CC BY-SA 3.0. Corteza cerebral (parcelación de Destrieux et al., 2010).', 'https://brainder.org/research/brain-for-blender/'],
  ['Human Reference Atlas – 3D Reference Organ for Kidney, Male v1.3', 'K. Browne, H. Schlehlein · doi:10.48539/HBM759.JKKF.434 y 10.48539/HBM364.QTSC.334 · CC BY 4.0. Riñones.', 'https://humanatlas.io/3d-reference-library'],
  ['Human Reference Atlas – 3D Reference Object Library v1.2 (HuBMAP/NIH)', 'K. Browne y colaboradores · CC BY 4.0. Globo ocular (VH_M_Eye), pelvis ósea, trompas y ovarios femeninos (VH_F_*), placenta y cordón (VH_F_Placenta); el intestino delgado (VH_M_Small_Intestine) se usó como referencia para separar yeyuno e íleon.', 'https://humanatlas.io/3d-reference-library'],
  ['Human Reference Atlas – útero v1.2, vejiga femenina v1.2 y glándula mamaria v1.1 (VH_F)', 'HuBMAP/NIH, K. Browne y colaboradores · CC BY 4.0. Útero con cuello y unión cervicovaginal, vejiga con trígono y cuello, y mama con lóbulos, conductos, senos galactóforos, ligamentos de Cooper, areola y pezón (NIH 3D 3DPX-020977 y 3DPX-020978).', 'https://3d.nih.gov/entries/3DPX-020977'],
  ['OpenEar, hueso temporal «Delta»', 'D. Sieber, S. Andersen, M. Sørensen, P. Mikkelsen · doi:10.5281/zenodo.4362584 · CC BY 4.0. Huesecillos y oído interno.', 'https://doi.org/10.5281/zenodo.4362584'],
];
const CAMBIOS_MODELO = 'Cambios respecto al original: mallas simplificadas y comprimidas, estructuras agrupadas y renombradas en español, colores, texturas y sombreado propios; los nervios frénico y laríngeo recurrente, el conducto auditivo externo y los pliegues vocales se añadieron a mano; el ojo del HRA se ajustó a la órbita de Z-Anatomy y la placenta se muestra como escena aparte. Modo femenino: el cuerpo base (esqueleto y músculos) sigue siendo el de Z-Anatomy; la pelvis, el útero, los anexos, la vejiga y las mamas del HRA se colocaron con una semejanza y una deformación suave sobre ese esqueleto, y la piel del tórax se levantó sobre las mamas. La vagina, la uretra femenina, la vulva, el cuerpo perineal y los músculos superficiales del periné son un esquema modelado a mano con medidas anatómicas habituales, no un escaneo. El modelo 3D incluido en esta página se distribuye bajo la misma licencia CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0).';
