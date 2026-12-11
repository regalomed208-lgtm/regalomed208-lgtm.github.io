// Lector mínimo de GLB con EXT_meshopt_compression (sin dependencias).
// Solo lee datos: no ejecuta nada del archivo de origen.
const fs = require('fs');

function decodeIndex(src, count) {
  if ((src[0] & 0xf0) !== 0xe0) throw new Error('índices: cabecera ' + src[0].toString(16));
  const out = new Uint32Array(count), tri = count / 3;
  let next = 0, last = 0, code = 1, data = 1 + tri;
  const aux = src.length - 16, ef = new Array(32).fill(0), vf = new Array(16).fill(0);
  const pushE = (n) => { ef.pop(); ef.unshift(n); }, pushV = (n) => { vf.pop(); vf.unshift(n); };
  const leb = () => { let n = 0, s = 0, b; do { b = src[data++]; n |= (b & 127) << s; s += 7; } while (b & 128); return n >>> 0; };
  const dec = () => { const v = leb(); const d = v & 1 ? ~(v >>> 1) : v >>> 1; last = (last + d) >>> 0; return last; };
  for (let i = 0; i < tri; i++) {
    const c0 = src[code++], b0 = c0 >> 4, b1 = c0 & 15;
    let a, b, c;
    if (b0 < 15) {
      a = ef[b0 << 1]; b = ef[(b0 << 1) + 1];
      if (b1 === 0) { c = next++; pushV(c); }
      else if (b1 < 13) c = vf[b1];
      else if (b1 === 13) { last = (last - 1) >>> 0; c = last; pushV(c); }
      else if (b1 === 14) { last = (last + 1) >>> 0; c = last; pushV(c); }
      else { c = dec(); pushV(c); }
      pushE(b); pushE(c); pushE(c); pushE(a);
    } else {
      let e;
      if (b1 < 14) {
        e = src[aux + b1]; const z = e >> 4, w = e & 15;
        a = next++; b = z === 0 ? next++ : vf[z - 1]; c = w === 0 ? next++ : vf[w - 1];
        pushV(a); if (z === 0) pushV(b); if (w === 0) pushV(c);
      } else {
        e = src[data++]; if (e === 0) next = 0;
        const z = e >> 4, w = e & 15;
        a = b1 === 14 ? next++ : dec();
        b = z === 0 ? next++ : z === 15 ? dec() : vf[z - 1];
        c = w === 0 ? next++ : w === 15 ? dec() : vf[w - 1];
        pushV(a); if (z === 0 || z === 15) pushV(b); if (w === 0 || w === 15) pushV(c);
      }
      pushE(a); pushE(b); pushE(b); pushE(c); pushE(c); pushE(a);
    }
    out[i * 3] = a; out[i * 3 + 1] = b; out[i * 3 + 2] = c;
  }
  return out;
}

function decodeVertex(src, count, stride) {
  if (src[0] !== 0xa0) throw new Error('vértices: cabecera ' + src[0].toString(16));
  const out = new Uint8Array(count * stride), tmp = src.slice(src.length - stride);
  const maxB = Math.min(Math.floor(0x2000 / stride) & ~15, 256), d = new Uint8Array(16);
  let o = 1;
  for (let base = 0; base < count; base += maxB) {
    const n = Math.min(count - base, maxB), groups = (n + 15) >> 4, hb = (groups + 3) >> 2;
    for (let by = 0; by < stride; by++) {
      const h = o; o += hb;
      for (let g = 0; g < groups; g++) {
        const mode = (src[h + (g >> 2)] >> ((g & 3) << 1)) & 3;
        if (mode === 0) d.fill(0);
        else if (mode === 1) { const s = o; o += 4; for (let m = 0; m < 16; m++) { let v = (src[s + (m >> 2)] >> (6 - ((m & 3) << 1))) & 3; if (v === 3) v = src[o++]; d[m] = v; } }
        else if (mode === 2) { const s = o; o += 8; for (let m = 0; m < 16; m++) { let v = (src[s + (m >> 1)] >> (4 - ((m & 1) << 2))) & 15; if (v === 15) v = src[o++]; d[m] = v; } }
        else { for (let m = 0; m < 16; m++) d[m] = src[o + m]; o += 16; }
        for (let m = 0; m < 16; m++) {
          const k = g * 16 + m; if (k >= n) break;
          const z = d[m]; tmp[by] = (tmp[by] + ((z & 1) ? ~(z >> 1) : z >> 1)) & 255;
          out[(base + k) * stride + by] = tmp[by];
        }
      }
    }
  }
  return out;
}

function readGLB(file) {
  const b = fs.readFileSync(file);
  if (b.toString('latin1', 0, 4) !== 'glTF') throw new Error('no es GLB: ' + file);
  const n = b.readUInt32LE(12), j = JSON.parse(b.slice(20, 20 + n).toString('utf8'));
  const bin = new Uint8Array(b.buffer, b.byteOffset + 20 + n + 8, b.readUInt32LE(20 + n));
  const views = {};
  const view = (i) => {
    if (views[i]) return views[i];
    const v = j.bufferViews[i], x = v.extensions && v.extensions.EXT_meshopt_compression;
    if (!x) return (views[i] = bin.slice(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength));
    const src = bin.subarray(x.byteOffset || 0, (x.byteOffset || 0) + x.byteLength);
    if (x.filter && x.filter !== 'NONE') throw new Error('filtro ' + x.filter);
    if (x.mode === 'TRIANGLES') {
      const ix = decodeIndex(src, x.count);
      return (views[i] = new Uint8Array((x.byteStride === 2 ? Uint16Array.from(ix) : ix).buffer));
    }
    return (views[i] = decodeVertex(src, x.count, x.byteStride));
  };
  const NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }, T = { 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
  const acc = (i) => {
    const a = j.accessors[i], v = view(a.bufferView), c = NC[a.type], A = T[a.componentType], bs = A.BYTES_PER_ELEMENT;
    const st = j.bufferViews[a.bufferView].byteStride || c * bs, off = a.byteOffset || 0, out = new A(a.count * c);
    const dv = new DataView(v.buffer, v.byteOffset, v.byteLength);
    const rd = { 5121: 'getUint8', 5122: 'getInt16', 5123: 'getUint16', 5125: 'getUint32', 5126: 'getFloat32' }[a.componentType];
    for (let k = 0; k < a.count; k++) for (let q = 0; q < c; q++) out[k * c + q] = dv[rd](off + k * st + q * bs, true);
    return out;
  };
  return { json: j, acc };
}
module.exports = { readGLB };
