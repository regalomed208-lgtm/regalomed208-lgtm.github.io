// Lee modelos GLB sencillos (sin compresión), p. ej. los del Human Reference Atlas (CC BY 4.0).
// Devuelve una malla por nodo con su transformación aplicada, en cm.
// Solo lee datos: no ejecuta nada del archivo de origen.
const { readGLB } = require('./glb_meshopt.js');

const mul = (a, b) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
function trs(n) {
  if (n.matrix) return n.matrix.slice();
  const [x, y, z, w] = n.rotation || [0, 0, 0, 1], [sx, sy, sz] = n.scale || [1, 1, 1], [tx, ty, tz] = n.translation || [0, 0, 0];
  return [
    (1 - 2 * (y * y + z * z)) * sx, (2 * (x * y + z * w)) * sx, (2 * (x * z - y * w)) * sx, 0,
    (2 * (x * y - z * w)) * sy, (1 - 2 * (x * x + z * z)) * sy, (2 * (y * z + x * w)) * sy, 0,
    (2 * (x * z + y * w)) * sz, (2 * (y * z - x * w)) * sz, (1 - 2 * (x * x + y * y)) * sz, 0,
    tx, ty, tz, 1];
}
module.exports = function cargarHRA(file) {
  const g = readGLB(file), j = g.json, out = [];
  const visit = (ni, M) => {
    const n = j.nodes[ni], W = mul(M, trs(n));
    if (n.mesh !== undefined) {
      const pos = [], idx = [], map = new Map();
      for (const p of j.meshes[n.mesh].primitives) {
        if (p.mode !== undefined && p.mode !== 4) continue;
        const P = g.acc(p.attributes.POSITION), I = p.indices !== undefined ? g.acc(p.indices) : Uint32Array.from({ length: P.length / 3 }, (_, i) => i);
        const loc = new Int32Array(P.length / 3);
        for (let v = 0; v < loc.length; v++) {
          const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2];
          const X = (W[0] * x + W[4] * y + W[8] * z + W[12]) * 100, Y = (W[1] * x + W[5] * y + W[9] * z + W[13]) * 100, Z = (W[2] * x + W[6] * y + W[10] * z + W[14]) * 100;
          const k = Math.round(X * 400) + ',' + Math.round(Y * 400) + ',' + Math.round(Z * 400);
          let q = map.get(k); if (q === undefined) { q = pos.length / 3; map.set(k, q); pos.push(X, Y, Z); }
          loc[v] = q;
        }
        for (let t = 0; t < I.length; t += 3) { const a = loc[I[t]], b = loc[I[t + 1]], c = loc[I[t + 2]]; if (a !== b && b !== c && a !== c) idx.push(a, b, c); }
      }
      const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      for (let i = 0; i < pos.length; i++) { mn[i % 3] = Math.min(mn[i % 3], pos[i]); mx[i % 3] = Math.max(mx[i % 3], pos[i]); }
      if (idx.length) out.push({ name: n.name || 'nodo' + ni, pos, idx, mn, mx });
    }
    for (const c of n.children || []) visit(c, W);
  };
  const sc = j.scenes ? j.scenes[j.scene || 0].nodes : j.nodes.map((_, i) => i);
  for (const r of sc) visit(r, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  return out;
};
