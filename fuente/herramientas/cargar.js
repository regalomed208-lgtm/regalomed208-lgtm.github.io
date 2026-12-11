// Carga todos los bloques y devuelve las mallas por estructura, en cm (Y arriba, +X = izquierda del paciente, +Z delante)
const { readGLB } = require('./glb_meshopt.js'); const fs = require('fs'), path = require('path');
module.exports = function cargar(Z) {
  const M = JSON.parse(fs.readFileSync(path.join(Z, 'manifest.json'), 'utf8')), st = {}, out = [];
  M.structures.forEach((s) => (s.meshes || []).forEach((i) => (st[i] = s)));
  for (const c of M.chunks) {
    const f = path.join(Z, c.id + '.glb'); if (!fs.existsSync(f)) continue;
    const g = readGLB(f), p = g.json.meshes[0].primitives[0], nd = g.json.nodes[0];
    const ap = g.json.accessors[p.attributes.POSITION], P = g.acc(p.attributes.POSITION), ID = g.acc(p.attributes._ID), I = g.acc(p.indices);
    const k = ap.normalized ? { 5122: 1 / 32767, 5123: 1 / 65535 }[ap.componentType] : 1;
    const by = new Map();
    for (let t = 0; t < I.length; t += 3) { const id = ID[I[t] * 2]; if (!by.has(id)) by.set(id, []); by.get(id).push(t); }
    for (const [id, ts] of by) {
      const s = st[id]; if (!s) continue;
      const map = new Map(), pos = [], idx = [], mat = [];
      for (const t of ts) {
        const tr = [];
        for (let q = 0; q < 3; q++) {
          const v = I[t + q], x = (P[v * 3] * k * nd.scale[0] + nd.translation[0]) * 100, y = (P[v * 3 + 1] * k * nd.scale[1] + nd.translation[1]) * 100, z = (P[v * 3 + 2] * k * nd.scale[2] + nd.translation[2]) * 100;
          const key = Math.round(x * 200) + ',' + Math.round(y * 200) + ',' + Math.round(z * 200); // suelda a 0,05 mm
          let n = map.get(key); if (n === undefined) { n = pos.length / 3; map.set(key, n); pos.push(x, y, z); } tr.push(n);
        }
        if (tr[0] !== tr[1] && tr[1] !== tr[2] && tr[0] !== tr[2]) { idx.push(...tr); mat.push(M.materials[ID[I[t] * 2 + 1]] || { kind: '?' }); }
      }
      const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      for (let i = 0; i < pos.length; i++) { mn[i % 3] = Math.min(mn[i % 3], pos[i]); mx[i % 3] = Math.max(mx[i % 3], pos[i]); }
      out.push({ mesh: id, id: s.id, sys: s.system, side: s.side || '', obj: ((s.source || {}).object || s.id).replace(/\.[lr]$/, ''), asset: s.asset, pos, idx, mat, mn, mx, parent: s.parent });
    }
  }
  return { M, meshes: out };
};
