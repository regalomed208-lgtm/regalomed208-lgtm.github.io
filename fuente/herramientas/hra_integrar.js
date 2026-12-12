// Integra modelos del Human Reference Atlas (HuBMAP, CC BY 4.0) en la lista de mallas de Z-Anatomy.
//  · Ojo izquierdo detallado: se registra sobre la esclera de Z-Anatomy (escala uniforme + traslación).
//  · Pelvis femenina, útero, trompas, ovarios y vejiga: escena aparte ('pf'), centrada en la pelvis del cuerpo.
//  · Placenta y cordón: escena aparte ('pl').
//  · Intestino delgado: solo se usa para rotular la malla de Z-Anatomy en yeyuno / íleon / íleon terminal.
const path = require('path'), fs = require('fs');
const cargarHRA = require('./cargar_hra.js');

const caja = (ms) => {
  const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  for (const m of ms) for (let i = 0; i < m.pos.length; i += 3) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], m.pos[i + k]); mx[k] = Math.max(mx[k], m.pos[i + k]); }
  return { mn, mx, c: mn.map((v, k) => (v + mx[k]) / 2), d: mn.map((v, k) => mx[k] - v) };
};
const mover = (m, f) => {
  for (let i = 0; i < m.pos.length; i += 3) { const p = f(m.pos[i], m.pos[i + 1], m.pos[i + 2]); m.pos[i] = p[0]; m.pos[i + 1] = p[1]; m.pos[i + 2] = p[2]; }
  const b = caja([m]); m.mn = b.mn; m.mx = b.mx;
};
function pseudo(name, h, extra) {
  let k = name.toLowerCase().replace(/^(vh_[mf]|sbu_m)_/, ''), lado = '';
  const s = /_(l|r)$/.exec(k); if (s) { lado = s[1].toUpperCase(); k = k.slice(0, -2); }
  if (/^left_/.test(k)) { lado = 'L'; k = k.slice(5); } else if (/^right_/.test(k)) { lado = 'R'; k = k.slice(6); }
  return Object.assign({ mesh: -1, id: 'hra.' + k, key: 'hra_' + k, sys: 'hra', side: lado === 'L' ? 'left' : lado === 'R' ? 'right' : '', lado, obj: k, pos: h.pos, idx: h.idx, mat: new Array(h.idx.length / 3).fill({ kind: '?' }), mn: h.mn, mx: h.mx }, extra || {});
}

module.exports = function integrar(meshes, dir) {
  const leer = (f) => { const p = path.join(dir, f + '.glb'); if (!fs.existsSync(p)) { console.log('  HRA: falta', f); return []; } return cargarHRA(p); };
  const zb = (re) => caja(meshes.filter((m) => re.test(m.id)));
  let n = 0;
  /* ---- ojo ---- */
  const ojo = leer('VH_M_Eye_L');
  if (ojo.length) {
    const hs = caja(ojo.filter((m) => /sclera/.test(m.name))), zs = zb(/\.sclera_l$/);
    const s = (zs.d[0] / hs.d[0] + zs.d[1] / hs.d[1]) / 2;
    console.log('  HRA ojo: escala', s.toFixed(3));
    for (const h of ojo) { mover(h, (x, y, z) => [zs.c[0] + (x - hs.c[0]) * s, zs.c[1] + (y - hs.c[1]) * s, zs.c[2] + (z - hs.c[2]) * s]); meshes.push(pseudo(h.name, h)); n++; }
  }
  /* ---- pelvis femenina (escena aparte) ---- */
  const pf = [...leer('VH_F_Pelvis'), ...leer('VH_F_Uterus'), ...leer('VH_F_Ovary_L'), ...leer('VH_F_Ovary_R'), ...leer('VH_F_Fallopian_Tube_L'), ...leer('VH_F_Fallopian_Tube_R'), ...leer('VH_F_Urinary_Bladder')];
  if (pf.length) {
    const hp = caja(pf.filter((m) => /pubis|ilium|ischium|sacrum|coccyx/.test(m.name))), zc = zb(/hip_bone_[lr]$/);
    const sac = caja(pf.filter((m) => /sacrum/.test(m.name)));
    const d = [-sac.c[0], zc.c[1] - hp.c[1], zc.c[2] - hp.c[2]];
    for (const h of pf) { mover(h, (x, y, z) => [x + d[0], y + d[1], z + d[2]]); meshes.push(pseudo(h.name, h)); n++; }
  }
  /* ---- placenta (escena aparte) ---- */
  const pl = leer('VH_F_Placenta');
  if (pl.length) {
    const b = caja(pl.filter((m) => /amnion/.test(m.name))), d = [-b.c[0], 102 - b.c[1], 2 - b.c[2]];
    for (const h of pl) { mover(h, (x, y, z) => [x + d[0], y + d[1], z + d[2]]); meshes.push(pseudo(h.name, h)); n++; }
  }
  /* ---- rotulado del intestino delgado ---- */
  const si = leer('VH_M_Small_Intestine').filter((m) => /jejunum|ileum/.test(m.name));
  const zi = meshes.findIndex((m) => /\.jejunum$/.test(m.id));
  if (si.length && zi >= 0) {
    const Z = meshes[zi], hb = caja(si), zbx = caja([Z]);
    const tr = (x, y, z) => [x, y, z].map((v, k) => zbx.mn[k] + (v - hb.mn[k]) / hb.d[k] * zbx.d[k]);
    const G = 1, grid = new Map(), kk = (x, y, z) => Math.floor(x / G) + ',' + Math.floor(y / G) + ',' + Math.floor(z / G);
    si.forEach((h, li) => { for (let i = 0; i < h.pos.length; i += 3) { const p = tr(h.pos[i], h.pos[i + 1], h.pos[i + 2]), q = kk(...p); if (!grid.has(q)) grid.set(q, []); grid.get(q).push([p[0], p[1], p[2], li]); } });
    const nt = Z.idx.length / 3, lab = new Int8Array(nt);
    for (let t = 0; t < nt; t++) {
      const c = [0, 1, 2].map((k) => (Z.pos[Z.idx[t * 3] * 3 + k] + Z.pos[Z.idx[t * 3 + 1] * 3 + k] + Z.pos[Z.idx[t * 3 + 2] * 3 + k]) / 3);
      let best = 1e9, bl = 0;
      for (let r = 1; r <= 6 && best > 1e8; r++) {
        const bx = Math.floor(c[0] / G), by = Math.floor(c[1] / G), bz = Math.floor(c[2] / G);
        for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) for (let k = -r; k <= r; k++) {
          const L = grid.get((bx + i) + ',' + (by + j) + ',' + (bz + k)); if (!L) continue;
          for (const p of L) { const d2 = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2; if (d2 < best) { best = d2; bl = p[3]; } }
        }
      }
      lab[t] = bl;
    }
    // suavizado por mayoría entre triángulos vecinos
    const E = new Map(), ek = (a, b) => (a < b ? a + ',' + b : b + ',' + a);
    for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) { const q = ek(Z.idx[t * 3 + k], Z.idx[t * 3 + (k + 1) % 3]); if (!E.has(q)) E.set(q, []); E.get(q).push(t); }
    for (let it = 0; it < 8; it++) {
      const nl = lab.slice();
      for (let t = 0; t < nt; t++) {
        const v = [0, 0, 0, 0]; v[lab[t]] += 1.5;
        for (let k = 0; k < 3; k++) for (const o of E.get(ek(Z.idx[t * 3 + k], Z.idx[t * 3 + (k + 1) % 3]))) if (o !== t) v[lab[o]]++;
        nl[t] = v.indexOf(Math.max(...v));
      }
      lab.set(nl);
    }
    const nombres = si.map((h) => /terminal/.test(h.name) ? 'ileon_terminal' : /ileum/.test(h.name) ? 'ileon' : 'yeyuno');
    meshes.splice(zi, 1);
    nombres.forEach((nm, li) => {
      const map = new Map(), pos = [], idx = [], mat = [];
      for (let t = 0; t < nt; t++) if (lab[t] === li) {
        for (let k = 0; k < 3; k++) { const v = Z.idx[t * 3 + k]; let w = map.get(v); if (w === undefined) { w = pos.length / 3; map.set(v, w); pos.push(Z.pos[v * 3], Z.pos[v * 3 + 1], Z.pos[v * 3 + 2]); } idx.push(w); }
        mat.push(Z.mat[t]);
      }
      const b = caja([{ pos }]);
      meshes.push(Object.assign({}, Z, { id: 'visceral.zx_' + nm, key: 'zx_' + nm, pos, idx, mat, mn: b.mn, mx: b.mx }));
      console.log('  intestino delgado →', nm, idx.length / 3, 'triángulos');
    });
  }
  console.log('  HRA: mallas añadidas', n);
};
