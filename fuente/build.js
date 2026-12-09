// Compila todo en un único HTML autónomo:  node fuente/build.js
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const jsDir = path.join(dir, 'js');
const files = fs.readdirSync(jsDir).filter((f) => f.endsWith('.js')).sort();
const js = files.map((f) => '/* ---- ' + f + ' ---- */\n' + fs.readFileSync(path.join(jsDir, f), 'utf8')).join('\n');
// comprobación de sintaxis
try { new Function(js); } catch (e) { console.error('ERROR DE SINTAXIS:', e.message); process.exit(1); }
const css = fs.readFileSync(path.join(dir, 'app.css'), 'utf8');
let html = fs.readFileSync(path.join(dir, 'index.template.html'), 'utf8');
html = html.replace('/*CSS*/', () => css).replace('/*JS*/', () => js.replace(/<\/script/gi, '<\\/script'));
const out = path.join(dir, '..', 'MedAtlas.html');
fs.writeFileSync(out, html);
console.log('OK ->', out, (html.length / 1024).toFixed(0) + ' KB,', files.length, 'archivos JS');
