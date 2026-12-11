// Descarga los modelos de origen (Z-Anatomy / BodyParts3D, CC BY-SA 4.0; ~54 MB) y comprueba su huella SHA-256.
// Uso:  node descargar.js <carpeta>     y después:  node --max-old-space-size=6000 convertir.js <carpeta>
const fs = require('fs'), crypto = require('crypto'), path = require('path');
const DIR = process.argv[2];
if (!DIR) { console.error('Falta la carpeta de destino'); process.exit(1); }
fs.mkdirSync(DIR, { recursive: true });
const B = 'https://raw.githubusercontent.com/authorOd/3d-anatomy-atlas/main/packages/data/releases/1.2.0/';
const SALTAR = /^(insertions|joints\.(joints_of_skull|thoracic))/;
const bajar = async (u) => { const r = await fetch(u, { headers: { 'User-Agent': 'generic-client' } }); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + u); return Buffer.from(await r.arrayBuffer()); };
(async () => {
  const man = path.join(DIR, 'manifest.json');
  if (!fs.existsSync(man)) fs.writeFileSync(man, await bajar(B + 'manifest.json'));
  const m = JSON.parse(fs.readFileSync(man, 'utf8'));
  let tot = 0, mal = 0;
  for (const c of m.chunks) {
    if (SALTAR.test(c.id) || !/^[\w.-]+$/.test(c.id)) continue;
    const f = c.files[/^regions/.test(c.id) ? 'economy' : 'standard'], out = path.join(DIR, c.id + '.glb');
    if (!fs.existsSync(out) || fs.statSync(out).size !== f.bytes) fs.writeFileSync(out, await bajar(B + f.path));
    const b = fs.readFileSync(out);
    if (crypto.createHash('sha256').update(b).digest('hex') !== f.sha256) { console.log('HUELLA DISTINTA', c.id); mal++; }
    tot += b.length;
  }
  console.log((tot / 1e6).toFixed(1) + ' MB comprobados, problemas: ' + mal);
})();
