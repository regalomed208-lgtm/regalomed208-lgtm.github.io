/* =====================================================================
   GUÍAS: TOMA DE MUESTRAS Y PREVENCIÓN DE IAAS
   · tubos de extracción (orden de llenado, aditivos, inversiones)
   · higiene de manos clínica y quirúrgica
   · colocación y retiro de EPP
   · precauciones estándar y aislamientos (contacto, gotitas, aérea)
   · IAAS: cadena de transmisión, paquetes de medidas, accidente cortopunzante
   · REAS (D.S. N° 6/2009)
   Ilustraciones propias en SVG (funcionan sin conexión) y fotos reales por
   enlace desde Wikimedia Commons (licencias libres, con autor y licencia).
   ===================================================================== */
const RF_MU = 'Toma de muestras', RF_IA = 'Prevención de IAAS';
const CAR_IAAS = ['enfermeria', 'medicina', 'obste', 'odonto', 'kine', 'fono', 'orl', 'tm_oft', 'nutri'];

Object.assign(ICO, {
  dispensador: '<path d="M9 9h6v12H9z"/><path d="M12 9V5h4M10 5h2M12 13v4"/>',
  delantal: '<path d="M9 3h6l1 3 4 3-2 3-2-1.5V21H8V10.5L6 12 4 9l4-3z"/><path d="M8 15h8"/>',
  mascarilla: '<path d="M5 9c4-1.4 10-1.4 14 0v4c0 3-3.2 5-7 5s-7-2-7-5z"/><path d="M5 10.5H2.5M19 10.5h2.5M8 12h8M8 14.5h8"/>',
  n95: '<path d="M5 13c0-4.5 3.1-8 7-8s7 3.5 7 8c0 2.8-3.1 5-7 5s-7-2.2-7-5z"/><path d="M5.5 10.5 2 9M18.5 10.5 22 9M9 9.5c2-1 4-1 6 0"/>',
  antiparras: '<path d="M2.5 10h19v3.5a3 3 0 0 1-3 3h-3.2l-1.6-2h-3.4l-1.6 2H5.5a3 3 0 0 1-3-3z"/><path d="M2.5 11.5H1M21.5 11.5H23"/>',
  guante: '<path d="M7.5 21v-6.5L5.2 11.6a1.4 1.4 0 0 1 2.2-1.8L9 11.5V5a1.4 1.4 0 0 1 2.8 0v5.5V4a1.4 1.4 0 0 1 2.8 0v6.5V5.5a1.4 1.4 0 0 1 2.8 0V15c0 3.5-2 6-5.5 6z"/><path d="M7.5 18.5h9.5"/>',
  puerta: '<path d="M6 21V3h10v18M3 21h18M13 12h.01"/>',
  cadena: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  basurero: '<path d="M4 6h16M9 6V4h6v2M6 6l1 15h10l1-15M10 10v7M14 10v7"/>',
  tubo: '<path d="M9 3h6M10 3v15a2 2 0 0 0 4 0V3M10 12h4"/>',
  reloj: '<circle cx="12" cy="12" r="5"/><path d="M12 10v2l1.2 1.2M9.5 7.5 10 3h4l.5 4.5M9.5 16.5 10 21h4l.5-4.5M4 4l16 16"/>',
});

/* ---------- fotos reales por enlace ---------- */
const FP = (f, w) => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f) + '?width=' + w;
const fotoC = (f, a, l, d, k) => ({ n: f, k: k == null ? 0 : k, th: FP(f, 480), big: FP(f, 1400), d, a, l, u: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f.replace(/ /g, '_')) });
const AKL = 'Auckland War Memorial Museum Tāmaki Paenga Hira';
const FOTOS_G = {
  tubos: [
    fotoC('Vacutainer tubes.jpg', 'Håkan Dahlström', 'CC BY 2.0', 'Tubos de extracción al vacío: el color de la tapa indica el aditivo.'),
    fotoC('Serum-separation tube.jpg', 'Spiritia', 'CC BY-SA 4.0', 'Tubo con gel separador ya centrifugado: suero arriba, gel al medio y glóbulos rojos abajo.'),
    fotoC('Vacutainer with blood collection tube.jpg', 'Whispyhistory', 'CC BY 3.0 US', 'Holder (camisa) con aguja de doble punta y tubo al vacío.'),
  ],
  manos: [
    fotoC('04 Hegasy Hand Disinfection Wiki ES CCBYSA.png', 'Raimundo Pastor, a partir de Guido4 (Hegasy)', 'CC BY-SA 4.0', 'Pasos de la fricción de manos con solución alcohólica (norma EN 1500).', 2),
    fotoC('Хирургическая мойка из искусственного акрилового камня Corian.jpg', 'Agatto', 'CC BY-SA 4.0', 'Lavamanos quirúrgico de dos puestos.'),
  ],
  epp: [
    fotoC('Gown, isolation, 939973 001.jpg', AKL, 'CC BY 4.0', 'Delantal (bata) de aislamiento desechable, de manga larga.'),
    fotoC('Mask, surgical, 939976 001.jpg', AKL, 'CC BY 4.0', 'Mascarilla quirúrgica.'),
    fotoC('Mask, protective, 939979 001.jpg', AKL, 'CC BY 4.0', 'Respirador N95 (filtra al menos el 95 % de las partículas de 0,3 µm).'),
  ],
  reas: [
    fotoC('Container for medical sharp and infectious waste.jpg', 'Stefan Bellini', 'CC0', 'Contenedor rígido para cortopunzantes: una vez cerrado no se puede volver a abrir.'),
    fotoC('Sharps container - cropped.jpg', 'Joe Mabel', 'CC BY-SA 3.0', 'Contenedor de cortopunzantes con boca de descarte.'),
  ],
};
const fotosHTML = (k) => '<div class="cat">Fotos reales <span class="gal-src">Wikimedia Commons · requieren internet</span></div><div class="gal" data-fotos="' + k + '"></div>' +
  '<div class="gal-note">Toca una foto para ampliarla y ver su autor y licencia.</div>';
function pintarFotos(b, k, titulo) {
  const el = b.querySelector('[data-fotos="' + k + '"]');
  if (!el) return;
  const msg = (t) => { const n = el.nextElementSibling; if (n && n.classList.contains('gal-note')) n.remove(); el.outerHTML = '<div class="gal-msg">' + t + '</div>'; };
  if (navigator.onLine === false) return msg('Sin conexión: las fotos se cargan desde Wikimedia Commons cuando hay internet. Las ilustraciones de esta guía funcionan sin conexión.');
  const d = { imgs: FOTOS_G[k] };
  el.innerHTML = d.imgs.map((im, i) => '<button class="gal-i" data-i="' + i + '" aria-label="Ampliar: ' + esc(im.d) + '"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="' + esc(im.th) + '" alt="' + esc(im.d) + '"><span class="gal-k k' + im.k + '">' + IMG_KIND[im.k] + '</span></button>').join('');
  el.querySelectorAll('.gal-i').forEach((bt) => {
    bt.querySelector('img').onerror = () => { bt.remove(); if (el.isConnected && !el.querySelector('.gal-i')) msg('No se pudieron cargar las fotos (¿sin conexión?).'); };
    bt.onclick = () => openLightbox(d, +bt.dataset.i, titulo);
  });
}

/* ---------- piezas comunes ---------- */
const pasos = (arr) => '<ol class="pasos">' + arr.map((x) => '<li>' + x + '</li>').join('') + '</ol>';
const ilu = (svg, cap) => '<figure class="ilu">' + svg + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>';
const fuente = (t) => '<div class="note fuente"><b>Fuentes:</b> ' + t + '</div>';
function segLocal(b, id, fn) {
  const sg = b.querySelector('#' + id);
  sg.addEventListener('click', (ev) => { const bt = ev.target.closest('button'); if (!bt) return; setSeg(sg, bt.dataset.v); fn(bt.dataset.v); });
  fn(sg.dataset.val);
}

/* =============================== TUBOS =============================== */
const TUBOS = [
  { n: 'Hemocultivos', corto: 'Cultivos', c: 'Frascos aeróbico y anaeróbico', tapa: '#5c6b7c', frasco: 1, inv: 'Mezclar suave', ad: 'Medio de cultivo líquido',
    ex: 'Bacteriemia, sepsis, endocarditis', ojo: ['Siempre primero (antes de antibióticos cuando sea posible), para evitar contaminación con aditivos de otros tubos.', 'Higiene de manos, guantes y desinfección de la piel (agua y jabón de clorhexidina / clorhexidina o alcohol al 70 %) y del tapón de goma con alcohol al 70 %, dejando secar antes de puncionar.', 'Con mariposa, primero el aeróbico (recibe el aire de la guía). Con jeringa, primero el anaeróbico.', 'Respeta el volumen indicado (en adultos habitualmente 8–10 mL por frasco); enviar de inmediato a temperatura ambiente y nunca refrigerar.'] },
  { n: 'Citrato', c: 'Celeste', tapa: '#79c6ee', inv: '3–4', ad: 'Citrato de sodio 3,2 % (relación sangre:citrato 9:1)',
    ex: 'Coagulación: TP/INR, TTPK (TTPA), fibrinógeno, dímero D', marca: 1, ojo: ['Debe llenarse hasta la marca (al menos el 90 %): con menos sangre sobra citrato y los tiempos salen falsamente prolongados.', 'Si es el primer tubo y usas mariposa, extrae antes un tubo de descarte para sacar el aire de la guía.', 'Va antes que la heparina: si la heparina lo contamina, alarga falsamente el TTPK/TTPA.'] },
  { n: 'Suero', c: 'Rojo', tapa: '#d0393b', inv: '5', ad: 'Activador de coágulo (o sin aditivo en tubos de vidrio)',
    ex: 'Bioquímica, serología, inmunología, niveles de fármacos', ojo: ['Déjalo coagular de pie unos 30 minutos antes de centrifugar.', 'Los tubos de plástico con activador se invierten 5 veces; los de vidrio sin aditivo no requieren inversión.'] },
  { n: 'Gel', c: 'Amarillo o dorado', tapa: '#f0c419', inv: '5', ad: 'Activador de coágulo y gel separador',
    ex: 'Bioquímica general: perfil renal, hepático y lipídico, electrolitos, hormonas', ojo: ['Déjalo coagular de pie unos 30 minutos antes de centrifugar.', 'Tras centrifugar, el gel queda como barrera entre el suero y el coágulo.'] },
  { n: 'Heparina', c: 'Verde', tapa: '#2e9e4f', inv: '8–10', ad: 'Heparina de litio (o de sodio)',
    ex: 'Bioquímica urgente en plasma, electrolitos, amonio (transportar en hielo)', ojo: ['No sirve para medir litio si el tubo es de heparina de litio.', 'Se obtiene plasma sin esperar la coagulación: útil en urgencias.'] },
  { n: 'EDTA', c: 'Lila o morado', tapa: '#9b6cc8', inv: '8–10', ad: 'EDTA K2 o K3',
    ex: 'Hemograma, plaquetas, HbA1c, grupo y Rh (según laboratorio), cargas virales', ojo: ['Llénalo completo: el exceso de EDTA altera la forma de los glóbulos rojos y el hematocrito.', 'Si el EDTA contamina un tubo de bioquímica, sube falsamente el potasio y baja el calcio: por eso va casi al final.'] },
  { n: 'Fluoruro', c: 'Gris', tapa: '#a1a9b3', inv: '8–10', ad: 'Fluoruro de sodio y oxalato de potasio (frenan la glicólisis)',
    ex: 'Glucosa, curva de tolerancia, lactato', ojo: ['Impide que las células sigan consumiendo glucosa mientras la muestra espera.', 'Si no hay tubo gris, la glucosa en tubo sin inhibidor debe procesarse cuanto antes.'] },
];
function svgTubos(sel) {
  let s = '<svg viewBox="0 0 364 206" role="img" aria-label="Orden de llenado de los tubos de extracción">';
  TUBOS.forEach((t, i) => {
    const x = 26 + i * 52;
    s += '<g class="tb' + (i === sel ? ' on' : '') + '" data-i="' + i + '" role="button" tabindex="0" aria-label="' + (i + 1) + ': ' + t.n + ', tapa ' + t.c + '">' +
      '<rect class="s-hit" x="' + (x - 25) + '" y="0" width="50" height="204" rx="10"/>' +
      '<circle class="s-num" cx="' + x + '" cy="13" r="9.5"/><text class="s-numt" x="' + x + '" y="17" text-anchor="middle">' + (i + 1) + '</text>';
    if (t.frasco) {
      s += '<rect class="s-vid" x="' + (x - 17) + '" y="66" width="34" height="98" rx="9"/><rect class="s-vid" x="' + (x - 8) + '" y="48" width="16" height="22" rx="3"/>' +
        '<rect x="' + (x - 15) + '" y="112" width="30" height="50" rx="7" fill="#b9543d" opacity=".85"/>' +
        '<rect x="' + (x - 12) + '" y="31" width="24" height="18" rx="3.5" fill="' + t.tapa + '"/><rect x="' + (x - 12) + '" y="31" width="24" height="5" rx="2" fill="#fff" opacity=".28"/>' +
        '<rect class="s-lab" x="' + (x - 15) + '" y="78" width="30" height="26" rx="3"/><path class="s-lin" d="M' + (x - 10) + ' 86h20M' + (x - 10) + ' 92h14M' + (x - 10) + ' 98h17"/>';
    } else {
      const lv = t.marca ? 92 : 84, tubo = (y) => 'M' + (x - 10) + ' ' + y + 'V150A10 10 0 0 0 ' + (x + 10) + ' 150V' + y + 'Z';
      s += '<path class="s-vid" d="' + tubo(46) + '"/><path d="' + tubo(lv) + '" fill="#8f1d22"/>' +
        '<rect class="s-lab" x="' + (x - 10) + '" y="58" width="20" height="44" rx="2"/><path class="s-lin" d="M' + (x - 6) + ' 66h12M' + (x - 6) + ' 72h8M' + (x - 6) + ' 78h10M' + (x - 6) + ' 90h12"/>' +
        '<rect x="' + (x - 13) + '" y="24" width="26" height="25" rx="4" fill="' + t.tapa + '"/><rect x="' + (x - 13) + '" y="24" width="26" height="6" rx="3" fill="#fff" opacity=".3"/>';
      if (t.n === 'Gel') s += '<rect x="' + (x - 10) + '" y="141" width="20" height="8" fill="#e9e4cf" opacity=".95"/>';
      if (t.marca) s += '<path class="s-mk" d="M' + (x + 12) + ' ' + lv + 'l7-4v8z"/>';
    }
    s += '<text class="s-t" x="' + x + '" y="182" text-anchor="middle">' + (t.corto || t.n) + '</text><text class="s-m" x="' + x + '" y="196" text-anchor="middle">' + (t.frasco ? 'mezclar' : '×' + t.inv) + '</text></g>';
  });
  return s + '</svg>';
}
function svgInversion() {
  const tubo = (tx, rot) => '<g transform="translate(' + tx + ' 46) rotate(' + rot + ')"><path class="s-vid" d="M-7 -30V22A7 7 0 0 0 7 22V-30Z"/>' +
    (rot ? '<path d="M-7 -30V-4H7V-30Z" fill="#8f1d22"/>' : '<path d="M-7 0V22A7 7 0 0 0 7 22V0Z" fill="#8f1d22"/>') + '<rect x="-9" y="-40" width="18" height="12" rx="3" fill="#9b6cc8"/></g>';
  return '<svg viewBox="0 0 320 92" role="img" aria-label="Una inversión: girar el tubo 180 grados y volver">' + tubo(40, 0) +
    '<path class="s-flecha" d="M70 30q40-28 80 0"/><path class="s-mk" d="M150 30l-9 1 5-8z"/>' + tubo(180, 180) +
    '<path class="s-flecha" d="M150 64q-40 26-80 0"/><path class="s-mk" d="M70 64l9-1-5 8z"/>' +
    '<text class="s-t" x="214" y="40">1 inversión =</text><text class="s-m" x="214" y="56">girar 180° y volver,</text><text class="s-m" x="214" y="70">suave, sin agitar</text></svg>';
}
addTool({
  id: 'tubos', cat: 'ref', sec: RF_MU, ico: 'tubo', car: ['enfermeria', 'medicina', 'obste', 'odonto'], n: 'Tubos de extracción: orden y llenado', d: 'Colores, aditivos, inversiones y errores frecuentes',
  k: 'tubos vacutainer vacuette orden de extraccion llenado viales flebotomia toma de muestra sangre tapa color celeste rojo amarillo verde lila gris inversiones',
  render(b) {
    b.innerHTML = '<p class="lead">Llena los tubos siempre en este orden, para que el aditivo de un tubo no contamine al siguiente. Toca un tubo para ver para qué sirve.</p>' +
      '<div class="ilu" id="tbSvg"></div><div id="tbDet"></div>' +
      ilu(svgInversion(), 'Invierte cada tubo apenas se llena, el número de veces indicado.') +
      '<div class="cat">Resumen</div>' + tbl(['#', 'Tapa', 'Aditivo', 'Inversiones'], TUBOS.map((t, i) => [String(i + 1), '<span class="swatch" style="background:' + t.tapa + '"></span>' + (t.frasco ? 'Frascos' : t.c), t.ad, t.frasco ? 'Mezclar suave' : t.inv])) +
      boxH('Antes de puncionar', ['Identifica inequívocamente al paciente: en el Hospital Regional de Talca (NIP.HRT.SDGC E2), verifica el brazalete de identificación con nombre, apellidos y RUN/RUT (en recién nacidos, nombre y RUT de la madre) y compáralos con la orden.', 'Verifica las indicaciones previas (ayuno, horario, fármacos) y prepara los tubos de cada examen.', 'Higiene de manos, guantes de procedimiento y protección ocular si hay riesgo de salpicadura.', 'Ligadura por menos de 1 minuto: más tiempo concentra la sangre y altera proteínas, calcio y potasio.', 'Desinfecta con alcohol al 70 % (en hemocultivos, antisepsia según NTS HRT. IAAS E6) y deja secar; no vuelvas a palpar el sitio.']) +
      boxH('Durante y después', ['Deja que cada tubo se llene solo hasta que se detenga el vacío; no traspases sangre de un tubo a otro.', 'Suelta la ligadura antes de retirar la aguja y comprime sin doblar el brazo.', 'Desecha la aguja de inmediato en el contenedor de cortopunzantes, sin recapsular.', 'Rotula los tubos frente al paciente, nunca antes de la extracción.', 'Transporta los tubos de pie y sin demora al laboratorio; el amonio y los gases van en hielo, mientras que los hemocultivos van a temperatura ambiente y nunca se refrigeran.']) +
      boxH('Si extraes con jeringa', ['Traspasa la sangre con un dispositivo de transferencia, en el mismo orden, dejando que el vacío llene cada tubo.', 'No perfores el tapón empujando el émbolo con la mano: hemoliza la muestra y arriesga un pinchazo.']) +
      boxH('Causas frecuentes de muestras rechazadas', ['Hemólisis: aguja muy fina, agitar el tubo, extraer forzando con jeringa o puncionar antes de que el alcohol se haya secado.', 'Tubo de citrato o EDTA con poca sangre.', 'Coágulos en EDTA o citrato por no invertir apenas se llena.', 'Contaminación por suero o aditivo de otro tubo (orden incorrecto) o extracción del brazo con suero endovenoso.', 'Tubo sin rotular o con datos que no coinciden con la orden y el brazalete.']) +
      boxH('Muestras capilares (pediatría)', ['El orden cambia: primero EDTA (hemograma), luego otros tubos con aditivo y al final suero.', 'Desecha la primera gota y no exprimas el dedo o el talón: diluye la muestra con líquido de los tejidos.']) +
      fotosHTML('tubos') +
      fuente('CLSI GP41 (7.ª ed., 2017) y CLSI GP42; indicaciones del fabricante (BD Vacutainer / Vacuette); Hospital Regional de Talca, Norma de Prevención de Infecciones del Torrente Sanguíneo (NTS HRT. IAAS E6) y Norma de Identificación de Pacientes Hospitalizados (NIP.HRT.SDGC E2); lineamientos preanalíticos del Instituto de Salud Pública de Chile (ISP). El manual interno de toma de muestras del Laboratorio Clínico HRT es de uso intrahospitalario: confirma colores y volúmenes en tu unidad.');
    const pinta = (i) => {
      b.querySelector('#tbSvg').innerHTML = svgTubos(i);
      const t = TUBOS[i];
      b.querySelector('#tbDet').innerHTML = '<div class="res tbdet"><div class="lbl">' + (i + 1) + '.º · ' + (t.frasco ? 'Frascos de hemocultivo' : 'Tapa ' + t.c.toLowerCase()) + '</div>' +
        '<div class="big" style="font-size:22px"><span class="swatch lg" style="background:' + t.tapa + '"></span>' + t.n + '</div>' +
        '<div class="kv"><span>Aditivo</span><span>' + t.ad + '</span><span>Inversiones</span><span>' + (t.frasco ? 'Mezclar suave' : t.inv) + '</span><span>Exámenes</span><span>' + t.ex + '</span></div>' +
        '<ul class="rl">' + t.ojo.map((x) => '<li>' + x + '</li>').join('') + '</ul></div>';
      b.querySelectorAll('#tbSvg .tb').forEach((g) => {
        g.onclick = () => pinta(+g.dataset.i);
        g.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pinta(+g.dataset.i); } };
      });
    };
    pinta(1);
    pintarFotos(b, 'tubos', 'Tubos de extracción');
  },
});

/* ========================== HIGIENE DE MANOS ========================== */
function svg5Momentos() {
  const m = (n, x, y) => '<circle class="s-num" cx="' + x + '" cy="' + y + '" r="12"/><text class="s-numt" x="' + x + '" y="' + (y + 4.5) + '" text-anchor="middle" style="font-size:13px">' + n + '</text>';
  return '<svg viewBox="0 0 340 232" role="img" aria-label="Los 5 momentos para la higiene de manos">' +
    '<rect class="s-zona2" x="6" y="6" width="328" height="220" rx="16"/><text class="s-m" x="18" y="24">Entorno de atención</text>' +
    '<rect class="s-zona" x="92" y="52" width="156" height="118" rx="14"/><text class="s-acc" x="170" y="70" text-anchor="middle">Zona del paciente</text>' +
    '<rect class="s-vid" x="112" y="96" width="116" height="44" rx="7"/><rect class="s-lab" x="117" y="102" width="26" height="16" rx="5"/>' +
    '<circle cx="131" cy="110" r="8" fill="#d9a77f"/><rect x="146" y="100" width="76" height="34" rx="7" class="s-manta"/>' +
    '<path class="s-lin2" d="M112 140v14M228 140v14"/>' +
    '<rect class="s-vid" x="22" y="170" width="44" height="28" rx="4"/><path class="s-lin2" d="M28 198v12M60 198v12"/><text class="s-m" x="44" y="222" text-anchor="middle">velador</text>' +
    '<path class="s-flecha" d="M44 118h40"/><path class="s-mk" d="M86 118l-9-5v10z"/>' + m(1, 30, 118) + '<text class="s-m" x="34" y="144" text-anchor="middle">antes de</text><text class="s-m" x="34" y="155" text-anchor="middle">tocarlo</text>' +
    m(2, 170, 92) + '<text class="s-m" x="186" y="96">tarea aséptica</text>' +
    '<path class="s-flecha" d="M256 84h30"/>' + m(3, 300, 84) + '<text class="s-m" x="300" y="64" text-anchor="middle">fluidos</text>' +
    '<path class="s-flecha" d="M256 120h30"/><path class="s-mk" d="M288 120l-9-5v10z"/>' + m(4, 300, 120) + '<text class="s-m" x="300" y="146" text-anchor="middle">después de</text><text class="s-m" x="300" y="157" text-anchor="middle">tocarlo</text>' +
    '<path class="s-flecha" d="M70 184q22 8 34 6"/>' + m(5, 118, 190) + '<text class="s-m" x="134" y="194">después del entorno</text></svg>';
}
function svgTiempos() {
  const W = 200, x0 = 128, sc = (s) => (s / 300) * W;
  const fila = (y, t, a, z, lbl) => '<text class="s-t" x="' + (x0 - 8) + '" y="' + (y + 12) + '" text-anchor="end">' + t + '</text>' +
    '<rect class="s-bar0" x="' + x0 + '" y="' + y + '" width="' + W + '" height="16" rx="8"/>' +
    '<rect class="s-bar" x="' + x0 + '" y="' + y + '" width="' + Math.max(sc(z), 10) + '" height="16" rx="8" opacity=".35"/>' +
    '<rect class="s-bar" x="' + x0 + '" y="' + y + '" width="' + Math.max(sc(a), 8) + '" height="16" rx="8"/>' +
    '<text class="s-m" x="' + (x0 + Math.max(sc(z), 10) + 6) + '" y="' + (y + 12) + '">' + lbl + '</text>';
  return '<svg viewBox="0 0 340 108" role="img" aria-label="Duración de cada técnica">' + fila(8, 'Fricción alcohólica', 20, 30, '20–30 s (hasta secar)') + fila(40, 'Agua y jabón', 15, 60, '15–30 s HRT · 40–60 s OMS') +
    fila(72, 'Quirúrgico', 180, 300, '') + '<text class="s-m" x="' + (x0 + 4) + '" y="104">HRT: 5 min 1.º lavado / ≥3 min sucesivos</text></svg>';
}
const MANOS = {
  clin: { t: 'Lavado clínico con agua y jabón', dur: '15–30 segundos según Norma Técnica Aséptica HRT (40–60 s en la técnica completa de 11 pasos OMS)', p: ['Moja ambas manos y muñecas (y mitad de los antebrazos según NTA HRT).', 'Aplica jabón líquido del dispensador (unos 3 mL) y frota hasta hacer espuma.', 'Frota palma contra palma.', 'Palma derecha sobre el dorso izquierdo con los dedos entrelazados, y viceversa.', 'Palma contra palma con los dedos entrelazados.', 'Dorso de los dedos contra la palma opuesta, con los dedos trabados.', 'Frota cada pulgar con un movimiento de rotación, envuelto en la palma contraria.', 'Frota la punta de los dedos y las uñas contra la palma contraria, con movimientos de rotación.', 'Frota muñecas y antebrazos distales, insistiendo en uñas y espacios interdigitales.', 'Enjuaga con abundante agua manteniendo las manos más altas que los codos hasta retirar todo el jabón.', 'Seca con toalla de papel desechable, de distal a proximal, palpando sin friccionar.', 'Cierra la llave con la misma toalla y deséchala.'] },
  alc: { t: 'Fricción con solución alcohólica (alcohol gel al 70 %)', dur: '20–30 segundos, frotando hasta que las manos queden completamente secas', p: ['Aplica en manos limpias y secas (sin materia orgánica visible) una dosis suficiente (≈3 mL o 1–2 descargas).', 'Frota palma contra palma.', 'Palma derecha sobre el dorso izquierdo con los dedos entrelazados, y viceversa.', 'Palma contra palma con los dedos entrelazados.', 'Dorso de los dedos contra la palma opuesta, con los dedos trabados.', 'Frota cada pulgar con un movimiento de rotación.', 'Frota la punta de los dedos y las uñas contra la palma contraria.', 'Sigue frotando hasta que se seque por completo al aire: esperar el secado es indispensable para el efecto antiséptico (no secar con toalla).'] },
  qx: { t: 'Lavado quirúrgico con jabón antiséptico', dur: 'HRT (NTA): 5 minutos el primer lavado quirúrgico del día; mínimo 3 minutos los lavados sucesivos', p: ['Antes: gorro y mascarilla puestos, sin joyas ni reloj, uñas cortas y sin esmalte ni uñas artificiales.', 'Al llegar al área limpia de pabellón o sala de partos, haz un prelavado con jabón y limpia bajo las uñas con limpiador bajo el chorro de agua.', 'Moja manos y antebrazos, manteniendo siempre las manos más altas que los codos.', 'Aplica el antiséptico normado en HRT (jabón de clorhexidina al 2 % o povidona jabonosa al 10 %) y frota por zonas: uñas, cada cara de los dedos, espacios interdigitales, palmas, dorsos, muñecas y antebrazos hasta el codo.', 'Avanza siempre de la mano hacia el codo, sin volver a una zona ya lavada.', 'Enjuaga desde la punta de los dedos hacia el codo, dejando escurrir el agua por el codo.', 'Cierra el agua con el codo, el pedal o el sensor; mantén las manos en alto y alejadas del cuerpo.', 'Sécate con compresa estéril: una cara para cada brazo, desde los dedos al codo, sin volver.', 'Ponte la bata y luego los guantes estériles.'] },
  qa: { t: 'Antisepsia quirúrgica con solución alcohólica', dur: 'El tiempo que indique el fabricante (habitualmente ~3 minutos), manteniendo la piel húmeda todo ese tiempo (en HRT, la NTA norma lavado quirúrgico con clorhexidina 2 % o povidona jabonosa 10 %)', p: ['Requisitos iguales: sin joyas, uñas cortas, sin esmalte y prelavado con jabón al llegar; las manos deben estar limpias y totalmente secas.', 'Aplica unos 5 mL en la palma de una mano y sumerge las uñas de la otra mano.', 'Extiende el producto por esa mano y el antebrazo hasta el codo, con movimientos circulares.', 'Repite con la otra mano y el otro antebrazo.', 'Con una nueva dosis, frota ambas manos siguiendo los pasos de la fricción clínica, hasta las muñecas.', 'Deja secar al aire por completo antes de ponerte la bata y los guantes estériles.', 'Ejemplo de formulación OMS/referencia: clorhexidina al 1 % en alcohol etílico al 61 %; verifica su autorización local antes de usarla.'] },
};
addTool({
  id: 'manos', cat: 'ref', sec: RF_IA, ico: 'dispensador', car: CAR_IAAS, n: 'Higiene de manos clínica y quirúrgica', d: 'Los 5 momentos, técnicas, tiempos y requisitos',
  k: 'lavado de manos higiene de manos clinico quirurgico alcohol gel friccion 5 momentos oms tecnica tiempo segundos antiseptico clorhexidina iaas',
  render(b) {
    b.innerHTML = '<p class="lead">La higiene de manos es la medida más importante para prevenir las infecciones asociadas a la atención de salud. Es el primer componente de las precauciones estándar.</p>' +
      ilu(svg5Momentos(), 'Los 5 momentos (OMS): la higiene se hace al cruzar el límite de la zona del paciente.') +
      pasos(['<b>Antes de tocar al paciente.</b> Lo protege de los microorganismos que traes en las manos.', '<b>Antes de una tarea limpia o aséptica</b> (curación, instalar o manipular un catéter, preparar medicamentos), aunque luego uses guantes.',
        '<b>Después de una exposición a fluidos corporales</b> y después de quitarte los guantes.', '<b>Después de tocar al paciente</b>, al dejar su lado.', '<b>Después de tocar el entorno del paciente</b> (cama, velador, monitor, bomba), aunque no lo hayas tocado a él.']) +
      '<div class="cat">Técnica</div>' + fSeg('mt', '', [['alc', 'Alcohol gel'], ['clin', 'Agua y jabón'], ['qx', 'Quirúrgico'], ['qa', 'Quirúrgico con alcohol']], 'alc') + '<div id="mtOut"></div>' +
      ilu(svgTiempos(), 'Duración aproximada de cada técnica.') +
      boxH('¿Alcohol gel o agua y jabón?', ['El alcohol gel al 70 % es rápido y eficaz, pero solo sirve con manos limpias y sin materia orgánica visible (debe frotarse hasta secar por completo).', 'Usa agua y jabón si las manos están visiblemente sucias o con fluidos/materia orgánica, después de ir al baño, y al atender pacientes con diarrea por Clostridioides (Clostridium) difficile o norovirus: el alcohol no elimina las esporas.', 'Usa jabón antiséptico (p. ej., clorhexidina 2 % o povidona jabonosa 10 % según NAD. HRT. IAAS E4 / NTA) antes de procedimientos invasivos, en unidades críticas, pabellón y sala de partos.', 'Haz higiene de manos antes y después de cada contacto con el paciente o su entorno, y al comenzar y terminar la jornada.']) +
      boxH('Requisitos para una higiene eficaz', ['Antebrazos descubiertos (sin manga larga).', 'Sin reloj, anillos, pulseras ni otras joyas durante toda la atención.', 'Uñas cortas, sin esmalte, uñas postizas ni adhesivos.', 'Piel sin heridas ni dermatitis: usa crema de manos, con moderación.', 'Los guantes no reemplazan la higiene de manos: hazla antes de ponértelos y apenas te los quites.']) +
      fotosHTML('manos') +
      fuente('MINSAL, Circular C13 N° 9 (13 de marzo de 2013), Precauciones estándares para el control de infecciones en la atención de salud; Hospital Regional de Talca (HRT), Norma Técnica Aséptica (NTA. HRT. IAAS E5), Norma de Precauciones Estándar (NIVA HRT. IAAS E5) y Norma de Uso de Antisépticos y Desinfectantes (NAD. HRT. IAAS E4); OMS, Directrices sobre higiene de las manos en la atención de la salud (2009). Confirma en el portal interno HRT cualquier actualización vigente.');
    segLocal(b, 'mt', (v) => {
      const M = MANOS[v];
      b.querySelector('#mtOut').innerHTML = '<div class="res"><div class="lbl">' + M.t + '</div><div class="sub"><b>Duración:</b> ' + M.dur + '</div></div>' + pasos(M.p);
    });
    pintarFotos(b, 'manos', 'Higiene de manos');
  },
});

/* =============================== EPP =============================== */
const pasoEPP = (ic, t, n) => '<div class="st">' + ico(ic) + '<span>' + t + '</span><b>' + n + '</b></div>';
const flecha = '<span class="ar" aria-hidden="true">›</span>';
addTool({
  id: 'epp', cat: 'ref', sec: RF_IA, ico: 'mascarilla', car: CAR_IAAS, n: 'EPP: colocación y retiro', d: 'Orden correcto para no contaminarte al sacarlo',
  k: 'epp elementos de proteccion personal colocacion retiro secuencia delantal bata mascarilla n95 ffp2 kn95 antiparras escudo facial guantes prueba de sellado',
  render(b) {
    b.innerHTML = '<p class="lead">El equipo de protección personal (EPP) se elige según el riesgo de la atención y el tipo de precaución. El orden importa sobre todo al retirarlo: la cara externa de cada elemento se considera contaminada.</p>' +
      '<div class="cat">Colocación</div><div class="secu">' + pasoEPP('reloj', 'Sin joyas ni celular', 1) + flecha + pasoEPP('dispensador', 'Higiene de manos', 2) + flecha + pasoEPP('delantal', 'Delantal', 3) + flecha +
      pasoEPP('mascarilla', 'Mascarilla o N95', 4) + flecha + pasoEPP('antiparras', 'Protección ocular', 5) + flecha + pasoEPP('guante', 'Guantes', 6) + '</div>' +
      pasos(['Retira joyas, reloj y otros objetos personales, incluido el celular.', 'Haz higiene de manos.', 'Delantal o pechera impermeable: cubre tronco y brazos (en procedimientos con riesgo de derrames, salpicaduras o aerosoles, aislamiento de contacto o manejo de ropa sucia); anúdalo atrás.',
        'Mascarilla quirúrgica cubriendo nariz y boca completamente (si usas gorro quirúrgico en procedimiento aséptico, la mascarilla va después del gorro y exige higiene de manos tras colocarla según NTA HRT). En procedimientos generadores de aerosoles o aislamiento aéreo, respirador N95 o equivalente con prueba de sellado.', 'Antiparras o escudo facial (los lentes ópticos no protegen).', 'Guantes de procedimiento (o estériles según técnica), cubriendo el puño del delantal.']) +
      '<div class="cat">Retiro</div><div class="secu">' + pasoEPP('delantal', 'Delantal y guantes', 1) + flecha + pasoEPP('dispensador', 'Higiene de manos', 2) + flecha + pasoEPP('antiparras', 'Protección ocular', 3) + flecha +
      pasoEPP('mascarilla', 'Mascarilla', 4) + flecha + pasoEPP('dispensador', 'Higiene de manos', 5) + '</div>' +
      pasos(['Guantes y pechera/delantal antes de salir de la habitación o inmediatamente al terminar la atención: retira los guantes sin tocar la piel ni otras superficies, desata la pechera, enróllala con la cara externa contaminada hacia adentro y deséchalos de inmediato.', 'Higiene de manos.', 'Protección ocular tomándola por las tiras o el cintillo posterior, sin tocar el frente. Déjala en el recipiente de reprocesamiento o deséchala.',
        'Mascarilla tomándola por los elásticos o las amarras posteriores, sin tocar la zona frontal. En aislamiento aéreo, el respirador N95 se retira fuera de la habitación.', 'Higiene de manos.']) +
      boxH('Guantes', ['Úsalos si vas a tocar sangre, fluidos, secreciones, mucosas, piel no intacta o superficies contaminadas.', 'Cámbialos entre pacientes y entre tareas sucias y limpias en el mismo paciente; también si se rompen. Retíralos apenas termines sin tocar objetos ajenos al procedimiento.', 'No se usan dos pares para la atención directa, ni guantes estériles para precauciones estándar.', 'Retiro: toma el primer guante por el exterior sin tocar la piel y sácalo dado vuelta; sostenlo con la mano enguantada; mete dos dedos por la parte limpia bajo el puño del segundo y sácalo envolviendo al primero.']) +
      boxH('Mascarillas y respiradores', ['Mascarilla quirúrgica: un solo uso; protege de gotitas y vía aérea proximal; cámbiala apenas termine su uso o cada vez que se humedezca. Está prohibido dejarla colgada al cuello o en el bolsillo.', 'N95 (NIOSH), FFP2 (europeo) y KN95 se consideran equivalentes: filtran el 94–95 % de las partículas finas.', 'Prueba de sellado cada vez: cubre el respirador con las manos y exhala; no debe escapar aire por los bordes.', 'La barba impide un buen sello.']) +
      boxH('Procedimientos que generan aerosoles', ['Intubación y extubación, aspiración de secreciones con circuito abierto, ventilación no invasiva, ventilación manual, fibrobroncoscopía, traqueostomía.', 'Procedimientos dentales con instrumental rotatorio de alta velocidad.', 'Requieren respirador N95 o equivalente más protección ocular, para quien lo realiza y para quienes están en la sala.']) +
      fotosHTML('epp') +
      fuente('MINSAL, Circular C13 N° 9 (13 de marzo de 2013), Precauciones estándares para el control de infecciones en la atención de salud; Hospital Regional de Talca (HRT), Norma de Precauciones Estándar (NIVA HRT. IAAS E5), Norma Técnica Aséptica (NTA. HRT. IAAS E5) y Norma de Aislamiento (NAIS. HRT. IAAS E5).');
    pintarFotos(b, 'epp', 'Equipo de protección personal');
  },
});

/* ============================ AISLAMIENTOS ============================ */
const eppChip = (ic, t) => '<span>' + ico(ic) + t + '</span>';
const letrero = (o) => '<div class="letrero" style="--c:' + o.c + '"><div class="lh">' + ico(o.ic) + '<div><b>' + o.t + '</b><small>' + o.s + '</small></div></div><div class="lb">' +
  '<div class="epp">' + o.epp.map((e) => eppChip(e[0], e[1])).join('') + '</div>' +
  o.sec.map(([h, items]) => '<h5>' + h + '</h5><ul>' + items.map((x) => '<li>' + x + '</li>').join('') + '</ul>').join('') + '</div></div>';
addTool({
  id: 'aislamiento', cat: 'ref', sec: RF_IA, ico: 'puerta', car: CAR_IAAS, n: 'Aislamientos y precauciones', d: 'Estándar, contacto, gotitas y vía aérea (MINSAL)',
  k: 'aislamiento precauciones estandar adicionales contacto gotitas via aerea aereo minsal circular 9 tuberculosis sarampion varicela influenza meningococo multirresistente kpc clostridium',
  render(b) {
    b.innerHTML = '<p class="lead">Las <b>precauciones estándar</b> se aplican con todos los pacientes, siempre. Las <b>precauciones adicionales</b> se suman según cómo se transmite el agente: contacto, gotitas o vía aérea. Un paciente puede necesitar más de una.</p>' +
      boxH('Precauciones estándar: 6 componentes', ['Higiene de manos.', 'Uso de EPP según el riesgo de exposición a fluidos (guantes, mascarilla, protección ocular, delantal, gorro).', 'Prevención de accidentes con cortopunzantes.', 'Higiene respiratoria y etiqueta de la tos.', 'Eliminación apropiada de los residuos (REAS).', 'Limpieza del ambiente, la ropa y el equipamiento clínico.']) +
      letrero({ c: '#b7791f', ic: 'guante', t: 'Precauciones de contacto (Tarjeta: A. CONTACTO)', s: 'Transmisión directa (piel) o indirecta (manos, superficies y equipos)',
        epp: [['dispensador', 'Higiene de manos'], ['guante', 'Guantes'], ['delantal', 'Pechera / delantal']],
        sec: [['Habitación', ['Considerar epidemiología del agente y características del paciente (consultar con la Unidad de IAAS en HRT); individual o en cohorte con mismo agente.', 'Guantes y delantal/pechera desechable o de uso exclusivo al ingresar o manipular elementos del paciente; retirar antes de salir e higiene de manos rigurosa.', 'Fonendoscopio, termómetro y manguito de uso exclusivo o desinfección previa al uso en otro paciente; ropa retirada plegada, sin sacudir; visitas coordinadas/restringidas.']],
          ['Traslado', ['Limitar al mínimo indispensable. Avisar al servicio de destino; fluidos contenidos (apósitos sellados, drenajes y pañal secos). El personal usa guantes y delantal.']],
          ['Ejemplos', ['Bacterias multirresistentes: S. aureus resistente a meticilina, enterococo resistente a vancomicina, enterobacterias BLEE o productoras de carbapenemasas, Pseudomonas y Acinetobacter multirresistentes.', 'Clostridioides (Clostridium) difficile (enterocolitis): en HRT (NAIS. HRT. IAAS E5), aislamiento durante toda la hospitalización; higiene de manos con agua y jabón y aseo terminal/sanitarios con cloro (0,1 % según NAD. HRT. IAAS).', 'Diarreas por rotavirus, Shigella, Salmonella o sin agente identificado (mientras dure la diarrea); Clostridium perfringens (toda la hospitalización en HRT).', 'Virus respiratorio sincicial y conjuntivitis viral.', 'Sarna, pediculosis e impétigo (hasta 24 horas de tratamiento eficaz).']]] }) +
      letrero({ c: '#1f7a8c', ic: 'mascarilla', t: 'Precauciones por gotitas (Tarjeta: A. GOTITAS)', s: 'Gotas de más de 5 µm que caen a menos de 1 metro',
        epp: [['dispensador', 'Higiene de manos'], ['mascarilla', 'Mascarilla quirúrgica'], ['antiparras', 'Protección ocular si hay salpicaduras']],
        sec: [['Habitación', ['De preferencia sala individual; si no es posible, en cohorte con pacientes con la misma patología e idéntico agente (más de 1 m entre camas; si no se logra, bloquear cama vecina).', 'No requiere presión negativa ni extractor de aire.', 'Mascarilla quirúrgica al ingresar a la unidad / a menos de 1 metro del paciente.']],
          ['Traslado', ['Limitar al mínimo indispensable; el paciente usa mascarilla quirúrgica si su condición lo permite. Avisar al servicio de destino.']],
          ['Ejemplos', ['Influenza y parainfluenza: en HRT (NAIS. HRT. IAAS E5), aislamiento por 7 días.', 'Adenovirus, Mycoplasma pneumoniae.', 'Coqueluche (Bordetella pertussis): hasta 5 días de tratamiento antibiótico eficaz (Circular C13 N° 9).', 'Meningitis o sepsis por meningococo o Haemophilus influenzae: hasta cumplir al menos 24 horas de terapia efectiva (NAIS HRT).', 'Parotiditis y faringoamigdalitis estreptocócica.']]] }) +
      letrero({ c: '#6b4fb3', ic: 'n95', t: 'Precauciones de vía aérea (Tarjeta: A. AÉREO)', s: 'Núcleos de gotitas (<5 µm) suspendidos en el aire a distancia',
        epp: [['dispensador', 'Higiene de manos'], ['n95', 'Respirador N95 o equivalente']],
        sec: [['Habitación', ['Individual, puerta siempre cerrada, con sistema de extracción de aire para mantener presión negativa respecto a las áreas adyacentes.', 'El respirador N95 o equivalente se coloca antes de entrar y se retira después de salir, con prueba de sellado (obligatorio para personal y visitas susceptibles).', 'Para sarampión y varicela, idealmente atiende personal inmune.']],
          ['Traslado', ['Limitar al mínimo indispensable; si es imprescindible, el paciente usa mascarilla quirúrgica. Avisar al servicio de destino.']],
          ['Ejemplos', ['Tuberculosis pulmonar o laríngea (incluida sospecha): en HRT (NAIS. HRT. IAAS E5), 7 días de instalado tratamiento efectivo o mientras mantenga baciloscopías positivas; el Programa Nacional de Tuberculosis (MINSAL) exige al menos 2 semanas de tratamiento efectivo con mejoría clínica y negativización de baciloscopías en tuberculosis resistente.', 'Sarampión.', 'Varicela y herpes zóster diseminado o en inmunosuprimidos (sumar A. CONTACTO): hasta que todas las lesiones estén en etapa de costra. En HRT, contactos hospitalizados en cohorte por 21 días y contactos de alta en control por 21 días.']]] }) +
      boxH('Combinaciones frecuentes', ['COVID-19 y virus respiratorios emergentes: contacto y gotitas; agregar vía aérea (N95 y protección ocular) en procedimientos que generan aerosoles.', 'Varicela y herpes zóster diseminado: vía aérea y contacto.', 'Adenovirus con conjuntivitis o neumonía en niños: gotitas y contacto.']) +
      boxH('Al indicar o suspender un aislamiento (HRT)', ['La indicación de inicio y término la realiza el médico o enfermera tratante, dejándola registrada en la ficha clínica y en el plan de atención de enfermería (en ausencia de indicación previa, puede indicarlo directamente el médico o enfermera del comité/unidad de IAAS).', 'Coloca de forma visible la tarjeta de aislamiento en la puerta de la sala o cabecera de la cama indicando explícitamente la vía: A. CONTACTO, A. GOTITAS o A. AÉREO.', 'Registra la indicación en la ficha clínica y en las órdenes de exámenes o traslado, y reevalúa diariamente su mantención.']) +
      fuente('MINSAL, Circular C13 N° 9 (13 de marzo de 2013), Precauciones estándares para el control de infecciones en la atención de salud y algunas consideraciones sobre aislamiento de pacientes; Norma Técnica para el Control y la Eliminación de la Tuberculosis (MINSAL / PROCET); Hospital Regional de Talca, Norma de Aislamiento (NAIS. HRT. IAAS E5, 2011) y Norma de Precauciones Estándar (NIVA HRT. IAAS E5); CDC/HICPAC (2007). Confirma en el portal interno HRT las actualizaciones locales vigentes.');
  },
});

/* =============================== IAAS =============================== */
function svgCadena() {
  const E = [['Agente', 'infeccioso'], ['Reservorio', ''], ['Puerta', 'de salida'], ['Vía de', 'transmisión'], ['Puerta', 'de entrada'], ['Huésped', 'susceptible']];
  const cx = 170, cy = 118, R = 84;
  let s = '<svg viewBox="0 0 340 240" role="img" aria-label="Cadena de transmisión de las infecciones">';
  s += '<circle class="s-anillo" cx="' + cx + '" cy="' + cy + '" r="' + R + '"/>';
  E.forEach((e, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 3, a2 = a + Math.PI / 3 - 0.36, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    const ax = cx + R * Math.cos(a2), ay = cy + R * Math.sin(a2), tg = a2 + Math.PI / 2;
    s += '<path class="s-mk" d="M' + (ax + 7 * Math.cos(tg)).toFixed(1) + ' ' + (ay + 7 * Math.sin(tg)).toFixed(1) + 'L' + (ax + 5 * Math.cos(tg + 2.3)).toFixed(1) + ' ' + (ay + 5 * Math.sin(tg + 2.3)).toFixed(1) + 'L' + (ax + 5 * Math.cos(tg - 2.3)).toFixed(1) + ' ' + (ay + 5 * Math.sin(tg - 2.3)).toFixed(1) + 'z"/>';
    s += '<circle class="s-nodo" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="31"/>' +
      '<text class="s-t" x="' + x.toFixed(1) + '" y="' + (y + (e[1] ? -1 : 4)).toFixed(1) + '" text-anchor="middle">' + e[0] + '</text>' +
      (e[1] ? '<text class="s-m" x="' + x.toFixed(1) + '" y="' + (y + 12).toFixed(1) + '" text-anchor="middle">' + e[1] + '</text>' : '');
  });
  return s + '<text class="s-acc" x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle">Cortar un</text><text class="s-acc" x="' + cx + '" y="' + (cy + 12) + '" text-anchor="middle">eslabón</text></svg>';
}
addTool({
  id: 'iaas', cat: 'ref', sec: RF_IA, ico: 'cadena', car: CAR_IAAS, n: 'IAAS: qué son y cómo prevenirlas', d: 'Cadena de transmisión, paquetes de medidas y accidente cortopunzante',
  k: 'iaas infecciones asociadas a la atencion de salud intrahospitalarias nosocomiales norma tecnica 225 pci cadena de transmision bundle paquete cateter urinario cvc neumonia ventilacion herida operatoria accidente cortopunzante pinchazo exposicion',
  render(b) {
    b.innerHTML = '<p class="lead">Las <b>infecciones asociadas a la atención de salud (IAAS)</b> son las que adquiere el paciente a raíz de una atención y que no estaban presentes ni incubándose al momento de recibirla. También pueden afectar al personal.</p>' +
      boxH('Marco en Chile y en el Hospital Regional de Talca', ['Cada establecimiento de atención cerrada debe contar con un Programa de Prevención y Control de IAAS (PCI) dependiente de la dirección técnica y liderado por un médico calificado, según la Norma Técnica N° 225 del MINSAL (Decreto Exento N° 60 de 2022), que reemplazó a la Norma Técnica N° 124 (Decreto Exento N° 350 de 2011).', 'La NT N° 225 organiza el programa en 8 ámbitos clave (organización, directrices técnicas, RR. HH., vigilancia y supervisión, apoyo de microbiología, ambiente físico, salud del personal e inmunizaciones/bioseguridad).', 'En el Hospital Regional de Talca, el programa lo coordina la Unidad de Calidad y Seguridad del Paciente / IAAS mediante vigilancia activa (desde 48 h en CUP/VM y post-alta en parto, cesárea e histerectomía) y auditorías de mortalidad por infectología en ITS-CVC y NAVM.']) +
      ilu(svgCadena(), 'Cadena de transmisión: basta con cortar un eslabón para evitar la infección.') +
      tbl(['Eslabón', 'Cómo se corta'], [['Agente', 'Esterilización y desinfección del material; uso racional de antimicrobianos.'], ['Reservorio', 'Limpieza del entorno, manejo de REAS, detección de portadores.'], ['Puerta de salida', 'Cubrir heridas, contener secreciones, etiqueta de la tos.'],
        ['Vía de transmisión', 'Higiene de manos, EPP, aislamientos, técnica aséptica.'], ['Puerta de entrada', 'Retirar catéteres y sondas apenas no se necesiten; técnica aséptica al instalarlos.'], ['Huésped', 'Vacunación (también del personal), nutrición, control de glicemia, movilización.']]) +
      '<div class="cat">IAAS vigiladas y paquetes de medidas (HRT / MINSAL)</div>' +
      boxH('Infección urinaria asociada a catéter urinario (NPIU HRT. IAAS E8)', ['Instalar solo con indicación clara, técnica aséptica rigurosa, campo estéril y aseo genital previo por arrastre de arriba hacia abajo (tórula de un solo uso).', 'Fijar el catéter al muslo, mantener circuito cerrado sin acodaduras y la bolsa recolectora siempre bajo el nivel de la vejiga y sin tocar el suelo.', 'Vaciar asépticamente con recipiente individual sin tocar el extremo distal ni paredes de la copa graduada, cerrando el tubo en su estuche protector.', 'Registrar fecha, hora y profesional; revisar a diario su necesidad y retirar lo antes posible.']) +
      boxH('Infección del torrente sanguíneo asociada a CVC (NTS HRT. IAAS E6)', ['Higiene de manos y máximas barreras estériles al instalar: gorro, mascarilla, bata y guantes estériles, campo amplio.', 'Limpiar la piel con agua y jabón de clorhexidina y aplicar antiséptico a base de clorhexidina (clorhexidina alcohólica >0,5 %, dejando secar; en menores de 2 meses sin recomendación plenamente establecida en la norma HRT).', 'Sitio en adultos: evitar femoral (Cat. IA) y preferir subclavia en CVC no tunelizados (Cat. IB); evitar subclavia en hemodiálisis o ERC avanzada para prevenir estenosis venosa (Cat. IA), prefiriendo yugular interna.', 'Curación con gasa estéril cada 2 días (preferida si hay sangrado o humedad) o apósito transparente semipermeable cada 7 días, o de inmediato si está suelto, húmedo o manchado; desinfectar conexiones antes de cada uso y retirar apenas no sea necesario.']) +
      boxH('Neumonía asociada a ventilación mecánica (NIVA HRT. IAAS)', ['Cabecera elevada a 30–45°, salvo contraindicación médica.', 'Higiene oral con arrastre mecánico y antiséptico según el protocolo de la unidad (clorhexidina en concentración normada).', 'Monitorizar presión del cuff entre 20 y 30 cmH₂O y aspirar secreciones con técnica aséptica en maniobras cortas (≤15 segundos).', 'Evaluar diariamente la sedación y el retiro (weaning) bajo indicación médica; no cambiar el circuito sin indicación.']) +
      boxH('Infección de sitio quirúrgico (NPISQ HRT. IAAS E7 y Profilaxis ATB)', ['No remover vello salvo que interfiera con la cirugía; en ese caso cortar inmediatamente antes de la operación exclusivamente con clíper eléctrico (prohibido el rasurado con cuchilla).', 'Profilaxis antibiótica dentro de los 60 minutos previos a la incisión; en el caso de vancomicina, infusión lenta en 90–120 minutos iniciada con anticipación suficiente para evitar hipotensión en la inducción anestésica.', 'Baño/aseo preoperatorio y antisepsia de la piel (clorhexidina / povidona según NAD. HRT. IAAS E4), normotermia y control de glicemia. Vigilancia hasta 30 días (o 1 año si hay implantes/prótesis).']) +
      boxH('Endometritis puerperal (NEP E1) y Clostridioides difficile (NAIS / NAD)', ['Endometritis puerperal (HRT NEP E1): lavado de manos, aseo perineal y técnica aséptica en parto/tacto vaginal, limitar los tactos vaginales (idealmente no exceder de 5) y profilaxis antibiótica en cesárea.', 'Clostridioides (Clostridium) difficile: uso racional de antibióticos, aislamiento A. CONTACTO durante toda la hospitalización (NAIS. HRT. IAAS E5), lavado con agua y jabón y aseo terminal/sanitarios con hipoclorito de sodio al 0,1 % (NAD. HRT. IAAS E4: 1 g de cloro granulado 62 % o 20 mL de cloro líquido por litro de agua).']) +
      '<div class="cat">Accidente cortopunzante o exposición a fluidos (NALRB HRT.UCSP E5)</div>' +
      pasos(['Abandona de inmediato la labor y lava exhaustivamente la zona con agua y jabón, sin exprimir ni usar cáusticos. Si salpicó mucosa u ojo, lava con abundante agua o suero fisiológico.', 'Avisa de inmediato a tu jefatura directa (y a tu docente/coordinador RAD si eres interno o estudiante) y sigue el flujograma del servicio hacia atención de urgencia / Salud Ocupacional.', 'Se emite la DIAT para funcionarios (Ley N° 16.744) o la denuncia de Seguro Escolar (D.S. N° 313/1972 y art. 3° Ley 16.744) / convenio docente-asistencial para estudiantes e internos.', 'Se evalúa al paciente fuente con consentimiento informado (VIH, VHB y VHC) y tu estado de inmunización contra hepatitis B; en HRT se prioriza test rápido de VIH (<2 h).', 'Si corresponde, la profilaxis post-exposición (PEP) para VIH se inicia lo antes posible, idealmente dentro de 2 horas y nunca después de 72 horas (esquema de 28 días), con seguimiento serológico según protocolo.']) +
      boxH('Para no pincharte (NBIO.HRT.DSO E2)', ['Nunca recapsules agujas, ni las dobles o quiebres, ni trasbases cortopunzantes de un recipiente a otro.', 'Desecha el cortopunzante tú mismo, de inmediato, en un contenedor rígido específico a menos de 1 metro del lugar de uso.', 'No llenes el contenedor más allá de 3/4 de su capacidad.', 'En pabellón, usa una zona neutra para pasar el instrumental en vez de entregarlo de mano en mano.']) +
      fuente('MINSAL, Norma Técnica N° 225 (Decreto Exento N° 60 de 2022), Circular C13 N° 9 (2013), Ley N° 16.744 y D.S. N° 313 (Seguro Escolar); Hospital Regional de Talca: Normas IAAS (NIVA HRT. IAAS E5, NPIU HRT. IAAS E8, NTS HRT. IAAS E6, NPISQ HRT. IAAS E7, NAIS. HRT. IAAS E5, NAD. HRT. IAAS E4), Norma de Profilaxis Antibiótica en Procedimientos Quirúrgicos, Norma de Prevención de Endometritis Puerperal (NEP E1), NALRB HRT.UCSP E5 y NBIO.HRT.DSO E2. Confirma en el portal interno HRT cualquier actualización local vigente.');
  },
});

/* =============================== REAS =============================== */
function svgREAS() {
  const bio = (x, y) => '<g transform="translate(' + x + ' ' + y + ')" class="s-sim"><circle cx="0" cy="-5" r="6"/><circle cx="-5" cy="3.5" r="6"/><circle cx="5" cy="3.5" r="6"/><circle cx="0" cy="0" r="2.4" class="s-simf"/></g>';
  const rad = (x, y) => { let s = '<g transform="translate(' + x + ' ' + y + ')"><circle r="2.6" fill="#1b1b1b"/>'; for (let i = 0; i < 3; i++) s += '<path d="M0 0L' + (11 * Math.cos(-Math.PI / 2 + i * 2.094 - 0.52)).toFixed(1) + ' ' + (11 * Math.sin(-Math.PI / 2 + i * 2.094 - 0.52)).toFixed(1) + 'A11 11 0 0 1 ' + (11 * Math.cos(-Math.PI / 2 + i * 2.094 + 0.52)).toFixed(1) + ' ' + (11 * Math.sin(-Math.PI / 2 + i * 2.094 + 0.52)).toFixed(1) + 'Z" fill="#1b1b1b"/>'; return s + '<circle r="4.6" fill="#f3d33b"/><circle r="2.6" fill="#1b1b1b"/></g>'; };
  const bin = (x, col, sym, t1, t2) => '<g><path d="M' + (x - 26) + ' 52h52l-5 92h-42z" fill="' + col + '"/><rect x="' + (x - 30) + '" y="40" width="60" height="13" rx="4" fill="' + col + '"/><rect x="' + (x - 30) + '" y="40" width="60" height="13" rx="4" fill="#000" opacity=".15"/>' +
    '<rect x="' + (x - 14) + '" y="34" width="28" height="7" rx="3" fill="' + col + '"/><circle cx="' + (x - 17) + '" cy="148" r="4" fill="#3c4450"/><circle cx="' + (x + 17) + '" cy="148" r="4" fill="#3c4450"/>' + sym +
    '<text class="s-t" x="' + x + '" y="170" text-anchor="middle">' + t1 + '</text><text class="s-m" x="' + x + '" y="184" text-anchor="middle">' + t2 + '</text></g>';
  const peligro = (x, y) => '<g><path d="M' + x + ' ' + (y - 13) + 'l13 13-13 13-13-13z" fill="#fff" stroke="#1b1b1b" stroke-width="1.6"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" style="font-size:15px;font-weight:800;fill:#1b1b1b">!</text></g>';
  const corto = (x) => '<g><rect x="' + (x - 22) + '" y="62" width="44" height="82" rx="5" fill="#f2c218"/><rect x="' + (x - 24) + '" y="52" width="48" height="12" rx="4" fill="#d8a90c"/><rect x="' + (x - 9) + '" y="55" width="18" height="5" rx="2" fill="#5a4706"/>' +
    '<path d="M' + (x - 22) + ' 82h44" stroke="#8a1f1f" stroke-width="2" stroke-dasharray="4 3"/><text x="' + (x + 2) + '" y="78" text-anchor="middle" style="font-size:10px;font-weight:800;fill:#8a1f1f">3/4</text>' + bio(x, 112) +
    '<text class="s-t" x="' + x + '" y="170" text-anchor="middle">Cortopunzantes</text><text class="s-m" x="' + x + '" y="184" text-anchor="middle">rígido · hasta 3/4</text></g>';
  return '<svg viewBox="0 0 380 192" role="img" aria-label="Contenedores de REAS por categoría">' +
    bin(40, '#f2c218', bio(40, 96), 'Especiales', 'amarillo') + bin(115, '#5d6470', '', 'Asimilables', 'gris o negro') + bin(190, '#c0392b', peligro(190, 96), 'Peligrosos', 'rótulo de peligro') +
    bin(265, '#d9dde3', rad(265, 96), 'Radiactivos', 'baja intensidad') + corto(340) + '</svg>';
}
const REAS_CAT = {
  esp: ['#f2c218', 'Especial', '#2a2100'], asi: ['#5d6470', 'Asimilable', '#fff'], pel: ['#c0392b', 'Peligroso', '#fff'], cor: ['#f2c218', 'Cortopunzante', '#2a2100'], rad: ['#d9dde3', 'Radiactivo', '#1b1b1b'],
};
const REAS_Q = [
  ['Aguja usada o hoja de bisturí', 'cor', 'Al contenedor rígido de inmediato, sin recapsular.'],
  ['Gasa empapada (saturada) de sangre', 'esp', 'Sangre y productos derivados (art. 6 n° 3).'],
  ['Gasa o algodón apenas manchado, no saturado', 'asi', 'El art. 7 incluye gasas y algodones no saturados con sangre.'],
  ['Ampolla de vidrio quebrada', 'cor', 'La cristalería que puede cortar va como cortopunzante.'],
  ['Bolsa de sangre o hemoderivados', 'esp', 'Sangre y productos derivados.'],
  ['Biopsia, tejido u órgano', 'esp', 'Residuo patológico (art. 6 n° 2).'],
  ['Placa de cultivo del laboratorio', 'esp', 'Cultivos y muestras almacenadas (art. 6 n° 1).'],
  ['Placenta no solicitada por la madre', 'esp', 'Se maneja como patológico; si la mujer la solicita previamente y no hay exclusión sanitaria (infección transmisible), se entrega envasada y refrigerada (art. 6 bis, NT N° 189 y protocolo HRT).'],
  ['Restos de quimioterapia (citotóxicos)', 'pel', 'Residuos con drogas citotóxicas (art. 4).'],
  ['Termómetro de mercurio roto', 'pel', 'Equipos con mercurio: metales pesados (art. 4).'],
  ['Formalina, xilol o alcohol de laboratorio', 'pel', 'Sustancias químicas orgánicas peligrosas o solventes (art. 4).'],
  ['Envoltorio de jeringa, papel o restos de comida', 'asi', 'Residuos que pueden ir a la recolección municipal (art. 7).'],
  ['Guantes y pechera sin sangre ni fluidos visibles', 'asi', 'Sin fluidos de riesgo, se eliminan como asimilables, salvo que el plan de manejo de tu centro indique otra cosa.'],
  ['Residuo de un examen con radioisótopos', 'rad', 'Se almacena hasta que su actividad baja a 74 Bq/g y luego se elimina (arts. 5 y 24).'],
];
addTool({
  id: 'reas', cat: 'ref', sec: RF_IA, ico: 'basurero', car: ['enfermeria', 'odonto', 'medicina', 'obste', 'kine', 'fono', 'orl', 'tm_oft', 'nutri'], n: 'REAS: residuos de atención de salud', d: 'Clasificación, colores de contenedores y dónde va cada residuo',
  k: 'reas residuos de establecimientos de atencion de salud decreto 6 2009 especiales peligrosos asimilables domiciliarios radiactivos cortopunzantes contenedor amarillo gris negro rojo basura eliminacion desechos',
  render(b) {
    b.innerHTML = '<p class="lead">El Reglamento sobre manejo de residuos de establecimientos de atención de salud (REAS) clasifica los residuos en cuatro categorías. Se separan en el mismo lugar donde se generan y esa separación se mantiene hasta su eliminación.</p>' +
      ilu(svgREAS(), 'Contenedores por categoría. Todo contenedor lleva una etiqueta legible con el servicio que lo usa.') +
      tbl(['Categoría', 'Qué incluye', 'Contenedor'], [
        ['Especiales <small>(art. 6)</small>', 'Sospechosos de contener agentes patógenos: cultivos y muestras almacenadas, residuos patológicos (tejidos, órganos), sangre y derivados y gasas saturadas con ellos, cortopunzantes y animales de experimentación.', '<span class="swatch" style="background:#f2c218"></span>Amarillo (art. 13). Cortopunzantes: rígido y resistente a la punción (art. 12).'],
        ['Peligrosos <small>(art. 4)</small>', 'Citotóxicos, solventes y químicos orgánicos e inorgánicos peligrosos (formaldehído, xilol, ácidos), fármacos vencidos y metales pesados (mercurio, baterías de plomo o cadmio).', '<span class="swatch" style="background:#c0392b"></span>Según el D.S. N° 148/2003: rotulado con su clase de peligro; en el Hospital Regional de Talca y red pública habitualmente en contenedor/bolsa rojo.'],
        ['Radiactivos de baja intensidad <small>(art. 5)</small>', 'Contaminados con sustancias radiactivas cuya actividad, tras almacenarse, es menor de 74 Bq/g.', 'Según su normativa específica, con el símbolo de radiación.'],
        ['Asimilables a domiciliarios <small>(art. 7)</small>', 'Restos de alimentos, papeles, material de limpieza, gasas y algodones no saturados de sangre, y residuos especiales ya tratados.', '<span class="swatch" style="background:#5d6470"></span>Gris o negro (art. 13).'],
      ]) +
      '<div class="cat">¿Dónde va? <span class="gal-src">toca para ver la respuesta</span></div><div class="qlist">' +
      REAS_Q.map((q, i) => '<button type="button" class="qi" data-i="' + i + '"><span class="qt">' + q[0] + '<small class="why">' + q[2] + '</small></span><span class="rp" style="--c:' + REAS_CAT[q[1]][0] + ';--ct:' + REAS_CAT[q[1]][2] + '">' + REAS_CAT[q[1]][1] + '</span><span class="qh">Ver</span></button>').join('') + '</div>' +
      boxH('Reglas del manejo interno', ['Si se mezcla un asimilable con otra categoría, todo se maneja como el residuo de mayor riesgo (art. 8).', 'Contenedores con tapa de cierre ajustado, bordes romos, asas, lavables y de no más de 110 litros (art. 12).', 'Dentro de cada contenedor reutilizable va una bolsa impermeable y opaca, con el borde plegado hacia afuera (art. 14).', 'Los contenedores de especiales y asimilables se retiran al menos una vez al día o al completar 3/4 de su capacidad; antes, se anudan las bolsas (art. 16).', 'El contenedor de cortopunzantes se cierra y se sella al llegar a 3/4 (art. 16).', 'Los residuos especiales se almacenan en bolsas cerradas por un máximo de 72 horas, o hasta una semana si se refrigeran a menos de 4 °C (art. 23).']) +
      fotosHTML('reas') +
      fuente('MINSAL, Decreto Supremo N° 6 de 2009 (REAS), modificado por el Decreto N° 43 de 2016/2017 (art. 6 bis sobre entrega de placenta) y Norma General Técnica N° 189 (Decreto Exento N° 208 de 2017); D.S. N° 148 de 2003 sobre residuos peligrosos; gestión interna y protocolo intercultural de entrega de placenta del Hospital Regional de Talca (HRT). El color para residuos peligrosos sigue el plan de manejo local (habitualmente rojo en la red asistencial).');
    b.querySelectorAll('.qi').forEach((q) => (q.onclick = () => q.classList.toggle('on')));
    pintarFotos(b, 'reas', 'Residuos de atención de salud');
  },
});
