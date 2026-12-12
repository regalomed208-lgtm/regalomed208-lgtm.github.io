/* =====================================================================
   IMÁGENES REALES desde Wikipedia / Wikimedia Commons (por enlace).
   - Se consulta la API pública de Wikipedia (CORS con origin=*).
   - Las imágenes se muestran directamente desde upload.wikimedia.org.
   - Se guarda en caché local solo la lista de enlaces y créditos.
   ===================================================================== */
const WIKI_API = 'https://en.wikipedia.org/w/api.php';
const COMMONS_API = 'https://commons.wikimedia.org/w/api.php';
const IMG_TTL = 14 * 24 * 3600 * 1000;
const IMG_MAX = 12;
const IMG_VER = 8;
const IMG_KIND = ['Foto real', 'Imagen médica', 'Ilustración', 'Modelo 3D', 'Imagen'];
const IMG_SKIP = /(^|[^a-z])(logo|icon|symbol|commons-|wiki(media|pedia|tionary|versity|books|data|news|source|quote|voyage)|question[_ ]book|edit-clear|padlock|ambox|flag[_ ]of|portal|disambig|stub|nuvola|crystal|folder|speaker|sound|audio|red[_ ]pog|pictogram|emblem|signature|locator|lock-|increase|decrease|steady|text-x|gnome|oojs|ui[_ ]icon|anatomy[_ ]posture[_ ]and[_ ]body[_ ]mechanics|heart[_ ]normal\.svg)/i;
const RX_MED = /x-?ray|radiograph|\bct\b|computed[_ ]tomograph|\bmri\b|magnetic[_ ]resonance|ultraso|sonograph|angiogra|endoscop|fluorosc|scintig|histolog|micrograph|laparoscop|colonoscop|arthroscop|radiopaedia|\bpet[_ ]scan/i;
const RX_3D = /anatomography|bodyparts3d|cc by-sa 2\.1 jp|animation|\b3d\b|rotation/i;
const RX_ILL = /gray'?s[_ ]anatomy|gray\d|sobotta|braus|illustration|drawing|diagram|blausen|openstax|connexions|anatomy[_ ]&[_ ]physiology|lithograph|schem|\.svg\b|scheme|cartoon|vector|engraving|\billu[ _\d]|sketch|croquis|smart[- ]servier/i;
const RX_PHOTO = /photograph|dissect|cadaver|specimen|prosect|surger|surgical|intraoperative|human[_ ]bones|bones[_ ]of|skeleton|museum|\bphoto|autopsy|necrops|anatomical[_ ]preparation|preparat/i;
/* relevancia: la imagen debe ser de anatomía humana (o clínica) y no de animales, comida, etc. */
const RX_REL = /anatom|dissect|cadaver|gray'?s|gray\d|sobotta|braus|histolog|micrograph|radiolog|x-?ray|radiograph|\bct\b|computed[_ ]tomograph|\bmri\b|magnetic[_ ]resonance|ultraso|sonograph|angiogra|surg|patholog|\bhuman|skelet|specimen|prosect|blausen|openstax|connexions|bodyparts3d|anatomography|endoscop|laparoscop|autops|cc by-sa 2\.1 jp/i;
/* complemento desde la categoría de Commons: solo disecciones, piezas e imagen médica */
const RX_STRICT = /dissect|cadaver|prosect|anatomical[_ ]preparation|specimen|x-?ray|radiograph|\bct\b|computed[_ ]tomograph|\bmri\b|magnetic[_ ]resonance|ultraso|sonograph|angiogra|endoscop|laparoscop|arthroscop|intraoperative|surgical/i;
const RX_BAD = /\b(giraffes?|rattus|rodents?|reptiles?|lizards?|amphibians?|whales?|sharks?|turtles?|elephants?|deer|goats?|rabbits?|lambs?|calf|dogs?|cats?|horses?|birds?|aves|fish(es)?|mice|mouse|rats?|pigs?|swine|sheep|cows?|cattle|bovine|canine|feline|equine|fossils?|dinosaurs?|moa|insects?|frogs?|chickens?|monkeys?|apes|primates|veterinary|zoolog\w*|food|cuisine|dish(es)?|recipes?|casseroles?|cooking|meat|offal|festival|concert|singers?|tattoos?|ovine|mammalia|prolacerta|giraffe|pakicet\w*|cetaceans?|milleretta|parareptil\w*|macroglossum|moths?|macaques?)\b/i;

const stripHTML = (s) => {
  if (!s) return '';
  const d = document.createElement('div');
  d.innerHTML = String(s);
  return (d.textContent || '').replace(/\s+/g, ' ').trim();
};

/* Convierte las dos respuestas de la API en una lista ordenada de imágenes */
function wikiParse(lead, files, strip, strict) {
  strip = strip || stripHTML;
  const out = [];
  const pages = (files && files.query && files.query.pages) ? Object.values(files.query.pages) : [];
  for (const p of pages) {
    const ii = p.imageinfo && p.imageinfo[0];
    if (!ii || !ii.url) continue;
    const name = p.title.replace(/^File:/, '');
    const mime = ii.mime || '';
    if (!/^image\/(jpeg|png|gif|svg\+xml|webp|tiff)/.test(mime)) continue;
    if (IMG_SKIP.test(name)) continue;
    if ((ii.width || 0) < 200 || (ii.height || 0) < 160) continue;
    if (mime === 'image/gif' && (ii.size || 0) > 6e6) continue;
    const md = ii.extmetadata || {};
    const cats = (md.Categories && md.Categories.value) || '';
    const desc = strip(md.ImageDescription && md.ImageDescription.value);
    const lic = strip(md.LicenseShortName && md.LicenseShortName.value);
    const hay = name + ' | ' + cats + ' | ' + desc + ' | ' + lic;
    const isLead = name === lead;
    if (RX_BAD.test(name + ' | ' + cats) || (!/human/i.test(name) && RX_BAD.test(desc))) continue;
    if (!isLead && !RX_REL.test(hay)) continue;
    if (strict && (!RX_STRICT.test(hay) || /painting|sculpture|portrait|statue|natural[_ ]history|wellcome|bundesarchiv|saw\b|instrument/i.test(hay))) continue;
    let kind;
    if (RX_3D.test(name + ' | ' + cats + ' | ' + lic)) kind = 3;
    else if (RX_ILL.test(name + ' | ' + cats) || /illustration|drawing|diagram|dessin|dibujo|ilustraci|zeichnung|schema/i.test(desc) || mime === 'image/svg+xml') kind = 2;
    else if (RX_MED.test(hay)) kind = 1;
    else if (RX_PHOTO.test(hay)) kind = 0;
    else kind = mime === 'image/jpeg' ? 0 : mime === 'image/gif' ? 2 : 4;
    if (strict && kind > 1) continue;
    const big = ii.width > 1280 && ii.thumburl ? ii.thumburl.replace(/\/\d+px-/, '/1280px-') : (mime === 'image/svg+xml' || mime === 'image/tiff') && ii.thumburl ? ii.thumburl.replace(/\/\d+px-/, '/960px-') : ii.url;
    out.push({
      n: name, k: kind, lead: isLead,
      th: ii.thumburl || ii.url, big, w: ii.width, h: ii.height,
      d: desc.slice(0, 320),
      a: strip(md.Artist && md.Artist.value).slice(0, 120) || 'Autor no indicado',
      l: lic || 'ver licencia',
      u: ii.descriptionurl || ii.url,
    });
  }
  return imgSort(out);
}
/* orden: fotos reales → imagen principal del artículo → imagen médica → ilustración → modelo 3D; sin duplicados */
function imgSort(list) {
  const rank = (x) => (x.k === 0 ? 0 : x.lead ? 1 : x.k + 1);
  list.sort((x, y) => rank(x) - rank(y) || (x.c || 0) - (y.c || 0) || x.n.localeCompare(y.n));
  const seen = new Set();
  return list.filter((x) => {
    const key = x.n.toLowerCase().replace(/\.web(?=\.)/, '').replace(/\.(jpe?g|png|gif|svg|webp|tiff?)$/, '');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const IMG_MEM = {};
async function wikiImages(sid) {
  const title = WIKI[sid];
  if (!title) return null;
  if (IMG_MEM[sid]) return IMG_MEM[sid];
  const ck = 'img.' + sid;
  const cached = store.get(ck, null);
  if (cached && Date.now() - cached.t < IMG_TTL && cached.v === IMG_VER) return (IMG_MEM[sid] = cached.d);
  const q = (o) => WIKI_API + '?' + Object.entries(Object.assign({ action: 'query', format: 'json', origin: '*', redirects: '1', maxage: '86400', smaxage: '86400', titles: title }, o)).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
  const get = (u) => fetch(u).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  try {
    const [a, b] = await Promise.all([
      get(q({ prop: 'pageimages|langlinks', piprop: 'name', lllang: 'es' })),
      get(q({ generator: 'images', gimlimit: '60', prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '330', iiextmetadatafilter: 'LicenseShortName|Artist|ImageDescription|Categories', iiextmetadatalanguage: 'es' })),
    ]);
    const pg = a.query && a.query.pages ? Object.values(a.query.pages)[0] : {};
    const imgs = wikiParse(pg && pg.pageimage ? pg.pageimage.replace(/_/g, ' ') : '', b);
    const base = {
      title: (pg && pg.title) || title,
      es: (pg && pg.langlinks && pg.langlinks[0] && pg.langlinks[0]['*']) || '',
    };
    const save = (list) => {
      const d = Object.assign({}, base, { imgs: list.slice(0, IMG_MAX) });
      store.set(ck, { t: Date.now(), v: IMG_VER, d });
      return (IMG_MEM[sid] = d);
    };
    // pocas fotos reales en el artículo → complementar con la categoría de la estructura en Commons
    // (se muestra ya lo del artículo y las fotos extra se añaden al llegar)
    const cat = WIKI_CAT[sid];
    if (cat && imgs.filter((x) => x.k === 0).length < 3) {
      const d = Object.assign({}, base, { imgs: imgs.slice(0, IMG_MAX) });
      d.more = commonsExtra(cat, get)
        .then((extra) => save(imgSort(imgs.concat(extra))))
        .catch(() => { save(imgs); return null; });
      return (IMG_MEM[sid] = d);
    }
    return save(imgs);
  } catch (e) {
    if (cached) return (IMG_MEM[sid] = cached.d);
    throw e;
  }
}

/* Fotos de la categoría de Commons: 1) lista ligera (nombre + categorías), 2) metadatos solo de los candidatos */
async function commonsExtra(cat, get) {
  const url = (o) => COMMONS_API + '?' + Object.entries(Object.assign({ action: 'query', format: 'json', origin: '*', maxage: '86400', smaxage: '86400' }, o)).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
  const r1 = await get(url({ generator: 'categorymembers', gcmtitle: 'Category:' + cat, gcmtype: 'file', gcmlimit: '50', prop: 'categories|imageinfo', iiprop: 'size|mime', cllimit: 'max' }));
  const pages = r1.query && r1.query.pages ? Object.values(r1.query.pages) : [];
  const cand = [];
  for (const p of pages) {
    const ii = p.imageinfo && p.imageinfo[0];
    if (!ii || !/^image\/(jpeg|png|webp|tiff)/.test(ii.mime || '') || (ii.width || 0) < 200 || (ii.height || 0) < 160) continue;
    const name = p.title.replace(/^File:/, '');
    const hay = name + ' | ' + (p.categories || []).map((c) => c.title.replace(/^Category:/, '')).join('|');
    if (IMG_SKIP.test(name) || RX_BAD.test(hay) || !RX_STRICT.test(hay) || /painting|sculpture|portrait|statue|natural[_ ]history|wellcome|bundesarchiv/i.test(hay)) continue;
    cand.push(p.title);
    if (cand.length >= 10) break;
  }
  if (!cand.length) return [];
  const r2 = await get(url({ titles: cand.join('|'), prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '330', iiextmetadatafilter: 'LicenseShortName|Artist|ImageDescription|Categories', iiextmetadatalanguage: 'es' }));
  const extra = wikiParse('', r2, null, true).slice(0, 5);
  extra.forEach((x) => (x.c = 1));
  return extra;
}

/* ---------- Galería en la ficha ---------- */
function galleryHTML(g) {
  if (!WIKI[g.sid]) return '';
  return '<div class="fld gal-f"><b>Imágenes reales <span class="gal-src">Wikimedia Commons</span></b>' +
    '<div class="gal" id="gal" data-sid="' + g.sid + '"><div class="gal-msg">Las imágenes se cargan desde internet…</div></div>' +
    '<div class="gal-links" id="galLinks"></div><div class="gal-note">Toca una imagen para ampliarla y ver autor y licencia. Las imágenes se cargan desde Wikimedia (requiere internet) y pueden no corresponder exactamente: contrasta siempre con tu atlas.</div></div>';
}
function mountGallery(g) {
  const el = $('#gal');
  if (!el) return;
  const sh = $('#sheet');
  let mo = null;
  const start = () => {
    if (mo) { mo.disconnect(); mo = null; }
    loadGallery(g, el);
  };
  // carga diferida: solo al desplegar la ficha completa (ahorra datos móviles)
  if (!sh || sh.classList.contains('full')) { start(); return; }
  el.innerHTML = '<div class="gal-msg">Fotos de disección, imágenes médicas e ilustraciones desde Wikimedia Commons (requiere internet).</div>';
  mo = new MutationObserver(() => {
    if (!el.isConnected) { mo.disconnect(); mo = null; return; }
    if (sh.classList.contains('full')) start();
  });
  mo.observe(sh, { attributes: true, attributeFilter: ['class'] });
}
async function loadGallery(g, el) {
  const links = $('#galLinks');
  const title = WIKI[g.sid];
  const commons = 'https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search=' + encodeURIComponent(title.replace(/ \(.*\)$/, '') + ' dissection');
  const linkHTML = (d) => (WIKI_CAT[g.sid] ? '<a href="https://commons.wikimedia.org/wiki/Category:' + encodeURIComponent(WIKI_CAT[g.sid].replace(/ /g, '_')) + '" target="_blank" rel="noopener">Más fotos en Commons ↗</a>' : '') +
    '<a href="' + commons + '" target="_blank" rel="noopener">Buscar disecciones ↗</a>' +
    (d && d.es ? '<a href="https://es.wikipedia.org/wiki/' + encodeURIComponent(d.es.replace(/ /g, '_')) + '" target="_blank" rel="noopener">Wikipedia (es) ↗</a>' : '') +
    '<a href="https://en.wikipedia.org/wiki/' + encodeURIComponent(((d && d.title) || title).replace(/ /g, '_')) + '" target="_blank" rel="noopener">Wikipedia (en) ↗</a>';
  if (navigator.onLine === false && !IMG_MEM[g.sid] && !store.get('img.' + g.sid, null)) {
    el.innerHTML = '<div class="gal-msg">Sin conexión: las imágenes reales se cargan desde Wikimedia Commons cuando hay internet. El resto del atlas funciona sin conexión.</div>';
    return;
  }
  el.innerHTML = '<div class="gal-msg"><span class="spin sm"></span> Cargando imágenes de Wikimedia…</div>';
  setTimeout(() => { const m = el.querySelector('.gal-msg'); if (m && el.isConnected && m.textContent.includes('Cargando') && !m.querySelector('small')) m.insertAdjacentHTML('beforeend', '<br><small>La primera consulta de una estructura puede tardar unos segundos.</small>'); }, 3500);
  const render = (d, pending) => {
    if (!d.imgs.length && !pending) { el.innerHTML = '<div class="gal-msg">No hay imágenes adecuadas en el artículo. Usa los enlaces de abajo para buscar en Commons.</div>'; return; }
    el.innerHTML = d.imgs.map((im, i) => '<button class="gal-i" data-i="' + i + '" aria-label="Ampliar imagen ' + (i + 1) + '"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="' + esc(im.th) + '" alt="' + esc(im.d || im.n) + '"><span class="gal-k k' + im.k + '">' + IMG_KIND[im.k] + '</span></button>').join('') +
      (pending ? '<div class="gal-more"><span class="spin sm"></span>Buscando más fotos…</div>' : '');
    $$('.gal-i', el).forEach((b) => {
      const img = b.querySelector('img');
      img.onerror = () => {
        b.remove();
        if (el.isConnected && !el.querySelector('.gal-i, .gal-more')) el.innerHTML = '<div class="gal-msg">No se pudieron mostrar las imágenes (¿sin conexión?). Vuelve a abrir la ficha cuando tengas internet.</div>';
      };
      b.onclick = () => openLightbox(d, +b.dataset.i, gFull(g));
    });
  };
  try {
    const d = await wikiImages(g.sid);
    if (!el.isConnected) return;
    if (links) links.innerHTML = linkHTML(d);
    if (!d) { el.innerHTML = '<div class="gal-msg">Sin imágenes para esta estructura.</div>'; return; }
    render(d, !!d.more);
    if (d.more) {
      const d2 = await d.more;
      if (el.isConnected) render(d2 || Object.assign({}, d, { more: null }), false);
    }
  } catch (e) {
    if (!el.isConnected) return;
    if (links) links.innerHTML = linkHTML(null);
    el.innerHTML = '<div class="gal-msg">No se pudieron cargar las imágenes (' + esc(e.message || 'sin conexión') + '). <button class="lnk" id="galRetry">Reintentar</button></div>';
    const r = $('#galRetry'); if (r) r.onclick = () => loadGallery(g, el);
  }
}

/* ---------- Visor a pantalla completa (zoom con pellizco o doble toque) ---------- */
const LB = { d: null, i: 0, s: 1, x: 0, y: 0, open: false };
function openLightbox(d, i, name) {
  LB.d = d; LB.i = i; LB.name = name;
  let lb = $('#lb');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'lb';
    lb.innerHTML = '<div class="lb-top"><span id="lbCount"></span><span id="lbName"></span><button id="lbX" aria-label="Cerrar">✕</button></div>' +
      '<div class="lb-stage" id="lbStage"><img id="lbImg" alt="" referrerpolicy="no-referrer"><div class="lb-load" id="lbLoad"><span class="spin"></span></div></div>' +
      '<button class="lb-nav prev" id="lbPrev" aria-label="Anterior">‹</button><button class="lb-nav next" id="lbNext" aria-label="Siguiente">›</button>' +
      '<div class="lb-cap" id="lbCap"></div>';
    document.body.appendChild(lb);
    $('#lbX').onclick = () => closeLightbox(false);
    $('#lbPrev').onclick = () => lbGo(-1);
    $('#lbNext').onclick = () => lbGo(1);
    setupLbGestures($('#lbStage'));
    window.addEventListener('popstate', () => { if (LB.open) closeLightbox(true); });
    document.addEventListener('keydown', (e) => {
      if (!LB.open) return;
      if (e.key === 'Escape') closeLightbox(false);
      else if (e.key === 'ArrowLeft') lbGo(-1);
      else if (e.key === 'ArrowRight') lbGo(1);
    });
  }
  lb.classList.add('on');
  if (!LB.open) { LB.open = true; try { history.pushState({ lb: 1 }, ''); } catch (e) { /* file:// */ } }
  lbShow();
}
function closeLightbox(fromPop) {
  const lb = $('#lb');
  if (!lb || !LB.open) return;
  LB.open = false;
  lb.classList.remove('on');
  $('#lbImg').removeAttribute('src');
  // dentro de una herramienta, ese «atrás» no debe cerrar también la herramienta
  if (!fromPop) { try { if (history.state && history.state.lb) { if (typeof TOOL_CUR !== "undefined" && TOOL_CUR) TOOL_IGNORE_POP = true; history.back(); } } catch (e) { /* */ } }
}
function lbGo(k) {
  const n = LB.d.imgs.length;
  LB.i = (LB.i + k + n) % n;
  lbShow();
}
function lbApply() { $('#lbImg').style.transform = 'translate(' + LB.x + 'px,' + LB.y + 'px) scale(' + LB.s + ')'; }
function lbShow() {
  const im = LB.d.imgs[LB.i], img = $('#lbImg');
  LB.s = 1; LB.x = 0; LB.y = 0; lbApply();
  $('#lbLoad').style.display = 'flex';
  img.onload = () => ($('#lbLoad').style.display = 'none');
  img.onerror = () => { if (img.src !== im.th) img.src = im.th; else $('#lbLoad').style.display = 'none'; };
  img.src = im.big;
  img.alt = im.d || im.n;
  $('#lbCount').textContent = (LB.i + 1) + ' / ' + LB.d.imgs.length;
  $('#lbName').textContent = LB.name;
  const multi = LB.d.imgs.length > 1;
  $('#lbPrev').style.display = $('#lbNext').style.display = multi ? '' : 'none';
  $('#lbCap').innerHTML = '<span class="gal-k k' + im.k + '">' + IMG_KIND[im.k] + '</span>' +
    (im.d ? '<p>' + esc(im.d) + '</p>' : '') +
    '<small>' + esc(im.a) + ' · ' + esc(im.l) + ' · <a href="' + esc(im.u) + '" target="_blank" rel="noopener">Ver en Wikimedia Commons ↗</a></small>' +
    '<small class="lb-hint">Pellizca o toca dos veces para ampliar · desliza para cambiar</small>';
}
function setupLbGestures(st) {
  const pts = new Map();
  let start = null, lastTap = 0;
  st.addEventListener('pointerdown', (e) => {
    st.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const p = [...pts.values()];
    start = { s: LB.s, x: LB.x, y: LB.y, p0: p.map((q) => ({ ...q })), t: performance.now() };
  });
  st.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId) || !start) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const p = [...pts.values()];
    if (p.length >= 2 && start.p0.length >= 2) {
      const d0 = Math.hypot(start.p0[0].x - start.p0[1].x, start.p0[0].y - start.p0[1].y) || 1;
      const d1 = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      LB.s = clamp(start.s * (d1 / d0), 1, 6);
    } else if (p.length === 1 && start.p0.length === 1) {
      const dx = p[0].x - start.p0[0].x, dy = p[0].y - start.p0[0].y;
      if (LB.s > 1.01) { LB.x = start.x + dx; LB.y = start.y + dy; } else { LB.x = dx * 0.6; LB.y = 0; }
    }
    lbApply();
  });
  const end = (e) => {
    if (!pts.has(e.pointerId)) return;
    const p0 = start && start.p0[0], pe = pts.get(e.pointerId);
    pts.delete(e.pointerId);
    if (pts.size > 0) { const p = [...pts.values()]; start = { s: LB.s, x: LB.x, y: LB.y, p0: p.map((q) => ({ ...q })), t: performance.now() }; return; }
    if (!start) return;
    const dx = p0 ? pe.x - p0.x : 0, dy = p0 ? pe.y - p0.y : 0, dt = performance.now() - start.t;
    if (LB.s <= 1.01 && start.p0.length === 1) {
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) && LB.d.imgs.length > 1) { lbGo(dx < 0 ? 1 : -1); start = null; return; }
      LB.x = 0; LB.y = 0;
    }
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && dt < 300) {
      const now = performance.now();
      if (now - lastTap < 320) {
        // doble toque: ampliar ×2,5 en el punto tocado o volver a 1
        if (LB.s > 1.01) { LB.s = 1; LB.x = 0; LB.y = 0; }
        else {
          const r = st.getBoundingClientRect(), cx = pe.x - r.left - r.width / 2, cy = pe.y - r.top - r.height / 2;
          LB.s = 2.5; LB.x = -cx * 1.5; LB.y = -cy * 1.5;
        }
        lastTap = 0;
      } else lastTap = now;
    }
    if (LB.s <= 1.01) { LB.s = 1; LB.x = 0; LB.y = 0; }
    lbApply();
    start = null;
  };
  st.addEventListener('wheel', (e) => {
    e.preventDefault();
    const s0 = LB.s;
    LB.s = clamp(LB.s * Math.exp(-e.deltaY * 0.0015), 1, 6);
    if (LB.s <= 1.01) { LB.s = 1; LB.x = 0; LB.y = 0; } else { LB.x *= LB.s / s0; LB.y *= LB.s / s0; }
    lbApply();
  }, { passive: false });
  st.addEventListener('pointerup', end);
  st.addEventListener('pointercancel', end);
}
