// Convierte los datos de Z-Anatomy (CC BY-SA 4.0) al formato compacto del atlas.
//   node convertir.js <carpeta con manifest.json y *.glb>
// Salida: ../js/17_modelo_datos.js   (malla simplificada, con oclusión ambiental precalculada)
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const cargar = require('./cargar.js'), simplificar = require('./simplificar.js');
const Z = process.argv[2], HRA = process.argv[3];
if (!Z) { console.log('uso: node convertir.js <carpeta de datos>'); process.exit(1); }
const t0 = Date.now();
const { meshes } = cargar(Z);
// nombre corto sin sistema ni lado; lado deducido
for (const m of meshes) {
  m.key = m.id.replace(/^[a-z]+\./, '').replace(/_[lr](_\d+)?$/, '$1');
  m.lado = m.side === 'left' ? 'L' : m.side === 'right' ? 'R' : '';
}
if (HRA) require('./hra_integrar.js')(meshes, HRA);
console.log('cargado', meshes.length, 'mallas', Date.now() - t0, 'ms');

/* ---------- tabla de correspondencias ---------- */
const lines = fs.readdirSync(__dirname).filter((f) => /^mapa_.*\.txt$/.test(f)).sort().map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n').split(/\r?\n/).filter((l) => l && l[0] !== '#');
const gen = [];
const G = (...a) => gen.push(a.join('|'));
for (let i = 3; i <= 7; i++) G('hueso', 'vert_cerv', 'Vértebra C' + i + (i === 7 ? ' (prominente)' : ''), 'vertebra_c' + i);
for (let i = 1; i <= 12; i++) G('hueso', 'vert_tor', 'Vértebra T' + i, 'vertebra_t' + i);
for (let i = 1; i <= 5; i++) G('hueso', 'vert_lum', 'Vértebra L' + i, 'vertebra_l' + i);
const ESP = ['C2', 'C3', 'C4', 'C5', 'C6', 'C7', ...Array.from({ length: 12 }, (_, i) => 'T' + (i + 1)), 'L1', 'L2', 'L3', 'L4', 'L5', 'S1'];
for (let i = 0; i + 1 < ESP.length; i++) G('hueso', 'disco', 'Disco ' + ESP[i] + '–' + ESP[i + 1], 'intervertebral_disc_' + ESP[i].toLowerCase() + '_' + ESP[i + 1].toLowerCase(), 'k=disco');
['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'].forEach((n, i) => G('hueso', 'costilla', 'Costilla ' + (i + 1) + (i < 7 ? ' (verdadera)' : i < 10 ? ' (falsa)' : ' (flotante)'), n + '_rib'));
for (const [en, es] of [['lower', 'inferior'], ['upper', 'superior']])
  for (const [k, n] of [['medial_incisor', 'Incisivo central'], ['lateral_incisor', 'Incisivo lateral'], ['canine', 'Canino'], ['first_premolar', 'Primer premolar'], ['second_premolar', 'Segundo premolar'], ['first_molar_tooth', 'Primer molar'], ['second_molar_tooth', 'Segundo molar']])
    G('hueso', 'dientes', n + ' ' + es, en + '_' + k, 'e=.008');
const ORD = [['first', 'Primer'], ['second', 'Segundo'], ['third', 'Tercer'], ['fourth', 'Cuarto'], ['fifth', 'Quinto']];
const DEDO = ['pulgar', 'índice', 'dedo medio', 'anular', 'meñique'];
const FAL = [['proximal', 'proximal'], ['middle', 'media'], ['distal', 'distal']];
ORD.forEach(([en, es], i) => {
  G('hueso', 'metacarpianos', es + ' metacarpiano', en + '_metacarpal_bone');
  G('hueso', 'metatarsianos', es + ' metatarsiano', en + '_metatarsal_bone');
  for (const [fe, fs_] of FAL) if (!(i === 0 && fe === 'middle')) G('hueso', 'falanges_mano', 'Falange ' + fs_ + ' del ' + DEDO[i], fe + '_phalanx_of_' + en + '_finger_of_hand');
});
G('hueso', 'falanges_pie', 'Falange proximal del hallux', 'proximal_phalanx_of_first_finger_of_foot');
G('hueso', 'falanges_pie', 'Falange distal del hallux', 'distal_phalanx_of_first_finger_of_foot');
for (const [fe, , pl] of [['proximal', '', 'proximales'], ['middle', '', 'medias'], ['distal', '', 'distales']]) G('hueso', 'falanges_pie', 'Falanges ' + pl + ' del pie (2.º–5.º)', ORD.slice(1).map(([en]) => fe + '_phalanx_of_' + en + '_finger_of_foot').join(' '));

const ENT = lines.concat(gen).map((l) => {
  const [layer, sid, label, src, opt] = l.split('|'), o = {};
  for (const p of (opt || '').split(/,(?=[a-z])/)) {
    if (!p) continue;
    let r;
    if ((r = /^y([<>])([\d.]+)$/.exec(p))) o.corte = [r[1], +r[2]];
    else if ((r = /^([a-z]+)=(.*)$/.exec(p))) o[r[1]] = r[2]; else o[p] = 1;
  }
  return { layer, sid, label: label || null, src: src.split(/\s+/), o };
});
const ERR = { insercion: .02, hueso: .014, ligamento: .02, musculo: .03, nervio: .018, arteria: .016, vena: .018, organo: .022, piel: .05 };
const ESID = { esclera: .004, cornea: .003, conjuntiva: .004, coroides: .004, retina: .003, vitreo: .004, cristalino: .003, zonula: .003, cuerpo_ciliar: .004, iris: .003, humor_acuoso: .003, malla_trabecular: .003, canal_schlemm: .003, utero: .01, trompa_uterina: .008, ovario: .008, mama: .008, vulva: .004, vagina: .006, uretra_femenina: .004, perine: .006, musc_perine: .006, placenta: .04, cordon_umbilical: .02, membrana_timpanica: .004, trompa_eustaquio: .008, cricotiroideo: .006, cricoaritenoideo_posterior: .006, cricoaritenoideo_lateral: .006, aritenoideos: .006, tiroaritenoideo: .006, oido_interno: .004, hipofisis: .008, aparato_lagrimal: .008, cerebro: .05, cerebelo: .045, tronco_encefalico: .03, dientes: .008, huesecillos: .004, falanges_mano: .012, metacarpianos: .014, falanges_pie: .012, escafoides: .012, semilunar: .012, piramidal: .012, pisiforme: .012, trapecio: .012, trapezoide: .012, grande: .012, ganchoso: .012, extraoculares: .012, globo_ocular: .01, oido_interno: .012, mimica: .025, orbicular_ojo: .025, orbicular_boca: .025, etmoides: .03, intercostales: .022 };
// piezas que se simplifican juntas para que no se abran grietas entre vecinas
const CONJ = (e) => (e.sid === 'cerebro' && e.label !== 'Sustancia blanca') || e.sid === 'cerebelo' || e.sid === 'piel' ? e.sid : '';
const ESQ = (p) => new RegExp('^' + p.replace(/\*/g, '.*') + '$');
const usada = new Set();
const unidades = new Map();   // clave → {classes, parts}
let sinFuente = [];
for (const e of ENT) {
  let ms = [];
  for (const p of e.src) {
    const f = p === '@piel' ? meshes.filter((m) => m.sys === 'regions' && !/hair|eyelash|eyebrow$/.test(m.key)) : meshes.filter((m) => ESQ(p).test(m.key) && m.sys !== 'regions' && m.sys !== 'insertions');
    if (!f.length) sinFuente.push(e.sid + ': ' + p);
    ms.push(...f);
  }
  ms = [...new Set(ms)].filter((m) => !(usada.has(m) && !e.o.corte));
  ms.forEach((m) => usada.add(m));
  const lados = {};
  for (const m of ms) {
    const s = e.o.medio ? '' : e.o.izq || e.o.espejo ? 'L' : e.o.der ? 'R' : m.lado;
    (lados[s] = lados[s] || []).push(m);
  }
  for (const s in lados) {
    const conj = CONJ(e);
    for (const m of lados[s]) {
      // cada malla de origen es una parte (para las fibras); las conjuntas se unen
      const k = conj ? conj + '|' + s : [e.layer, e.sid, e.label, s, m.key, e.o.corte || ''].join('|');
      let u = unidades.get(k);
      if (!u) { u = { k, ent: [], parts: [], side: s, conj }; unidades.set(k, u); }
      let ei = u.ent.indexOf(e); if (ei < 0) { ei = u.ent.length; u.ent.push(e); }
      u.parts.push({ m, ei });
    }
  }
}
console.log('SIN FUENTE (' + sinFuente.length + '):', sinFuente.join(' · '));
/* ---------- inserciones musculares (origen / inserción) sobre el hueso ---------- */
const normM = (k) => k.split('_').filter((t) => t && !/^(muscles?|of|the|m)$/.test(t)).join('_');
const porMusculo = new Map();
for (const u of unidades.values()) for (const p of u.parts) { const e = u.ent[p.ei]; if (e.layer === 'musculo' && !porMusculo.has(normM(p.m.key))) porMusculo.set(normM(p.m.key), e); }
const sinMusculo = new Set(); let nIns = 0;
// nombres de inserción que no coinciden con el de la malla del músculo: [sid, rótulo opcional]
const ALIAS = { biceps_brachii_muscle: ['biceps'], biceps_femoris_muscle: ['biceps_femoral'], deltoid_muscle: ['deltoides'], pectoralis_major_muscle: ['pectoral_mayor'],
  triceps_brachii_muscle: ['triceps'], masseter: ['masetero'], pronator_teres: ['pronador_redondo'], flexor_carpi_ulnaris: ['flexor_cubital_carpo'],
  extensor_carpi_ulnaris: ['extensor_cubital_carpo'], flexor_digitorum_superficialis: ['flexor_superficial_dedos'], adductor_pollicis: ['aductor_pulgar'],
  lateral_pterygoid_muscle: ['pterigoideos', 'Pterigoideo lateral'], iliopsoas_muscle: ['psoas', 'Iliopsoas'], quadriceps_femoris_muscle: ['recto_femoral', 'Cuádriceps (tendón común)'],
  triceps_surae_muscle: ['gastrocnemio', 'Tríceps sural (tendón calcáneo)'], patellar_ligament: ['recto_femoral', 'Ligamento rotuliano'],
  common_extensor_tendon: ['extensor_dedos', 'Tendón extensor común (epicóndilo lateral)'], common_flexor_tendon: ['flexor_radial_carpo', 'Tendón flexor común (epicóndilo medial)'],
  erector_spinae: ['erector_columna', 'Erector de la columna'], levator_ani: ['elevador_ano', 'Elevador del ano'], trochanteric_insertion: ['gluteo_medio', 'Glúteos medio y menor (trocánter mayor)'] };
const porSid = new Map(); for (const e of ENT) if (e.layer === 'musculo' && !porSid.has(e.sid)) porSid.set(e.sid, e);
for (const m of meshes) {
  if (m.sys !== 'insertions') continue;
  const r = /^(.*?)_(origin|insertion)(_\d+)?$/.exec(m.key); if (!r) { sinMusculo.add(m.key); continue; }
  const b = normM(r[1]);
  let e = porMusculo.get(b) || porMusculo.get(b + '_tendon') || porMusculo.get(b.replace(/_(manus|hand)$/, '')) || porMusculo.get(b.replace(/_(pedis|foot)$/, ''));
  if (!e) for (const [k, v] of porMusculo) if (k.length > 8 && (k.startsWith(b + '_') || b.startsWith(k + '_'))) { e = v; break; }
  let rot = null;
  if (!e && ALIAS[r[1]] && porSid.has(ALIAS[r[1]][0])) { e = porSid.get(ALIAS[r[1]][0]); rot = ALIAS[r[1]][1] || null; }
  if (!e) { sinMusculo.add(r[1]); continue; }
  const tipo = r[2] === 'origin' ? 'O' : 'I', lbl = tipo + '|' + (rot || e.label || '');
  const ent = { layer: 'insercion', sid: e.sid, label: lbl, src: [], o: { c: tipo === 'O' ? '.88,.30,.26' : '.22,.50,.95' } };
  const k = ['insercion', e.sid, lbl, m.lado, m.key, ''].join('|');
  let u = unidades.get(k); if (!u) { u = { k, ent: [ent], parts: [], side: m.lado, conj: '' }; unidades.set(k, u); }
  u.parts.push({ m, ei: 0 }); nIns++;
}
console.log('inserciones asignadas', nIns, '· sin músculo (' + sinMusculo.size + '):', [...sinMusculo].join(' '));

/* ---------- construir mallas ---------- */
function tejido(e, mk) {
  if (e.o.k) return e.o.k;
  if (e.layer === 'musculo') return /^(tendon|ligament|fascia)$/.test(mk.kind) && !/raphe/.test(mk.key) ? 'tendon' : '';
  if (e.layer === 'hueso') return mk.kind === 'cartilage' ? 'cart' : mk.kind === 'tooth' ? 'diente' : '';
  return '';
}
function construir(u) {
  const pos = [], idx = [], cls = [], map = new Map(), clases = [];
  for (const { m, ei } of u.parts) {
    const e = u.ent[ei], loc = new Int32Array(m.pos.length / 3);
    for (let v = 0; v < loc.length; v++) {
      const key = [0, 1, 2].map((k) => Math.round(m.pos[v * 3 + k] * 160)).join(',');
      let n = map.get(key);
      if (n === undefined) { n = pos.length / 3; map.set(key, n); pos.push(m.pos[v * 3], m.pos[v * 3 + 1], m.pos[v * 3 + 2]); }
      loc[v] = n;
    }
    for (let t = 0; t < m.idx.length; t += 3) {
      const a = loc[m.idx[t]], b = loc[m.idx[t + 1]], c = loc[m.idx[t + 2]];
      if (a === b || b === c || a === c) continue;
      if (e.layer === 'piel' && m.mat[t / 3].key === 'skin-in') continue; // cara interna de la piel
      if (e.layer === 'piel' && [a, b, c].every((v) => Math.abs(pos[v * 3]) < .04)) continue; // tabique entre las dos mitades
      let polis = [[a, b, c]];
      if (e.o.corte) { // recorte exacto por un plano horizontal
        const y0 = e.o.corte[1], sg = e.o.corte[0] === '<' ? -1 : 1, d = (v) => sg * (pos[v * 3 + 1] - y0), out = [];
        for (let k = 0; k < 3; k++) {
          const p = polis[0][k], q = polis[0][(k + 1) % 3], dp = d(p), dq = d(q);
          if (dp >= 0) out.push(p);
          if ((dp >= 0) !== (dq >= 0)) {
            const key = 'c' + Math.min(p, q) + ',' + Math.max(p, q);
            let n = map.get(key);
            if (n === undefined) { n = pos.length / 3; map.set(key, n); const f = dp / (dp - dq); pos.push(pos[p * 3] + (pos[q * 3] - pos[p * 3]) * f, y0, pos[p * 3 + 2] + (pos[q * 3 + 2] - pos[p * 3 + 2]) * f); }
            out.push(n);
          }
        }
        if (out.length < 3) continue;
        polis = []; for (let k = 1; k + 1 < out.length; k++) polis.push([out[0], out[k], out[k + 1]]);
      }
      // sexo: el de la malla (femenino.js) o el de la línea del mapa (sx=m / sx=f); vacío = ambos
      const tj = tejido(e, m.mat[t / 3]), sx = m.sexo || e.o.sx || '', ck = ei + '/' + tj + '/' + sx;
      let ci = clases.findIndex((q) => q.ck === ck);
      if (ci < 0) { ci = clases.length; clases.push({ ck, e, k: tj, n: 0, sx }); }
      clases[ci].n++;
      for (const p of polis) { idx.push(...p); cls.push(ci); }
    }
  }
  if (u.conj) { // unificar la orientación de las caras de piezas unidas
    const E = new Map(), nt = idx.length / 3, vis = new Uint8Array(nt);
    const kk = (a, b) => (a < b ? a + ',' + b : b + ',' + a);
    for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) { const q = kk(idx[t * 3 + k], idx[t * 3 + (k + 1) % 3]); const l = E.get(q); if (l) l.push(t); else E.set(q, [t]); }
    let vueltas = 0;
    for (let s = 0; s < nt; s++) {
      if (vis[s]) continue;
      vis[s] = 1; const cola = [s];
      while (cola.length) {
        const t = cola.pop();
        for (let k = 0; k < 3; k++) {
          const a = idx[t * 3 + k], b = idx[t * 3 + (k + 1) % 3], l = E.get(kk(a, b));
          if (l.length !== 2) continue;
          const n = l[0] === t ? l[1] : l[0]; if (vis[n]) continue;
          vis[n] = 1; cola.push(n);
          for (let j = 0; j < 3; j++) if (idx[n * 3 + j] === a && idx[n * 3 + (j + 1) % 3] === b) { const w = idx[n * 3 + 1]; idx[n * 3 + 1] = idx[n * 3 + 2]; idx[n * 3 + 2] = w; vueltas++; break; }
        }
      }
    }
    if (vueltas) console.log('  ', u.k, 'caras reorientadas', vueltas, 'de', nt);
  }
  return { pos, idx, cls, clases };
}
const haus = (A, B, g) => { // fracción de vértices de A (reflejados) sin vecino en B a menos de ~g
  const set = new Set(), kk = (x, y, z) => x + ',' + y + ',' + z;
  for (let i = 0; i < B.length; i += 3) set.add(kk(Math.round(B[i] / g), Math.round(B[i + 1] / g), Math.round(B[i + 2] / g)));
  let no = 0;
  for (let i = 0; i < A.length; i += 3) {
    const x = Math.round(-A[i] / g), y = Math.round(A[i + 1] / g), z = Math.round(A[i + 2] / g);
    let f = false;
    for (let p = -1; p <= 1 && !f; p++) for (let q = -1; q <= 1 && !f; q++) for (let r = -1; r <= 1 && !f; r++) f = set.has(kk(x + p, y + q, z + r));
    if (!f) no++;
  }
  return no / (A.length / 3);
};
const U = [];
for (const u of unidades.values()) {
  if (u.hecha) continue;
  u.g = construir(u);
  if (u.side === 'L') {
    const kr = u.conj ? u.conj + '|R' : [u.ent[0].layer, u.ent[0].sid, u.ent[0].label, 'R', u.parts[0].m.key, u.ent[0].o.corte || ''].join('|');
    const r = unidades.get(kr);
    if (u.ent[0].o.espejo) u.espejo = true;
    else if (r) {
      r.g = construir(r);
      const L = u.ent[0].layer, g = L === 'hueso' || L === 'musculo' || L === 'ligamento' ? .3 : L === 'nervio' && u.conj ? .3 : .12;
      if (haus(u.g.pos, r.g.pos, g) < .03 && haus(r.g.pos, u.g.pos, g) < .03) { u.espejo = true; r.hecha = true; }
    }
  }
  if (u.g.idx.length) U.push(u);
}
const st = {};
let ti = 0, tf = 0, tv = 0;
for (const u of U) {
  const e = u.ent[0], err = e.o.e ? +e.o.e : ESID[e.sid] || ERR[e.layer];
  const n0 = u.g.idx.length / 3;
  let g = simplificar(u.g, err, Math.min(n0, 40));
  // quitar fragmentos sueltos minúsculos queda para la codificación
  u.s = g; u.s.clases = u.g.clases;
  const n1 = g.idx.length / 3; ti += n0; tf += n1; tv += n1 * (u.espejo ? 2 : 1);
  const q = st[e.layer] = st[e.layer] || { n: 0, a: 0, b: 0, v: 0, top: [] };
  q.n++; q.a += n0; q.b += n1; q.v += n1 * (u.espejo ? 2 : 1); q.top.push([u.k, n0, n1]);
}
console.log('triángulos origen', ti, '→ guardados', tf, '→ mostrados', tv, '|', Math.round((Date.now() - t0) / 1000) + ' s');
for (const l in st) { st[l].top.sort((a, b) => b[2] - a[2]); console.log(' ', l, st[l].n, 'piezas', st[l].a, '→', st[l].b, '(mostrados ' + st[l].v + ')  mayores:', st[l].top.slice(0, 6).map((x) => x[0].split('|').slice(1, 5).join('/') + ' ' + x[1] + '→' + x[2]).join(' · ')); }

/* ---------- cuantización (0,05 mm) y soldado ---------- */
const PASO = 200;
for (const u of U) {
  const map = new Map(), q = [], idx = [], cls = [], loc = [];
  for (let v = 0; v < u.s.pos.length; v += 3) {
    const x = Math.round(u.s.pos[v] * PASO), y = Math.round(u.s.pos[v + 1] * PASO), z = Math.round(u.s.pos[v + 2] * PASO), k = x + ',' + y + ',' + z;
    let n = map.get(k); if (n === undefined) { n = q.length / 3; map.set(k, n); q.push(x, y, z); }
    loc.push(n);
  }
  for (let t = 0; t < u.s.idx.length; t += 3) {
    const a = loc[u.s.idx[t]], b = loc[u.s.idx[t + 1]], c = loc[u.s.idx[t + 2]];
    if (a !== b && b !== c && a !== c) { idx.push(a, b, c); cls.push(u.s.cls[t / 3]); }
  }
  u.q = q; u.idx = idx; u.cls = cls; u.clases = u.g.clases; u.s = null; u.g = null;
  // normales
  const nv = q.length / 3, N = new Float64Array(nv * 3);
  for (let t = 0; t < idx.length; t += 3) {
    const [a, b, c] = [idx[t] * 3, idx[t + 1] * 3, idx[t + 2] * 3];
    const ux = q[b] - q[a], uy = q[b + 1] - q[a + 1], uz = q[b + 2] - q[a + 2], vx = q[c] - q[a], vy = q[c + 1] - q[a + 1], vz = q[c + 2] - q[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    for (const o of [a, b, c]) { N[o] += nx; N[o + 1] += ny; N[o + 2] += nz; }
  }
  for (let o = 0; o < N.length; o += 3) { const l = Math.hypot(N[o], N[o + 1], N[o + 2]) || 1; N[o] /= l; N[o + 1] /= l; N[o + 2] /= l; }
  u.N = N;
}

/* ---------- oclusión ambiental: rayos sobre rejilla de vóxeles + cavidad por curvatura ---------- */
const VX = .5, X0 = -38, Y0 = -3, Z0 = -16, NX = 152, NY = 360, NZ = 84, NXY = NX * NY;
const GR = { hueso: 0, ligamento: 0, musculo: 1, nervio: 2, arteria: 2, vena: 2, organo: 3 };
const INTERNO = /^(mama|esclera|cornea|conjuntiva|coroides|retina|vitreo|cristalino|zonula|cuerpo_ciliar|iris|humor_acuoso|malla_trabecular|canal_schlemm|membrana_timpanica|trompa_eustaquio|cuerpo_calloso|talamo|ganglios_basales|hipocampo|ventriculos|senos_venosos|bronquios|oido_interno|huesecillos|venas_cardiacas|hipofisis|optico|oculomotores|trigemino|olfatorio|cerebral_.*|poligono_willis|basilar|cerebelosas|coronaria_.*|tronco_encefalico)$/;
const interno = (e) => !!e.o.esc || INTERNO.test(e.sid) || /Sustancia blanca|Válvula|papilares|Pirámides|Pelvis y|Iris|Cristalino|Uretra/.test(e.label || '');
const occ = [0, 1, 2, 3].map(() => new Uint8Array(NX * NY * NZ));
for (const u of U) {
  const e = u.ent[0], g = GR[e.layer]; if (g === undefined || interno(e)) continue;
  for (const sx of u.espejo ? [1, -1] : [1]) for (let t = 0; t < u.idx.length; t += 3) {
    const P = [0, 1, 2].map((k) => { const o = u.idx[t + k] * 3; return [u.q[o] / PASO * sx, u.q[o + 1] / PASO, u.q[o + 2] / PASO]; });
    const L = Math.max(...[[0, 1], [1, 2], [0, 2]].map(([a, b]) => Math.hypot(...P[a].map((v, k) => v - P[b][k])))), n = Math.max(1, Math.min(12, Math.ceil(L / (VX * .7))));
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) {
      const a = i / n, b = j / n, c = 1 - a - b;
      const x = Math.floor((P[0][0] * a + P[1][0] * b + P[2][0] * c - X0) / VX), y = Math.floor((P[0][1] * a + P[1][1] * b + P[2][1] * c - Y0) / VX), z = Math.floor((P[0][2] * a + P[1][2] * b + P[2][2] * c - Z0) / VX);
      if (x >= 0 && y >= 0 && z >= 0 && x < NX && y < NY && z < NZ) occ[g][z * NXY + y * NX + x] = 1;
    }
  }
}
for (let i = 0; i < occ[1].length; i++) occ[1][i] |= occ[0][i];
const DIRS = []; for (let i = 0; i < 64; i++) { const y = 1 - (2 * (i + .5)) / 64, r = Math.sqrt(1 - y * y), a = i * 2.399963; DIRS.push([r * Math.cos(a), y, r * Math.sin(a)]); }
for (const u of U) {
  const e = u.ent[0], g = GR[e.layer], nv = u.q.length / 3, ao = new Float64Array(nv).fill(1);
  // cavidad
  const S = new Float64Array(nv * 3), K = new Float64Array(nv), Lm = new Float64Array(nv);
  for (let t = 0; t < u.idx.length; t += 3) for (let k = 0; k < 3; k++) {
    const a = u.idx[t + k], b = u.idx[t + (k + 1) % 3];
    const d = Math.hypot(u.q[a * 3] - u.q[b * 3], u.q[a * 3 + 1] - u.q[b * 3 + 1], u.q[a * 3 + 2] - u.q[b * 3 + 2]);
    for (const [p, q] of [[a, b], [b, a]]) { for (let w = 0; w < 3; w++) S[p * 3 + w] += u.q[q * 3 + w]; K[p]++; Lm[p] += d; }
  }
  const cav = new Float64Array(nv);
  for (let v = 0; v < nv; v++) {
    if (!K[v]) continue;
    let d = 0; for (let w = 0; w < 3; w++) d += (S[v * 3 + w] / K[v] - u.q[v * 3 + w]) * u.N[v * 3 + w];
    cav[v] = d / (Lm[v] / K[v] || 1);
  }
  if (g !== undefined && !interno(e)) for (let v = 0; v < nv; v++) {
    const n = [u.N[v * 3], u.N[v * 3 + 1], u.N[v * 3 + 2]], p = [0, 1, 2].map((k) => u.q[v * 3 + k] / PASO + n[k] * .75);
    let w = 0, s = 0;
    for (const d of DIRS) {
      const c = d[0] * n[0] + d[1] * n[1] + d[2] * n[2]; if (c < .12) continue;
      w += c;
      for (let r = .35; r < 5.2; r += .45) {
        const x = Math.floor((p[0] + d[0] * r - X0) / VX), y = Math.floor((p[1] + d[1] * r - Y0) / VX), z = Math.floor((p[2] + d[2] * r - Z0) / VX);
        if (x < 0 || y < 0 || z < 0 || x >= NX || y >= NY || z >= NZ) break;
        if (occ[g][z * NXY + y * NX + x]) { s += c * (1 - r / 6.2); break; }
      }
    }
    ao[v] = w ? Math.max(.42, 1 - .72 * s / w) : 1;
  }
  for (let v = 0; v < nv; v++) ao[v] = Math.max(.34, Math.min(1, ao[v] * (1 - Math.max(-.1, Math.min(.4, cav[v] * .9)))));
  // suavizado
  for (let it = 0; it < 2; it++) {
    const A = new Float64Array(nv);
    for (let t = 0; t < u.idx.length; t += 3) for (let k = 0; k < 3; k++) { const a = u.idx[t + k], b = u.idx[t + (k + 1) % 3]; A[a] += ao[b]; A[b] += ao[a]; }
    for (let v = 0; v < nv; v++) if (K[v]) ao[v] = .6 * ao[v] + .4 * A[v] / K[v];
  }
  u.ao = ao;
}
console.log('oclusión lista', Math.round((Date.now() - t0) / 1000) + ' s');

/* ---------- codificación: recorrido de la malla + predicción por paralelogramo ---------- */
// agrupar por capa/tejido para poder dibujar en lotes
const OL = ['hueso', 'insercion', 'ligamento', 'musculo', 'nervio', 'arteria', 'vena', 'organo', 'piel'];
U.sort((a, b) => OL.indexOf(a.ent[0].layer) - OL.indexOf(b.ent[0].layer));
const OPS = [], REF = [], POS = [], AOS = [], CLS = [], CAB = [];
const vi = (A, n) => { while (n > 127) { A.push((n & 127) | 128); n >>>= 7; } A.push(n); };
const zz = (n) => (n < 0 ? -2 * n - 1 : 2 * n);
for (const u of U) {
  const nt = u.idx.length / 3, I = u.idx, q = u.q, ed = new Map(), nv0 = q.length / 3, key = (a, b) => a * nv0 + b;
  for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) { const kk = key(I[t * 3 + k], I[t * 3 + (k + 1) % 3]); ed.set(kk, ed.has(kk) ? -1 : t); }
  const vis = new Uint8Array(nt), nw = new Int32Array(nv0).fill(-1), ord = [];
  let lao = 31, lx = 0, ly = 0, lz = 0, lc = 0, cnt = 0;
  const nuevo = (v, px, py, pz) => {
    nw[v] = ord.length; ord.push(v);
    vi(POS, zz(q[v * 3] - px)); vi(POS, zz(q[v * 3 + 1] - py)); vi(POS, zz(q[v * 3 + 2] - pz));
    lx = q[v * 3]; ly = q[v * 3 + 1]; lz = q[v * 3 + 2];
    const a = Math.round(u.ao[v] * 31); AOS.push(zz(a - lao)); lao = a;
  };
  const suelto = (v) => { if (nw[v] < 0) { REF.push(0); nuevo(v, lx, ly, lz); } else vi(REF, ord.length - nw[v]); };
  const tri = (t) => { vis[t] = 1; cnt++; if (u.clases.length > 1) CLS.push(u.cls[t]); };
  for (let s = 0; s < nt; s++) {
    if (vis[s]) continue;
    const [a, b, c] = [I[s * 3], I[s * 3 + 1], I[s * 3 + 2]];
    suelto(a); suelto(b); suelto(c); tri(s);
    const st2 = [[c, a, b], [b, c, a], [a, b, c]];
    while (st2.length) {
      const [p, r, o] = st2.pop(), t = ed.get(key(r, p));
      if (t === undefined || t < 0 || vis[t]) { OPS.push(0); continue; }
      let v = -1; for (let k = 0; k < 3; k++) { const w = I[t * 3 + k]; if (w !== p && w !== r) v = w; }
      if (nw[v] < 0) { OPS.push(1); nuevo(v, q[p * 3] + q[r * 3] - q[o * 3], q[p * 3 + 1] + q[r * 3 + 1] - q[o * 3 + 1], q[p * 3 + 2] + q[r * 3 + 2] - q[o * 3 + 2]); }
      else { OPS.push(2); vi(REF, ord.length - nw[v]); }
      tri(t);
      // triángulo (r, p, v): aristas p→v y v→r
      st2.push([v, r, p]); st2.push([p, v, r]);
    }
  }
  if (cnt !== nt) throw new Error('recorrido incompleto');
  CAB.push({ s: u.side, m: u.espejo ? 1 : 0, v: ord.length, t: nt, e: u.ent[0].o.eje ? u.ent[0].o.eje.split(',').map(Number) : 0, u: u.ent[0].o.uv || 0,
    c: u.clases.map((c) => [c.e.layer, c.e.sid, c.e.label || 0, c.k || 0, c.e.o.c ? c.e.o.c.split(',').map(Number) : 0, c.e.o.a ? +c.e.o.a : 0, c.e.o.esc || 0, c.sx || 0]) });
}
// compactar símbolos: cuatro operaciones por byte
const op4 = new Uint8Array(Math.ceil(OPS.length / 4)); OPS.forEach((o, i) => (op4[i >> 2] |= o << ((i & 3) * 2)));
const flujos = [op4, REF, POS, AOS, CLS].map((a) => Buffer.from(a));
const cab = Buffer.from(JSON.stringify({ paso: PASO, flujos: flujos.map((f) => f.length), u: CAB }), 'utf8');
const n4 = Buffer.alloc(4); n4.writeUInt32LE(cab.length);
const todo = Buffer.concat([n4, cab, ...flujos]);
const z = zlib.deflateSync(todo, { level: 9, memLevel: 9 });
console.log('bytes: cabecera', cab.length, 'flujos', flujos.map((f) => f.length + '(' + zlib.deflateSync(f, { level: 9 }).length + ')').join(' '), '→ comprimido', z.length, 'base64', Math.ceil(z.length / 3) * 4);
fs.writeFileSync(path.join(__dirname, '..', 'js', '17_modelo_datos.js'),
  '/* Modelo anatómico real (datos comprimidos). Obra derivada de Z-Anatomy / BodyParts3D, licencia CC BY-SA 4.0.\n   Generado con herramientas/convertir.js: no editar a mano. Ver créditos en 18_modelo_real.js */\nconst MODELO_REAL = \'' + z.toString('base64') + '\';\n');
console.log('vértices', CAB.reduce((a, c) => a + c.v, 0), 'triángulos', CAB.reduce((a, c) => a + c.t, 0), 'unidades', CAB.length, Math.round((Date.now() - t0) / 1000) + ' s');
