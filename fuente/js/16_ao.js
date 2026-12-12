/* =====================================================================
   POSTPROCESO DEL MODELO: material de cada malla y oclusión ambiental
   precalculada por vértice (sombreado suave en pliegues y huecos).
   ===================================================================== */
const MAT = { hueso: 0, musculo: 1, tendon: 2, nervio: 3, arteria: 4, vena: 5, organo: 6, cartilago: 7, diente: 8, encefalo: 9, pulmon: 10, corazon: 11, ojo: 12 };
const MAT_SID = { cerebro: 'encefalo', cerebelo: 'encefalo', tronco_encefalico: 'encefalo', medula_espinal: 'encefalo', cuerpo_calloso: 'encefalo', talamo: 'encefalo', ganglios_basales: 'encefalo', hipocampo: 'encefalo', ventriculos: 'encefalo', pulmon: 'pulmon', corazon: 'corazon', globo_ocular: 'ojo', esclera: 'ojo', cornea: 'ojo' };

function assignMaterial(m) {
  if (m.tej) return (m.mat = MAT[TEJIDO[m.tej]]);
  if (MAT_SID[m.sid]) return (m.mat = MAT[MAT_SID[m.sid]]);
  const c = m.color;
  if (m.layer === 'hueso') m.mat = c === COL.cart || c === COL.disco ? MAT.cartilago : c === COL.diente ? MAT.diente : MAT.hueso;
  else if (m.layer === 'musculo') m.mat = c === COL.tendon ? MAT.tendon : MAT.musculo;
  else if (m.layer === 'piel') m.mat = -1;
  else m.mat = MAT[m.layer] !== undefined ? MAT[m.layer] : MAT.organo;
  return m.mat;
}

/* Oclusión ambiental por densidad: se vóxeliza la superficie de cada capa y,
   para cada vértice, se mide cuánta materia hay en dos cajas desplazadas hacia
   afuera según la normal (escala fina y escala media). Se usan tablas de
   sumas acumuladas para que cada consulta cueste 8 lecturas. */
const AO_K = [1.0, 1.3];
function bakeAO(meshes) {
  const t0 = performance.now();
  const VS = 1.0, X0 = -42, Y0 = -4, Z0 = -26, NX = 84, NY = 192, NZ = 52, NXY = NX * NY;
  const LG = { hueso: 0, ligamento: 0, musculo: 1, nervio: 2, arteria: 2, vena: 2, organo: 3 };
  const occ = [0, 1, 2, 3].map(() => new Uint8Array(NX * NY * NZ));
  const mark = (o, x, y, z) => {
    const i = Math.floor((x - X0) / VS), j = Math.floor((y - Y0) / VS), k = Math.floor((z - Z0) / VS);
    if (i >= 0 && j >= 0 && k >= 0 && i < NX && j < NY && k < NZ) o[k * NXY + j * NX + i] = 1;
  };
  for (const m of meshes) {
    const gi = LG[m.layer];
    if (gi === undefined) continue;
    const o = occ[gi], P = m.geo.pos, I = m.geo.idx;
    for (let t = 0; t < I.length; t += 3) {
      const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3;
      const ax = P[a], ay = P[a + 1], az = P[a + 2];
      const ux = P[b] - ax, uy = P[b + 1] - ay, uz = P[b + 2] - az, vx = P[c] - ax, vy = P[c + 1] - ay, vz = P[c + 2] - az;
      const e = Math.max(ux * ux + uy * uy + uz * uz, vx * vx + vy * vy + vz * vz);
      const n = Math.min(8, Math.max(1, Math.ceil(Math.sqrt(e) / (VS * 0.8))));
      for (let p = 0; p <= n; p++) for (let q = 0; q <= n - p; q++) {
        const s = p / n, r = q / n;
        mark(o, ax + ux * s + vx * r, ay + uy * s + vy * r, az + uz * s + vz * r);
      }
    }
  }
  // grupos de oclusores: cada capa se ocluye a sí misma; los músculos también con el esqueleto
  // (el encéfalo y las vísceras quedan dentro de cráneo/tórax y se verían negros)
  const GROUPS = [[0], [1, 0], [2], [3]];
  const SX = NX + 1, SY = NY + 1, SXY = SX * SY;
  let sat = null;
  const box = (i0, j0, k0, i1, j1, k1) => {
    // suma inclusiva de vóxeles [i0..i1]×[j0..j1]×[k0..k1] (ya recortados)
    const A = (i, j, k) => sat[k * SXY + j * SX + i];
    i1++; j1++; k1++;
    return A(i1, j1, k1) - A(i0, j1, k1) - A(i1, j0, k1) - A(i1, j1, k0) + A(i0, j0, k1) + A(i0, j1, k0) + A(i1, j0, k0) - A(i0, j0, k0);
  };
  const density = (x, y, z, h) => {
    const ci = Math.floor((x - X0) / VS), cj = Math.floor((y - Y0) / VS), ck = Math.floor((z - Z0) / VS);
    const i0 = Math.max(0, ci - h), j0 = Math.max(0, cj - h), k0 = Math.max(0, ck - h);
    const i1 = Math.min(NX - 1, ci + h), j1 = Math.min(NY - 1, cj + h), k1 = Math.min(NZ - 1, ck + h);
    if (i0 > i1 || j0 > j1 || k0 > k1) return 0;
    const w = 2 * h + 1;
    return box(i0, j0, k0, i1, j1, k1) / (w * w * w);
  };
  for (let g = 0; g < GROUPS.length; g++) {
    const list = meshes.filter((m) => LG[m.layer] === g);
    if (!list.length) continue;
    sat = new Int32Array(SX * SY * (NZ + 1));
    for (let k = 0; k < NZ; k++) for (let j = 0; j < NY; j++) {
      let row = 0;
      const src = k * NXY + j * NX, dst = (k + 1) * SXY + (j + 1) * SX;
      for (let i = 0; i < NX; i++) {
        let v = 0;
        for (const L of GROUPS[g]) v |= occ[L][src + i];
        row += v;
        sat[dst + i + 1] = row + sat[dst - SX + i + 1];
      }
    }
    for (let k = 1; k <= NZ; k++) {
      const a = k * SXY, b = (k - 1) * SXY;
      for (let q = 0; q < SXY; q++) sat[a + q] += sat[b + q];
    }
    for (const m of list) {
      const P = m.geo.pos, N = m.geo.nor, I = m.geo.idx, nv = P.length / 3;
      // orientación de las normales (hacia afuera o hacia adentro) por el teorema de la divergencia
      let cx = 0, cy = 0, cz = 0;
      for (let v = 0; v < nv; v++) { cx += P[v * 3]; cy += P[v * 3 + 1]; cz += P[v * 3 + 2]; }
      cx /= nv; cy /= nv; cz /= nv;
      let div = 0;
      for (let t = 0; t < I.length; t += 3) {
        const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3;
        const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
        const ar = Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx);
        const nx = N[a] + N[b] + N[c], ny = N[a + 1] + N[b + 1] + N[c + 1], nz = N[a + 2] + N[b + 2] + N[c + 2];
        div += ar * (((P[a] + P[b] + P[c]) / 3 - cx) * nx + ((P[a + 1] + P[b + 1] + P[c + 1]) / 3 - cy) * ny + ((P[a + 2] + P[b + 2] + P[c + 2]) / 3 - cz) * nz);
      }
      const sg = div < 0 ? -1 : 1;
      const ao = new Float32Array(nv);
      for (let v = 0; v < nv; v++) {
        const px = P[v * 3], py = P[v * 3 + 1], pz = P[v * 3 + 2];
        const nx = N[v * 3] * sg, ny = N[v * 3 + 1] * sg, nz = N[v * 3 + 2] * sg;
        const d1 = density(px + nx * 2.1, py + ny * 2.1, pz + nz * 2.1, 1);
        const d2 = density(px + nx * 4.6, py + ny * 4.6, pz + nz * 4.6, 3);
        const d3 = density(px + nx * 1.2, py + ny * 1.2, pz + nz * 1.2, 0);
        const a = (1 - Math.min(0.5, d1 * AO_K[0])) * (1 - Math.min(0.4, d2 * AO_K[1])) * (1 - 0.2 * d3);
        ao[v] = Math.max(0.3, a);
      }
      // suavizado ligero sobre la malla (promedio con los vecinos de cada triángulo)
      const acc = new Float32Array(nv), cnt = new Float32Array(nv);
      for (let t = 0; t < I.length; t += 3) {
        const a = I[t], b = I[t + 1], c = I[t + 2], s = ao[a] + ao[b] + ao[c];
        acc[a] += s; acc[b] += s; acc[c] += s; cnt[a] += 3; cnt[b] += 3; cnt[c] += 3;
      }
      for (let v = 0; v < nv; v++) if (cnt[v]) ao[v] = 0.5 * ao[v] + 0.5 * (acc[v] / cnt[v]);
      m.geo.ao = ao;
    }
    sat = null;
  }
  return Math.round(performance.now() - t0);
}
