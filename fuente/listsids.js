// Herramienta de verificación: lista estructuras del modelo y fichas faltantes.  node fuente/listsids.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, 'js');
const files = fs.readdirSync(dir).filter((f) => /^(0|1|2)\d_.*\.js$/.test(f) && !f.startsWith('01_')).sort();
let code = files.map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
code += '\nbuildBones();buildMuscles();buildNerves();buildVessels();buildOrgans();\n;({M:MODEL.meshes.map(m=>m.layer+"|"+m.sid), INFO})';
const r = vm.runInNewContext(code, { console });
const by = {};
for (const k of r.M) { const [l, s] = k.split('|'); (by[l] = by[l] || new Set()).add(s); }
const missing = [];
for (const l in by) { console.log(l + ' (' + by[l].size + '): ' + [...by[l]].join(' ')); for (const s of by[l]) if (!r.INFO[s]) missing.push(s); }
console.log('\nSIN FICHA (' + missing.length + '): ' + missing.join(' '));
const extra = Object.keys(r.INFO).filter((k) => !Object.values(by).some((set) => set.has(k)));
console.log('FICHAS SIN MALLA: ' + extra.join(' '));
