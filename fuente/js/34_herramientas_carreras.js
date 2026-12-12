/* =====================================================================
   HERRAMIENTAS POR CARRERA
   · a qué carreras sirve cada herramienta (filtro en Calculadoras, Escalas y Guías)
   · calculadoras, escalas y guías nuevas para fono, otorrino, oftalmología,
     nutrición, kinesiología, odontología, enfermería, obstetricia y medicina
   ===================================================================== */
const CAR_HERR = {
  imc: ['medicina', 'nutri', 'enfermeria', 'kine', 'obste'], tfg: ['medicina', 'nutri', 'enfermeria'], gases: ['medicina', 'enfermeria', 'kine'],
  sodio: ['medicina', 'nutri'], calcio: ['medicina', 'nutri'], osm: ['medicina'], pam: ['medicina', 'enfermeria'], qtc: ['medicina'],
  pafi: ['medicina', 'kine', 'enfermeria'], vent: ['medicina', 'kine'], holliday: ['medicina', 'enfermeria', 'nutri'], parkland: ['medicina', 'enfermeria'],
  goteo: ['enfermeria', 'medicina', 'obste'], infus: ['medicina', 'enfermeria'], pedi: ['medicina', 'enfermeria'], cortico: ['medicina'],
  eg: ['obste', 'medicina'], conv: ['*'],
  gcs: ['medicina', 'enfermeria', 'kine', 'fono'], nihss: ['medicina', 'fono', 'kine'], qsofa: ['medicina', 'enfermeria'], news2: ['medicina', 'enfermeria', 'kine', 'obste'],
  curb65: ['medicina'], wellstep: ['medicina'], perc: ['medicina'], heart: ['medicina'], chads: ['medicina'], hasbled: ['medicina'], wellstvp: ['medicina'],
  child: ['medicina'], meld: ['medicina'], alvarado: ['medicina'], bisap: ['medicina'], gbs: ['medicina'], centor: ['medicina', 'orl'],
  bishop: ['obste', 'medicina'], apgar: ['obste', 'medicina', 'enfermeria'], silverman: ['obste', 'medicina', 'enfermeria'],
  rcp: ['*'], acls: ['medicina', 'enfermeria'], urg: ['medicina'], tox: ['medicina'], lab: ['medicina', 'enfermeria', 'nutri', 'obste'],
  vitped: ['medicina', 'enfermeria', 'obste', 'kine'], o2: ['medicina', 'enfermeria', 'kine'], ecg: ['medicina', 'enfermeria'],
  pares: ['medicina', 'fono', 'orl', 'tm_oft', 'odonto', 'kine'], derma: ['medicina', 'kine'], rass: ['medicina', 'enfermeria'], notas: ['*'],
};
const ICO_HERR = {
  imc: 'balanza', tfg: 'gota', gases: 'matraz', sodio: 'matraz', calcio: 'matraz', osm: 'gota', pam: 'corazon', qtc: 'corazon', pafi: 'pulmon', vent: 'pulmon',
  holliday: 'gota', parkland: 'alerta', goteo: 'gota', infus: 'jeringa', pedi: 'bebe', cortico: 'jeringa', eg: 'gestacion', conv: 'conversor',
  gcs: 'cerebro', nihss: 'cerebro', qsofa: 'alerta', news2: 'alerta', curb65: 'pulmon', wellstep: 'pulmon', perc: 'pulmon', heart: 'corazon', chads: 'corazon',
  hasbled: 'gota', wellstvp: 'movimiento', child: 'estomago', meld: 'estomago', alvarado: 'estomago', bisap: 'estomago', gbs: 'estomago', centor: 'voz',
  bishop: 'gestacion', apgar: 'bebe', silverman: 'bebe', rcp: 'corazon', acls: 'corazon', urg: 'alerta', tox: 'alerta', lab: 'matraz', vitped: 'bebe',
  o2: 'pulmon', ecg: 'grafico', pares: 'cerebro', derma: 'movimiento', rass: 'cerebro', notas: 'nota',
};
for (const t of TOOLS) { if (CAR_HERR[t.id]) t.car = CAR_HERR[t.id]; if (ICO_HERR[t.id]) t.ico = ICO_HERR[t.id]; }

const SEC_AV = 'Audición y voz', SEC_VI = 'Visión', SEC_NU = 'Nutrición clínica', SEC_RH = 'Rehabilitación y ejercicio', SEC_OD = 'Odontología', SEC_EN = 'Cuidados de enfermería';
const SC_DG = 'Deglución, voz y oído', SC_NU = 'Cribado nutricional', SC_FU = 'Funcionalidad y rehabilitación', SC_SP = 'Seguridad del paciente', SC_GR = 'Gravedad y anestesia';
const RF_FO = 'Fonoaudiología y otorrino', RF_OF = 'Oftalmología', RF_NU = 'Nutrición', RF_KI = 'Kinesiología', RF_OD = 'Odontología', RF_EN = 'Enfermería', RF_OB = 'Obstetricia';

/* =============================== CALCULADORAS =============================== */
const FREQ = [500, 1000, 2000, 4000];
const fLbl = (f) => (f >= 1000 ? f / 1000 + ' kHz' : f + ' Hz');
function gradoOMS(x) {
  return x < 20 ? ['ok', 'Audición normal'] : x < 35 ? ['warn', 'Pérdida leve'] : x < 50 ? ['warn', 'Pérdida moderada'] : x < 65 ? ['bad', 'Moderadamente grave'] : x < 80 ? ['bad', 'Pérdida grave'] : x < 95 ? ['bad', 'Pérdida profunda'] : ['bad', 'Pérdida completa o total'];
}
addTool({
  id: 'audio', cat: 'calc', sec: SEC_AV, ico: 'oido', car: ['fono', 'orl', 'medicina'], n: 'Audiometría: promedio y grado', d: 'Promedio tonal por oído, grado OMS 2021 y tipo de hipoacusia',
  k: 'audiometria pta promedio tonal hipoacusia conductiva sensorioneural mixta gap oms decibeles via aerea osea',
  render(b) {
    const oido = (o, t) => '<div class="box"><h4>' + t + '</h4><div class="hint2">Vía aérea (dB HL)</div><div class="row4">' + FREQ.map((f) => fIn(o + 'a' + f, fLbl(f), '')).join('') +
      '</div><div class="hint2">Vía ósea (opcional, para saber el tipo)</div><div class="row3">' + FREQ.slice(0, 3).map((f) => fIn(o + 'o' + f, fLbl(f), '')).join('') + '</div></div>';
    b.innerHTML = '<div id="out" class="stk"></div>' + oido('d', 'Oído derecho') + oido('i', 'Oído izquierdo') +
      '<div class="note">Grado según la OMS (Informe mundial sobre la audición, 2021): promedio de 0,5, 1, 2 y 4 kHz; la categoría de la persona se basa en el mejor oído. El tipo usa el gap aéreo-óseo promedio de 0,5–2 kHz: ≥15 dB con vía ósea normal (&lt;20 dB) sugiere hipoacusia conductiva; con vía ósea alterada, mixta. Una asimetría ≥15 dB entre oídos debe estudiarse.</div>';
    const ana = (o) => {
      const a = FREQ.map((f) => gv(o + 'a' + f));
      if (!okN(...a)) return null;
      const p4 = (a[0] + a[1] + a[2] + a[3]) / 4, p3 = (a[0] + a[1] + a[2]) / 3, v = FREQ.slice(0, 3).map((f) => gv(o + 'o' + f));
      let tipo = 'sin datos de vía ósea';
      if (okN(...v)) {
        const vo = (v[0] + v[1] + v[2]) / 3, gap = p3 - vo;
        tipo = p4 < 20 ? 'audición normal' : gap >= 15 ? (vo < 20 ? 'conductiva' : 'mixta') : 'sensorioneural';
        tipo += ' · gap ' + nf(gap, 0) + ' dB';
      }
      return { p4, p3, tipo };
    };
    bindLive(b, () => {
      const D = ana('d'), I = ana('i');
      if (!D && !I) return out(EMPTY('Completa los umbrales de vía aérea de al menos un oído.'));
      const kv = [];
      for (const [x, t] of [[D, 'OD'], [I, 'OI']]) if (x) kv.push([t + ' promedio 0,5–4 kHz', nf(x.p4, 1) + ' dB · ' + gradoOMS(x.p4)[1].toLowerCase()], [t + ' tritonal 0,5–2 kHz', nf(x.p3, 1) + ' dB'], [t + ' tipo', x.tipo]);
      const mejor = D && I ? Math.min(D.p4, I.p4) : (D || I).p4;
      const res = { lbl: D && I ? 'Grado (mejor oído)' : 'Grado', big: nf(mejor, 1), unit: 'dB HL', pill: gradoOMS(mejor), kv };
      if (D && I && Math.abs(D.p4 - I.p4) >= 15) res.sub = 'Asimetría de ' + nf(Math.abs(D.p4 - I.p4), 0) + ' dB entre oídos: requiere estudio.';
      out(resBox(res));
    });
  },
});

addTool({
  id: 'diapason', cat: 'calc', sec: SEC_AV, ico: 'oido', car: ['orl', 'fono', 'medicina'], n: 'Weber y Rinne', d: 'Interpreta las pruebas con diapasón de 512 Hz',
  k: 'diapason weber rinne hipoacusia conduccion sensorioneural 512',
  render(b) {
    b.innerHTML = fSeg('we', 'Weber (diapasón en la línea media)', [['c', 'Central'], ['d', 'A derecha'], ['i', 'A izquierda']], 'c') +
      fSeg('rd', 'Rinne oído derecho', [['p', 'Positivo (aérea &gt; ósea)'], ['n', 'Negativo (ósea &gt; aérea)']], 'p') +
      fSeg('ri', 'Rinne oído izquierdo', [['p', 'Positivo (aérea &gt; ósea)'], ['n', 'Negativo (ósea &gt; aérea)']], 'p') + '<div id="out"></div>' +
      '<div class="note">El Rinne se vuelve negativo cuando el gap aéreo-óseo supera unos 20–30 dB, así que las hipoacusias conductivas leves pueden pasar inadvertidas. Confirma siempre con audiometría.</div>';
    const nom = { d: 'derecho', i: 'izquierdo' }, otro = { d: 'i', i: 'd' };
    bindLive(b, () => {
      const w = gs('we'), rd = gs('rd'), ri = gs('ri');
      let r;
      if (w === 'c') {
        if (rd === 'p' && ri === 'p') r = ['ok', 'Normal o hipoacusia sensorioneural simétrica', 'Weber central y Rinne positivo en ambos oídos.'];
        else if (rd === 'n' && ri === 'n') r = ['warn', 'Hipoacusia de conducción bilateral y simétrica', 'Ambos Rinne negativos sin lateralización del Weber.'];
        else r = ['warn', 'Patrón no concluyente', 'Weber central con un solo Rinne negativo: puede ser una hipoacusia mixta o una prueba dudosa. Repetir y confirmar con audiometría.'];
      } else {
        const L = w, O = otro[w], rL = L === 'd' ? rd : ri, rO = L === 'd' ? ri : rd;
        if (rL === 'n' && rO === 'p') r = ['bad', 'Hipoacusia de conducción en el oído ' + nom[L], 'El Weber se lateraliza al oído con la conducción alterada, que tiene Rinne negativo.'];
        else if (rL === 'p' && rO === 'p') r = ['bad', 'Hipoacusia sensorioneural en el oído ' + nom[O], 'El Weber se lateraliza al oído sano (mejor cóclea) y ambos Rinne son positivos.'];
        else if (rL === 'n' && rO === 'n') r = ['bad', 'Hipoacusia de conducción bilateral, peor en el oído ' + nom[L], 'Ambos Rinne negativos y Weber hacia el oído más afectado.'];
        else r = ['bad', 'Posible sordera sensorioneural profunda en el oído ' + nom[O], 'Rinne «falso negativo»: el diapasón apoyado en la mastoides del oído ' + nom[O] + ' lo percibe la cóclea contraria. Confirmar con audiometría con enmascaramiento.'];
      }
      out(resBox({ lbl: 'Interpretación', pill: [r[0], r[1]], sub: r[2] }));
    });
  },
});

addTool({
  id: 'sz', cat: 'calc', sec: SEC_AV, ico: 'voz', car: ['fono', 'orl'], n: 'Índice s/z y TMF', d: 'Tiempo máximo de fonación y relación s/z',
  k: 'tiempo maximo fonacion tmf s/z eficiencia glotica voz disfonia',
  render(b) {
    b.innerHTML = fIn('tmf', 'TMF de /a/ (mejor de 3 intentos)', 's') + '<div class="row2">' + fIn('ts', 'Duración de /s/', 's') + fIn('tz', 'Duración de /z/', 's') + '</div><div id="out"></div>' +
      '<div class="note">Pide al paciente sostener cada sonido lo más posible tras una inspiración profunda, a intensidad cómoda; registra el mejor de 3 intentos. Una relación s/z &gt;1,4 sugiere alteración del cierre glótico (Eckel y Boone, 1981). Los valores de TMF varían según edad, sexo y estudio: en adultos sanos suele superar 15 s, y &lt;10 s se considera reducido.</div>';
    bindLive(b, () => {
      const t = gv('tmf'), s = gv('ts'), z = gv('tz'), kv = [];
      if (pos(t)) kv.push(['TMF /a/', nf(t, 1) + ' s · ' + (t < 10 ? 'reducido' : t < 15 ? 'límite' : 'adecuado')]);
      if (!pos(s, z)) return out(kv.length ? resBox({ lbl: 'Tiempo máximo de fonación', big: nf(t, 1), unit: 's', kv: [] }) : EMPTY());
      const r = s / z;
      out(resBox({ lbl: 'Relación s/z', big: nf(r, 2), pill: r > 1.4 ? ['bad', '&gt;1,4: sugiere alteración laríngea'] : r < 0.75 ? ['warn', 'Baja: revisar control respiratorio'] : ['ok', 'Dentro de lo esperado (≈1)'], kv }));
    });
  },
});

addTool({
  id: 'agudeza', cat: 'calc', sec: SEC_VI, ico: 'ojo', car: ['tm_oft', 'medicina'], n: 'Agudeza visual: conversor', d: 'Snellen 20/x y 6/x, decimal y logMAR, con categoría CIE-11',
  k: 'agudeza visual snellen logmar decimal 20/20 6/6 baja vision ceguera cie',
  render(b) {
    b.innerHTML = fSeg('av', 'Escala de entrada', [['s20', 'Snellen 20/x'], ['s6', 'Métrica 6/x'], ['dec', 'Decimal'], ['lm', 'logMAR']], 's20') + fIn('avv', 'Valor (denominador, decimal o logMAR)', '', { ph: 'p. ej., 40' }) + '<div id="out"></div>' +
      '<div class="note">logMAR = log₁₀ del ángulo mínimo de resolución (MAR, en minutos de arco). Categorías de la CIE-11 para la agudeza de lejos en el mejor ojo: leve &lt;6/12, moderada &lt;6/18, grave &lt;6/60, ceguera &lt;3/60.</div>';
    bindLive(b, () => {
      const m = gs('av'), v = gv('avv');
      if (!okN(v) || (m !== 'lm' && v <= 0)) return out(EMPTY('Ingresa el valor medido.'));
      const mar = m === 's20' ? v / 20 : m === 's6' ? v / 6 : m === 'dec' ? 1 / v : Math.pow(10, v);
      const dec = 1 / mar, lm = Math.log10(mar);
      const cat = dec >= 0.5 ? ['ok', 'Sin discapacidad visual de lejos (≥6/12)'] : dec >= 1 / 3 ? ['warn', 'Leve (&lt;6/12 a 6/18)'] : dec >= 0.1 ? ['warn', 'Moderada (&lt;6/18 a 6/60)'] : dec >= 0.05 ? ['bad', 'Grave (&lt;6/60 a 3/60)'] : ['bad', 'Ceguera (&lt;3/60)'];
      out(resBox({ lbl: 'Decimal', big: nf(dec, 2), pill: cat, kv: [['logMAR', nf(lm, 2)], ['Snellen', '20/' + nf(20 * mar, 0)], ['Métrica', '6/' + nf(6 * mar, 1)], ['Ángulo mínimo (MAR)', nf(mar, 2) + '′']] }));
    });
  },
});

addTool({
  id: 'refrac', cat: 'calc', sec: SEC_VI, ico: 'lente', car: ['tm_oft'], n: 'Refracción: equivalente esférico, transposición y vértice', d: 'Cilindro positivo ↔ negativo y potencia efectiva en el plano corneal',
  k: 'refraccion equivalente esferico transposicion cilindro eje distancia al vertice lente de contacto dioptrias',
  render(b) {
    b.innerHTML = '<div class="row3">' + fIn('esf', 'Esfera', 'D') + fIn('cil', 'Cilindro', 'D') + fIn('eje', 'Eje', '°') + '</div>' + fIn('dv', 'Distancia al vértice de la gafa', 'mm', { v: 12 }) + '<div id="out"></div>' +
      '<div class="note">Equivalente esférico = esfera + cilindro/2. Potencia efectiva en la córnea: F/(1 − d·F), con d en metros, aplicada a cada meridiano. Se considera al adaptar lentes de contacto cuando algún meridiano supera ±4,00 D.</div>';
    bindLive(b, () => {
      const S = gv('esf'), C = okN(gv('cil')) ? gv('cil') : 0, A = gv('eje'), d = (okN(gv('dv')) ? gv('dv') : 12) / 1000;
      if (!okN(S)) return out(EMPTY('Ingresa al menos la esfera.'));
      const fx = (F) => F / (1 - d * F), sg = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + nf(Math.abs(x), 2);
      const eje2 = okN(A) ? (A <= 90 ? A + 90 : A - 90) : null;
      const m1 = fx(S), m2 = fx(S + C);
      const kv = [['Transpuesta', sg(S + C) + ' ' + sg(-C) + (eje2 != null ? ' × ' + nf(eje2, 0) + '°' : '')],
        ['En la córnea', sg(m1) + (C ? ' ' + sg(m2 - m1) + (okN(A) ? ' × ' + nf(A, 0) + '°' : '') : '')], ['Equivalente esférico corneal', sg((m1 + m2) / 2)]];
      out(resBox({ lbl: 'Equivalente esférico', big: sg(S + C / 2), unit: 'D', kv }));
    });
  },
});

addTool({
  id: 'lio', cat: 'calc', sec: SEC_VI, ico: 'ojo', car: ['tm_oft'], n: 'Lente intraocular (SRK II, docente)', d: 'Potencia para emetropía a partir de biometría',
  k: 'lente intraocular lio srk biometria constante a longitud axial queratometria catarata',
  render(b) {
    b.innerHTML = fIn('ca', 'Constante A del lente', '', { ph: 'p. ej., 118,7' }) + '<div class="row3">' + fIn('la', 'Longitud axial', 'mm') + fIn('k1', 'K1', 'D') + fIn('k2', 'K2', 'D') + '</div><div id="out"></div>' +
      '<div class="note">SRK II: P = A₁ − 0,9·K − 2,5·L, con A₁ = A + 3 (L &lt;20 mm), +2 (20–21), +1 (21–22), A (22–24,5) o A − 0,5 (&gt;24,5). Es una fórmula de regresión histórica, útil para entender la relación entre longitud axial, curvatura corneal y potencia. En la práctica se usan fórmulas modernas (SRK/T, Holladay, Haigis, Barrett) con biometría óptica.</div>';
    bindLive(b, () => {
      const A = gv('ca'), L = gv('la'), k1 = gv('k1'), k2 = okN(gv('k2')) ? gv('k2') : gv('k1');
      if (!pos(A, L, k1)) return out(EMPTY());
      const K = (k1 + k2) / 2, A1 = A + (L < 20 ? 3 : L < 21 ? 2 : L < 22 ? 1 : L <= 24.5 ? 0 : -0.5), P = A1 - 0.9 * K - 2.5 * L;
      out(resBox({ lbl: 'Potencia para emetropía', big: nf(P, 1), unit: 'D', pill: L < 22 ? ['warn', 'Ojo corto: mayor error'] : L > 24.5 ? ['warn', 'Ojo largo: mayor error'] : ['info', 'Longitud axial media'], kv: [['K promedio', nf(K, 2) + ' D'], ['A ajustada', nf(A1, 1)]] }));
    });
  },
});

addTool({
  id: 'get', cat: 'calc', sec: SEC_NU, ico: 'manzana', car: ['nutri', 'medicina', 'kine'], n: 'Gasto energético', d: 'Harris-Benedict, Mifflin-St Jeor, actividad, estrés y proteínas',
  k: 'gasto energetico basal total harris benedict mifflin calorias kcal requerimiento proteinas factor actividad estres',
  render(b) {
    b.innerHTML = '<div class="row3">' + fIn('pe', 'Peso', 'kg', { p: 'peso' }) + fIn('ta', 'Talla', 'cm', { p: 'talla' }) + fIn('ed', 'Edad', 'años', { p: 'edad' }) + '</div>' + SEXO() +
      fSel('fa', 'Actividad física', [[1.2, 'Sedentaria o en cama (×1,2)'], [1.375, 'Ligera (×1,375)'], [1.55, 'Moderada (×1,55)'], [1.725, 'Intensa (×1,725)'], [1.9, 'Muy intensa (×1,9)']], 1.2) +
      '<div class="row2">' + fIn('fe', 'Factor de estrés', '×', { v: 1 }) + fIn('gp', 'Proteínas', 'g/kg/d', { v: 1 }) + '</div><div id="out"></div>' +
      '<div class="note">Factores de estrés orientativos (Long): cirugía menor 1,0–1,1; cirugía mayor 1,1–1,3; infección o sepsis 1,2–1,6; trauma 1,2–1,5; quemaduras extensas 1,5–2,0. Proteínas: adulto sano 0,8 g/kg; adulto mayor ≥1,0–1,2; hospitalizado 1,2–1,5; crítico 1,2–2,0. Las ecuaciones sobrestiman en obesidad: usa peso ajustado o calorimetría indirecta.</div>';
    bindLive(b, () => {
      const p = gv('pe'), t = gv('ta'), e = gv('ed'), m = gs('sexo') === 'M', fa = +gs('fa'), fe = pos(gv('fe')) ? gv('fe') : 1, gp = gv('gp');
      if (!pos(p, t, e)) return out(EMPTY());
      const hb = m ? 66.47 + 13.75 * p + 5.003 * t - 6.755 * e : 655.1 + 9.563 * p + 1.85 * t - 4.676 * e;
      const mi = 10 * p + 6.25 * t - 5 * e + (m ? 5 : -161);
      const kv = [['Basal Mifflin-St Jeor', nf(mi, 0) + ' kcal'], ['Basal Harris-Benedict', nf(hb, 0) + ' kcal'], ['Total con Harris-Benedict', nf(hb * fa * fe, 0) + ' kcal'], ['Regla 25–30 kcal/kg', nf(25 * p, 0) + '–' + nf(30 * p, 0) + ' kcal']];
      if (pos(gp)) kv.push(['Proteínas', nf(gp * p, 0) + ' g/día (' + nf(gp * p * 4, 0) + ' kcal)']);
      out(resBox({ lbl: 'Gasto energético total (Mifflin × actividad × estrés)', big: nf(mi * fa * fe, 0), unit: 'kcal/día', kv }));
    });
  },
});

addTool({
  id: 'perdida', cat: 'calc', sec: SEC_NU, ico: 'balanza', car: ['nutri', 'medicina', 'enfermeria'], n: 'Pérdida de peso', d: 'Porcentaje perdido según el tiempo (Blackburn)',
  k: 'perdida de peso porcentaje desnutricion blackburn peso habitual',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('ph', 'Peso habitual', 'kg') + fIn('pa', 'Peso actual', 'kg', { p: 'peso' }) + '</div>' +
      fSel('per', 'En cuánto tiempo', [[0, '1 semana'], [1, '1 mes'], [2, '3 meses'], [3, '6 meses']], 1) + '<div id="out"></div>' +
      '<div class="note">Umbrales de Blackburn (1977): pérdida significativa 1–2 % en 1 semana, 5 % en 1 mes, 7,5 % en 3 meses y 10 % en 6 meses; por encima, pérdida grave. Peso actual/habitual: 85–95 % desnutrición leve, 75–84 % moderada, &lt;75 % grave.</div>';
    bindLive(b, () => {
      const h = gv('ph'), a = gv('pa'), i = +gs('per');
      if (!pos(h, a)) return out(EMPTY());
      const pp = ((h - a) / h) * 100, lim = [[1, 2], [5, 5], [7.5, 7.5], [10, 10]][i], ph = (a / h) * 100;
      const pill = pp <= 0 ? ['ok', 'Sin pérdida'] : pp > lim[1] ? ['bad', 'Pérdida grave'] : pp >= lim[0] ? ['warn', 'Pérdida significativa'] : ['ok', 'Bajo el umbral significativo'];
      out(resBox({ lbl: 'Pérdida de peso', big: nf(pp, 1), unit: '%', pill, kv: [['Kilos perdidos', nf(h - a, 1) + ' kg'], ['% del peso habitual', nf(ph, 1) + ' %' + (ph < 75 ? ' · grave' : ph < 85 ? ' · moderada' : ph < 95 ? ' · leve' : '')]] }));
    });
  },
});

addTool({
  id: 'cintura', cat: 'calc', sec: SEC_NU, ico: 'regla', car: ['nutri', 'medicina', 'kine'], n: 'Cintura e índice cintura-talla', d: 'Riesgo cardiometabólico por grasa abdominal',
  k: 'circunferencia de cintura indice cintura talla ict obesidad abdominal riesgo cardiometabolico',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('ci', 'Cintura', 'cm') + fIn('ta', 'Talla', 'cm', { p: 'talla' }) + '</div>' + SEXO() + '<div id="out"></div>' +
      '<div class="note">Índice cintura-talla ≥0,5 indica riesgo aumentado y ≥0,6 riesgo alto («mantén tu cintura bajo la mitad de tu talla»). Umbrales de cintura: ATP III &gt;102 cm en hombres y &gt;88 cm en mujeres; FID (europeos) ≥94 y ≥80 cm. Mide en el punto medio entre la última costilla y la cresta ilíaca, al final de una espiración normal.</div>';
    bindLive(b, () => {
      const c = gv('ci'), t = gv('ta'), m = gs('sexo') === 'M';
      if (!pos(c)) return out(EMPTY());
      const kv = [['Cintura vs. ATP III', c > (m ? 102 : 88) ? 'sobre el umbral' : 'bajo el umbral'], ['Cintura vs. FID', c >= (m ? 94 : 80) ? 'sobre el umbral' : 'bajo el umbral']];
      if (!pos(t)) return out(resBox({ lbl: 'Cintura', big: nf(c, 0), unit: 'cm', kv }));
      const r = c / t;
      out(resBox({ lbl: 'Índice cintura-talla', big: nf(r, 2), pill: r >= 0.6 ? ['bad', 'Riesgo alto'] : r >= 0.5 ? ['warn', 'Riesgo aumentado'] : ['ok', 'Sin riesgo aumentado'], kv }));
    });
  },
});

addTool({
  id: 'enteral', cat: 'calc', sec: SEC_NU, ico: 'gota', car: ['nutri', 'enfermeria', 'medicina'], n: 'Nutrición enteral: volumen y velocidad', d: 'mL/día y mL/h según la meta calórica y la fórmula',
  k: 'nutricion enteral sonda formula velocidad ml/h kcal/ml bomba infusion continua',
  render(b) {
    b.innerHTML = fIn('kc', 'Meta energética', 'kcal/día') + '<div class="row2">' + fIn('de', 'Densidad de la fórmula', 'kcal/mL', { v: 1 }) + fIn('hr', 'Horas de infusión', 'h', { v: 24 }) + '</div>' + fIn('pr', 'Proteína de la fórmula (opcional)', 'g/100 mL') + '<div id="out"></div>' +
      '<div class="note">En la alimentación continua se suele iniciar a 10–25 mL/h y progresar cada 4–8 h según tolerancia (distensión, vómitos, diarrea). Con riesgo de realimentación, empieza con ≤10 kcal/kg/día. Ajusta el agua libre según el balance hídrico.</div>';
    bindLive(b, () => {
      const k = gv('kc'), d = gv('de'), h = gv('hr'), p = gv('pr');
      if (!pos(k, d, h)) return out(EMPTY());
      const v = k / d, kv = [['Volumen total', nf(v, 0) + ' mL/día']];
      if (pos(p)) kv.push(['Proteínas aportadas', nf((v * p) / 100, 0) + ' g/día']);
      out(resBox({ lbl: 'Velocidad de infusión', big: nf(v / h, 0), unit: 'mL/h', kv }));
    });
  },
});

addTool({
  id: 'nitro', cat: 'calc', sec: SEC_NU, ico: 'matraz', car: ['nutri', 'medicina'], n: 'Balance nitrogenado', d: 'Aporte de nitrógeno frente a nitrógeno ureico urinario',
  k: 'balance nitrogenado nitrogeno ureico urinario nuu proteinas catabolismo',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('pi', 'Proteínas ingeridas', 'g/24 h') + fIn('nu', 'Nitrógeno ureico urinario', 'g/24 h') + '</div>' + fIn('ot', 'Pérdidas no urinarias', 'g/24 h', { v: 4 }) + '<div id="out"></div>' +
      '<div class="note">Balance = proteínas/6,25 − (NUU + pérdidas no urinarias). Las pérdidas fecales y cutáneas se estiman en 2–4 g/día; súmalas por fístulas, drenajes o quemaduras. Objetivo: balance neutro o positivo (+2 a +4 g/día en recuperación). No es fiable en insuficiencia renal.</div>';
    bindLive(b, () => {
      const p = gv('pi'), n = gv('nu'), o = okN(gv('ot')) ? gv('ot') : 4;
      if (!okN(p, n)) return out(EMPTY());
      const bn = p / 6.25 - (n + o);
      out(resBox({ lbl: 'Balance nitrogenado', big: (bn > 0 ? '+' : '') + nf(bn, 1), unit: 'g/día', pill: bn < -5 ? ['bad', 'Catabolismo importante'] : bn < 0 ? ['warn', 'Balance negativo'] : ['ok', 'Neutro o positivo'], kv: [['Nitrógeno aportado', nf(p / 6.25, 1) + ' g']] }));
    });
  },
});

addTool({
  id: 'karvonen', cat: 'calc', sec: SEC_RH, ico: 'corazon', car: ['kine', 'medicina'], n: 'FC máxima y zonas (Karvonen)', d: 'Frecuencia cardíaca objetivo para el entrenamiento',
  k: 'frecuencia cardiaca maxima karvonen reserva zonas entrenamiento tanaka ejercicio rehabilitacion',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('ed', 'Edad', 'años', { p: 'edad' }) + fIn('fr', 'FC de reposo', 'lpm') + '</div><div class="row2">' + fIn('i1', 'Intensidad desde', '%', { v: 50 }) + fIn('i2', 'hasta', '%', { v: 70 }) + '</div><div id="out"></div>' +
      '<div class="note">FC máxima estimada con Tanaka (208 − 0,7 × edad); la fórmula 220 − edad subestima en mayores. Karvonen: FC objetivo = (FCmáx − FCreposo) × % + FCreposo. Con betabloqueadores o en cardiópatas, guíate por la escala de Borg o por una prueba de esfuerzo.</div>';
    bindLive(b, () => {
      const e = gv('ed'), r = gv('fr'), a = gv('i1'), z = gv('i2');
      if (!pos(e)) return out(EMPTY());
      const mx = 208 - 0.7 * e, kv = [['220 − edad', nf(220 - e, 0) + ' lpm']];
      if (!pos(r)) return out(resBox({ lbl: 'FC máxima (Tanaka)', big: nf(mx, 0), unit: 'lpm', kv, sub: 'Agrega la FC de reposo para calcular las zonas.' }));
      const k = (p) => (mx - r) * p / 100 + r;
      for (const [p1, p2, t] of [[40, 50, 'Muy ligera'], [50, 60, 'Ligera'], [60, 70, 'Moderada'], [70, 80, 'Vigorosa'], [80, 90, 'Muy vigorosa']]) kv.push([t + ' (' + p1 + '–' + p2 + ' %)', nf(k(p1), 0) + '–' + nf(k(p2), 0) + ' lpm']);
      out(resBox({ lbl: 'FC objetivo', big: pos(a, z) ? nf(k(a), 0) + '–' + nf(k(z), 0) : nf(mx, 0), unit: 'lpm', sub: 'FC máxima ' + nf(mx, 0) + ' lpm · reserva ' + nf(mx - r, 0) + ' lpm', kv }));
    });
  },
});

addTool({
  id: 'tm6', cat: 'calc', sec: SEC_RH, ico: 'movimiento', car: ['kine', 'medicina'], n: 'Caminata de 6 minutos', d: 'Distancia predicha y límite inferior (Enright y Sherrill)',
  k: 'test de marcha 6 minutos tm6m caminata distancia predicha enright sherrill capacidad funcional',
  render(b) {
    b.innerHTML = '<div class="row3">' + fIn('ed', 'Edad', 'años', { p: 'edad' }) + fIn('ta', 'Talla', 'cm', { p: 'talla' }) + fIn('pe', 'Peso', 'kg', { p: 'peso' }) + '</div>' + SEXO() + fIn('dr', 'Distancia recorrida', 'm') + '<div id="out"></div>' +
      '<div class="note">Ecuaciones para adultos de 40–80 años (Enright y Sherrill, 1998). Hombres: 7,57·talla − 5,02·edad − 1,76·peso − 309 (límite inferior: −153 m). Mujeres: 2,11·talla − 2,29·peso − 5,78·edad + 667 (−139 m). Existen ecuaciones locales que pueden ajustarse mejor a tu población. Un cambio ≥30 m suele considerarse clínicamente relevante.</div>';
    bindLive(b, () => {
      const e = gv('ed'), t = gv('ta'), p = gv('pe'), m = gs('sexo') === 'M', d = gv('dr');
      if (!pos(e, t, p)) return out(EMPTY());
      const pr = m ? 7.57 * t - 5.02 * e - 1.76 * p - 309 : 2.11 * t - 2.29 * p - 5.78 * e + 667, li = pr - (m ? 153 : 139);
      const kv = [['Límite inferior de lo normal', nf(li, 0) + ' m']];
      if (!pos(d)) return out(resBox({ lbl: 'Distancia predicha', big: nf(pr, 0), unit: 'm', kv }));
      kv.unshift(['Predicha', nf(pr, 0) + ' m']);
      out(resBox({ lbl: '% del predicho', big: nf((d / pr) * 100, 0), unit: '%', pill: d < li ? ['bad', 'Bajo el límite inferior'] : ['ok', 'Dentro de lo esperado'], kv }));
    });
  },
});

const ANEST = [
  ['Lidocaína 2 % con epinefrina', 2, 4.4, 300], ['Mepivacaína 3 % sin vasoconstrictor', 3, 4.4, 300], ['Articaína 4 % con epinefrina', 4, 7, 500],
  ['Prilocaína 4 %', 4, 8, 600], ['Bupivacaína 0,5 % con epinefrina', 0.5, 1.3, 90],
];
addTool({
  id: 'anest', cat: 'calc', sec: SEC_OD, ico: 'diente', car: ['odonto', 'medicina'], n: 'Anestésico local: dosis máxima', d: 'mg y número máximo de tubos según el peso',
  k: 'anestesia local dosis maxima lidocaina articaina mepivacaina prilocaina bupivacaina carpule tubo cartucho odontologia',
  render(b) {
    b.innerHTML = fSel('an', 'Anestésico', ANEST.map((a, i) => [i, a[0]]), 0) + '<div class="row2">' + fIn('pe', 'Peso', 'kg', { p: 'peso' }) + fIn('vo', 'Volumen del tubo', 'mL', { v: 1.8 }) + '</div><div id="out"></div>' +
      '<div class="note">Dosis máximas recomendadas de la AAPD (mg/kg y tope absoluto). Reduce la dosis en adultos mayores, hepatopatía, cardiopatía y en niños pequeños; aspira antes de inyectar. La prilocaína puede causar metahemoglobinemia, y la articaína no se recomienda en menores de 4 años. Respeta el protocolo de tu centro.</div>';
    bindLive(b, () => {
      const a = ANEST[+gs('an')], p = gv('pe'), v = gv('vo');
      if (!pos(p, v)) return out(EMPTY());
      const mg = Math.min(p * a[2], a[3]), porTubo = a[1] * 10 * v;
      out(resBox({ lbl: 'Dosis máxima', big: nf(mg, 0), unit: 'mg', kv: [['Por kg', nf(a[2], 1) + ' mg/kg (máx. ' + a[3] + ' mg)'], ['Cada tubo de ' + nf(v, 1) + ' mL', nf(porTubo, 0) + ' mg'], ['Tubos como máximo', nf(Math.floor((mg / porTubo) * 10) / 10, 1)]] }));
    });
  },
});

addTool({
  id: 'oleary', cat: 'calc', sec: SEC_OD, ico: 'diente', car: ['odonto'], n: 'Índice de placa de O\'Leary', d: 'Porcentaje de superficies con placa bacteriana',
  k: 'oleary indice de placa control de placa bacteriana higiene oral superficies',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('dp', 'Dientes presentes', '') + fIn('sp', 'Superficies con placa', '') + '</div><div id="out"></div>' +
      '<div class="note">Se tiñe con revelador y se registran 4 superficies por diente (vestibular, lingual o palatina, mesial y distal). Índice = superficies teñidas / (dientes × 4) × 100. Meta habitual ≤20 %; antes de una cirugía periodontal se busca ≤10 %.</div>';
    bindLive(b, () => {
      const d = gv('dp'), s = gv('sp');
      if (!pos(d) || !okN(s)) return out(EMPTY());
      const r = (s / (d * 4)) * 100;
      out(resBox({ lbl: 'Índice de O\'Leary', big: nf(r, 1), unit: '%', pill: r <= 20 ? ['ok', 'Control de placa aceptable'] : ['warn', 'Control de placa deficiente'], kv: [['Superficies examinadas', nf(d * 4, 0)]] }));
    });
  },
});

addTool({
  id: 'cpod', cat: 'calc', sec: SEC_OD, ico: 'diente', car: ['odonto'], n: 'CPOD y ceod', d: 'Historia de caries en dentición permanente y temporal',
  k: 'cpod ceod caries cariados perdidos obturados indice epidemiologico',
  render(b) {
    b.innerHTML = '<div class="cat">Dientes permanentes</div><div class="row3">' + fIn('c', 'Cariados', '') + fIn('p', 'Perdidos por caries', '') + fIn('o', 'Obturados', '') + '</div>' +
      '<div class="cat">Dientes temporales</div><div class="row3">' + fIn('c2', 'Cariados', '') + fIn('e2', 'Extracción indicada', '') + fIn('o2', 'Obturados', '') + '</div><div id="out"></div>' +
      '<div class="note">Un diente se cuenta una sola vez, con su peor condición. Niveles de la OMS para el promedio poblacional a los 12 años: muy bajo 0–1,1; bajo 1,2–2,6; moderado 2,7–4,4; alto 4,5–6,5; muy alto ≥6,6.</div>';
    bindLive(b, () => {
      const n = (id) => (okN(gv(id)) ? gv(id) : 0);
      const P = n('c') + n('p') + n('o'), T = n('c2') + n('e2') + n('o2');
      out(resBox({ lbl: 'CPOD', big: nf(P, 0), kv: [['ceod', nf(T, 0)], ['Componente de caries activa', nf(n('c') + n('c2'), 0) + ' dientes']] }));
    });
  },
});

addTool({
  id: 'dosisvol', cat: 'calc', sec: SEC_EN, ico: 'jeringa', car: ['enfermeria', 'medicina', 'obste'], n: 'Dosis a volumen', d: 'Cuántos mL administrar según la presentación',
  k: 'dosis volumen ml administrar ampolla presentacion dilucion concentracion regla de tres',
  render(b) {
    b.innerHTML = fIn('di', 'Dosis indicada', 'mg') + '<div class="row2">' + fIn('ma', 'mg por ampolla o frasco', 'mg') + fIn('va', 'mL por ampolla o frasco', 'mL') + '</div>' + fIn('vd', 'Diluir hasta (opcional)', 'mL') + '<div id="out"></div>' +
      '<div class="note">Volumen = dosis indicada ÷ concentración (mg/mL). Usa la misma unidad en la dosis y en la presentación (mg, mcg o UI). Haz doble chequeo con otro profesional en medicamentos de alto riesgo (insulina, heparina, potasio, opioides).</div>';
    bindLive(b, () => {
      const d = gv('di'), m = gv('ma'), v = gv('va'), vd = gv('vd');
      if (!pos(d, m, v)) return out(EMPTY());
      const c = m / v, ml = d / c, kv = [['Concentración', nf(c, 3) + ' mg/mL'], ['Ampollas o frascos', nf(d / m, 2)]];
      if (pos(vd)) kv.push(['Concentración final', nf(d / vd, 3) + ' mg/mL en ' + nf(vd, 0) + ' mL']);
      out(resBox({ lbl: 'Volumen a cargar', big: nf(ml, 2), unit: 'mL', kv }));
    });
  },
});

addTool({
  id: 'balance', cat: 'calc', sec: SEC_EN, ico: 'gota', car: ['enfermeria', 'medicina'], n: 'Balance hídrico', d: 'Ingresos, egresos, pérdidas insensibles y diuresis horaria',
  k: 'balance hidrico ingresos egresos perdidas insensibles diuresis ml/kg/h oliguria',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('pe', 'Peso', 'kg', { p: 'peso' }) + fIn('hr', 'Horas del balance', 'h', { v: 24 }) + '</div>' +
      '<div class="cat">Ingresos (mL)</div><div class="row2">' + fIn('io', 'Oral', '') + fIn('iv', 'Endovenoso', '') + fIn('ie', 'Enteral', '') + fIn('ix', 'Otros (incl. agua endógena)', '') + '</div>' +
      '<div class="cat">Egresos (mL)</div><div class="row2">' + fIn('ed', 'Diuresis', '') + fIn('ef', 'Deposiciones', '') + fIn('ev', 'Vómitos o SNG', '') + fIn('ex', 'Drenajes y otros', '') + '</div>' +
      fIn('fpi', 'Pérdidas insensibles', 'mL/kg/h', { v: 0.5 }) + '<div id="out"></div>' +
      '<div class="note">Las pérdidas insensibles (piel y respiración) se estiman en unos 0,5 mL/kg/h en adultos; aumentan con fiebre, taquipnea y ambiente caluroso. Diuresis &lt;0,5 mL/kg/h por 6 h o más es oliguria (criterio KDIGO).</div>';
    bindLive(b, () => {
      const n = (id) => (okN(gv(id)) ? gv(id) : 0), p = gv('pe'), h = pos(gv('hr')) ? gv('hr') : 24;
      const ing = n('io') + n('iv') + n('ie') + n('ix'), egr = n('ed') + n('ef') + n('ev') + n('ex');
      if (!ing && !egr) return out(EMPTY());
      const pi = pos(p) ? n('fpi') * p * h : 0, bal = ing - egr - pi;
      const kv = [['Ingresos', nf(ing, 0) + ' mL'], ['Egresos medidos', nf(egr, 0) + ' mL'], ['Pérdidas insensibles', pos(p) ? nf(pi, 0) + ' mL' : 'falta el peso']];
      if (pos(p) && n('ed')) kv.push(['Diuresis', nf(n('ed') / p / h, 2) + ' mL/kg/h']);
      out(resBox({ lbl: 'Balance en ' + nf(h, 0) + ' h', big: (bal > 0 ? '+' : '') + nf(bal, 0), unit: 'mL', pill: pos(p) && n('ed') && n('ed') / p / h < 0.5 ? ['bad', 'Diuresis &lt;0,5 mL/kg/h'] : bal > 0 ? ['info', 'Balance positivo'] : ['info', 'Balance negativo'], kv }));
    });
  },
});

const IOM = [[18.5, 'Bajo peso', 12.5, 18, 0.44, 0.58], [25, 'Normal', 11.5, 16, 0.35, 0.5], [30, 'Sobrepeso', 7, 11.5, 0.23, 0.33], [1e9, 'Obesidad', 5, 9, 0.17, 0.27]];
addTool({
  id: 'gananc', cat: 'calc', sec: SEC_O, ico: 'gestacion', car: ['obste', 'nutri', 'medicina'], n: 'Ganancia de peso en el embarazo', d: 'Meta según IMC pregestacional (IOM 2009)',
  k: 'ganancia de peso embarazo gestacional imc pregestacional iom incremento',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('ta', 'Talla', 'cm', { p: 'talla' }) + fIn('pp', 'Peso pregestacional', 'kg') + '</div><div class="row2">' + fIn('pa', 'Peso actual', 'kg') + fIn('sg', 'Semanas de gestación', 'sem') + '</div><div id="out"></div>' +
      '<div class="note">Recomendaciones del Institute of Medicine (2009) para embarazo único: bajo peso 12,5–18 kg; normal 11,5–16; sobrepeso 7–11,5; obesidad 5–9. En el 1.er trimestre se esperan 0,5–2 kg y después el ritmo semanal según IMC. En Chile, la evaluación nutricional oficial de la gestante en control prenatal y PNAC usa la gráfica/curva de Atalah (Atalah y cols., 1997; norma técnica MINSAL).</div>';
    bindLive(b, () => {
      const t = gv('ta') / 100, pp = gv('pp'), pa = gv('pa'), s = gv('sg');
      if (!pos(t, pp)) return out(EMPTY());
      const imc = pp / (t * t), c = IOM.find((x) => imc < x[0]);
      const kv = [['IMC pregestacional', nf(imc, 1) + ' · ' + c[1].toLowerCase()], ['Ganancia total recomendada', nf(c[2], 1) + '–' + nf(c[3], 1) + ' kg'], ['Ritmo en 2.º y 3.er trimestre', nf(c[4], 2) + '–' + nf(c[5], 2) + ' kg/sem']];
      if (!pos(pa, s)) return out(resBox({ lbl: 'Meta de ganancia total', big: nf(c[2], 1) + '–' + nf(c[3], 1), unit: 'kg', kv }));
      const lo = s <= 13 ? (0.5 * s) / 13 : 0.5 + (s - 13) * c[4], hi = s <= 13 ? (2 * s) / 13 : 2 + (s - 13) * c[5], g = pa - pp;
      kv.push(['Esperado a las ' + nf(s, 0) + ' semanas', nf(lo, 1) + '–' + nf(hi, 1) + ' kg']);
      out(resBox({ lbl: 'Ganancia actual', big: (g > 0 ? '+' : '') + nf(g, 1), unit: 'kg', pill: g < lo ? ['warn', 'Bajo lo esperado'] : g > hi ? ['warn', 'Sobre lo esperado'] : ['ok', 'Dentro de lo esperado'], kv }));
    });
  },
});

/* ================================= ESCALAS ================================= */
const OPC04 = [['0 · Ningún problema', 0], ['1', 1], ['2', 2], ['3', 3], ['4 · Problema grave', 4]];
addTool({
  id: 'eat10', cat: 'scores', sec: SC_DG, ico: 'voz', car: ['fono', 'nutri', 'orl', 'enfermeria'], n: 'EAT-10 (cribado de disfagia)', d: 'Autoevaluación de 10 preguntas sobre la deglución',
  k: 'eat-10 eat10 disfagia deglucion cribado tamizaje tragar',
  render: scoreTool({
    lbl: 'EAT-10',
    q: ['Mi problema para tragar me ha hecho bajar de peso', 'Mi problema para tragar me impide comer fuera de casa', 'Tragar líquidos me cuesta un esfuerzo extra', 'Tragar sólidos me cuesta un esfuerzo extra',
      'Tragar pastillas me cuesta un esfuerzo extra', 'Tragar me duele', 'Mi problema para tragar me quita el placer de comer', 'Al tragar, la comida se me queda pegada en la garganta', 'Toso cuando como', 'Tragar me produce estrés'].map((t, i) => G((i + 1) + '. ' + t, OPC04)),
    res: (s) => ({ unit: '/ 40', pill: s >= 3 ? ['bad', '≥3: posible disfagia'] : ['ok', 'Bajo el punto de corte'], sub: s >= 3 ? 'Derivar a evaluación clínica de la deglución (p. ej., método de volumen-viscosidad) y, si corresponde, a videofluoroscopía o endoscopía.' : 'Repetir si aparecen síntomas. El EAT-10 no detecta la aspiración silente.' }),
    note: 'Belafsky y cols., 2008 (validada en español por Burgos y cols., 2012). Redacción abreviada para estudio: en la práctica usa el formulario validado.',
  }),
});

addTool({
  id: 'fois', cat: 'scores', sec: SC_DG, ico: 'voz', car: ['fono', 'nutri', 'orl'], n: 'FOIS (ingesta oral funcional)', d: 'Nivel de alimentación por boca en disfagia',
  k: 'fois functional oral intake scale disfagia via oral sonda nivel',
  render: scoreTool({
    lbl: 'FOIS',
    q: [G('Nivel de ingesta', [['1 · Nada por boca', 1], ['2 · Depende de sonda, con intentos mínimos de comida o líquido', 2], ['3 · Depende de sonda, con ingesta oral regular de comida o líquido', 3],
      ['4 · Dieta oral total de una sola consistencia', 4], ['5 · Dieta oral de varias consistencias que requiere preparación especial o compensaciones', 5],
      ['6 · Dieta oral de varias consistencias sin preparación especial, con alimentos específicos restringidos', 6], ['7 · Dieta oral total sin restricciones', 7]])],
    res: (s) => ({ unit: '/ 7', pill: s <= 3 ? ['bad', 'Dependiente de sonda'] : s <= 5 ? ['warn', 'Vía oral con adaptaciones'] : ['ok', 'Vía oral casi o totalmente libre'] }),
    note: 'Crary, Mann y Groher, 2005. Útil para registrar la evolución de la alimentación en disfagia neurogénica.',
  }),
});

addTool({
  id: 'pas', cat: 'scores', sec: SC_DG, ico: 'voz', car: ['fono', 'orl', 'medicina'], n: 'Penetración-aspiración (Rosenbek)', d: 'Profundidad del paso a la vía aérea en videofluoroscopía o FEES',
  k: 'penetracion aspiracion rosenbek pas videofluoroscopia fees aspiracion silente',
  render: scoreTool({
    lbl: 'Escala de penetración-aspiración',
    q: [G('Lo observado', [['1 · No entra a la vía aérea', 1], ['2 · Entra, queda sobre los pliegues vocales y se expulsa', 2], ['3 · Entra, queda sobre los pliegues vocales y no se expulsa', 3],
      ['4 · Contacta los pliegues vocales y se expulsa', 4], ['5 · Contacta los pliegues vocales y no se expulsa', 5], ['6 · Pasa bajo los pliegues y se expulsa a la laringe o fuera de la vía aérea', 6],
      ['7 · Pasa bajo los pliegues y no se expulsa pese al esfuerzo', 7], ['8 · Pasa bajo los pliegues sin esfuerzo por expulsarlo', 8]])],
    res: (s) => ({ unit: '/ 8', pill: s === 1 ? ['ok', 'Normal'] : s <= 5 ? ['warn', 'Penetración laríngea'] : s === 8 ? ['bad', 'Aspiración silente'] : ['bad', 'Aspiración'] }),
    note: 'Rosenbek y cols., 1996. Se puntúa cada deglución y se informa el peor valor por consistencia. Un 2 aislado puede verse en personas sanas.',
  }),
});

addTool({
  id: 'grbas', cat: 'scores', sec: SC_DG, ico: 'voz', car: ['fono', 'orl'], n: 'GRBAS (voz)', d: 'Valoración perceptual de la calidad vocal',
  k: 'grbas hirano voz disfonia perceptual grado aspereza soplosidad astenia tension',
  render: scoreTool({
    lbl: 'GRBAS',
    q: [['G · Grado global de disfonía'], ['R · Aspereza (irregularidad)'], ['B · Soplosidad (escape de aire)'], ['A · Astenia (debilidad)'], ['S · Tensión (hiperfunción)']].map(([t]) => G(t, [['0 · Normal', 0], ['1 · Leve', 1], ['2 · Moderado', 2], ['3 · Grave', 3]], 0)),
    res: (s, st) => ({ big: 'G' + st.pts[0] + ' R' + st.pts[1] + ' B' + st.pts[2] + ' A' + st.pts[3] + ' S' + st.pts[4], pill: st.pts[0] === 0 ? ['ok', 'Voz normal'] : st.pts[0] === 1 ? ['warn', 'Disfonía leve'] : ['bad', st.pts[0] === 2 ? 'Disfonía moderada' : 'Disfonía grave'], sub: 'Se informa como fórmula; la suma no tiene valor clínico.' }),
    note: 'Hirano, 1981. Escucha una vocal sostenida y habla conectada, idealmente grabadas y con un segundo evaluador.',
  }),
});

addTool({
  id: 'hb', cat: 'scores', sec: SC_DG, ico: 'oido', car: ['orl', 'kine', 'fono', 'medicina'], n: 'House-Brackmann (nervio facial)', d: 'Grado de la parálisis facial periférica',
  k: 'house brackmann paralisis facial periferica bell nervio facial grado',
  render: scoreTool({
    lbl: 'House-Brackmann',
    q: [G('Función facial', [['I · Normal en todas las áreas', 1], ['II · Leve: debilidad solo visible de cerca; cierre ocular completo con mínimo esfuerzo', 2], ['III · Moderada: asimetría evidente no desfigurante; cierre ocular completo con esfuerzo; puede haber sincinesias', 3],
      ['IV · Moderadamente grave: debilidad evidente o asimetría desfigurante; cierre ocular incompleto', 4], ['V · Grave: movimiento apenas perceptible; asimetría en reposo', 5], ['VI · Parálisis total', 6]])],
    res: (s) => ({ big: ['', 'I', 'II', 'III', 'IV', 'V', 'VI'][s], unit: '/ VI', pill: s <= 2 ? ['ok', 'Función conservada o casi normal'] : s <= 4 ? ['warn', 'Disfunción moderada'] : ['bad', 'Disfunción grave'], sub: s >= 4 ? 'Con cierre ocular incompleto, proteger la córnea: lágrimas artificiales, gel nocturno y oclusión.' : '' }),
    note: 'House y Brackmann, 1985. En la parálisis de Bell, los corticoides en las primeras 72 h mejoran la recuperación.',
  }),
});

addTool({
  id: 'stopbang', cat: 'scores', sec: SC_DG, ico: 'pulmon', car: ['orl', 'medicina', 'odonto', 'kine'], n: 'STOP-Bang (apnea del sueño)', d: 'Cribado de apnea obstructiva del sueño',
  k: 'stop bang apnea obstructiva del sueño saos ronquido cribado anestesia',
  render: scoreTool({
    lbl: 'STOP-Bang',
    q: [{ t: 'Ronca fuerte (se oye a través de una puerta cerrada)', p: 1 }, { t: 'Cansancio o somnolencia diurna frecuente', p: 1 }, { t: 'Alguien lo ha visto dejar de respirar o ahogarse al dormir', p: 1 },
      { t: 'Hipertensión arterial (o en tratamiento)', p: 1 }, { t: 'IMC &gt;35 kg/m²', p: 1 }, { t: 'Edad &gt;50 años', p: 1 }, { t: 'Cuello &gt;40 cm', p: 1 }, { t: 'Sexo masculino', p: 1 }],
    res(s, st) {
      const stop = st.chk.slice(0, 4).filter(Boolean).length, alto = s >= 5 || (s >= 2 && stop >= 2 && (st.chk[4] || st.chk[6] || st.chk[7]));
      return { unit: '/ 8', pill: alto ? ['bad', 'Riesgo alto'] : s >= 3 ? ['warn', 'Riesgo intermedio'] : ['ok', 'Riesgo bajo'], sub: alto ? 'Considerar polisomnografía y precauciones en la vía aérea al sedar o anestesiar.' : '' };
    },
    note: 'Chung y cols., 2008 y 2016. También es riesgo alto con ≥2 respuestas STOP más sexo masculino, IMC &gt;35 o cuello &gt;40 cm.',
  }),
});

addTool({
  id: 'nrs2002', cat: 'scores', sec: SC_NU, ico: 'manzana', car: ['nutri', 'medicina', 'enfermeria'], n: 'NRS-2002', d: 'Riesgo nutricional en hospitalizados',
  k: 'nrs 2002 nrs-2002 riesgo nutricional cribado hospitalizado kondrup espen',
  render: scoreTool({
    lbl: 'NRS-2002',
    q: [G('Deterioro del estado nutricional', [['Ausente: estado nutricional normal', 0], ['Leve: pérdida &gt;5 % en 3 meses, o ingesta 50–75 % de lo necesario la última semana', 1],
      ['Moderado: pérdida &gt;5 % en 2 meses, o IMC 18,5–20,5 con mal estado general, o ingesta 25–60 %', 2], ['Grave: pérdida &gt;5 % en 1 mes (&gt;15 % en 3), o IMC &lt;18,5 con mal estado general, o ingesta 0–25 %', 3]]),
    G('Gravedad de la enfermedad (aumento de requerimientos)', [['Ausente: requerimientos normales', 0], ['Leve: fractura de cadera, crónicos con complicación aguda (cirrosis, EPOC, hemodiálisis, diabetes, cáncer)', 1],
      ['Moderada: cirugía abdominal mayor, ictus, neumonía grave, neoplasia hematológica', 2], ['Grave: TEC, trasplante de médula, paciente en UCI (APACHE &gt;10)', 3]]),
    { t: 'Edad ≥70 años', p: 1 }],
    res: (s) => ({ unit: '/ 7', pill: s >= 3 ? ['bad', 'En riesgo nutricional'] : ['ok', 'Sin riesgo actual'], sub: s >= 3 ? 'Iniciar un plan de soporte nutricional.' : 'Repetir el cribado cada semana durante la hospitalización.' }),
    note: 'Kondrup y cols., 2003 (recomendado por ESPEN para hospitalizados).',
  }),
});

addTool({
  id: 'must', cat: 'scores', sec: SC_NU, ico: 'manzana', car: ['nutri', 'enfermeria', 'medicina'], n: 'MUST', d: 'Herramienta universal de cribado de malnutrición',
  k: 'must malnutrition universal screening tool bapen desnutricion cribado',
  render: scoreTool({
    lbl: 'MUST',
    q: [G('IMC', [['&gt;20 kg/m²', 0], ['18,5–20 kg/m²', 1], ['&lt;18,5 kg/m²', 2]]), G('Pérdida de peso no intencionada en 3–6 meses', [['&lt;5 %', 0], ['5–10 %', 1], ['&gt;10 %', 2]]),
      G('Enfermedad aguda con ingesta nula o probable por más de 5 días', [['No', 0], ['Sí', 2]], 0)],
    res: (s) => ({ unit: '/ 6', pill: s >= 2 ? ['bad', 'Riesgo alto'] : s === 1 ? ['warn', 'Riesgo medio'] : ['ok', 'Riesgo bajo'], sub: s >= 2 ? 'Derivar a nutrición, tratar y monitorizar.' : s === 1 ? 'Observar: registrar la ingesta 3 días y repetir el cribado.' : 'Repetir el cribado de forma rutinaria.' }),
    note: 'BAPEN, 2003. Si no se puede pesar, existen medidas alternativas (circunferencia braquial).',
  }),
});

addTool({
  id: 'mnasf', cat: 'scores', sec: SC_NU, ico: 'manzana', car: ['nutri', 'enfermeria', 'medicina', 'kine'], n: 'MNA-SF (adulto mayor)', d: 'Mini Nutritional Assessment, forma corta',
  k: 'mna sf mini nutritional assessment adulto mayor desnutricion cribado geriatria',
  render: scoreTool({
    lbl: 'MNA-SF',
    q: [G('A. ¿Comió menos en los últimos 3 meses (apetito, digestión, masticación o deglución)?', [['Mucho menos', 0], ['Algo menos', 1], ['Igual', 2]]),
      G('B. Pérdida de peso en 3 meses', [['&gt;3 kg', 0], ['No lo sabe', 1], ['1–3 kg', 2], ['Sin pérdida', 3]]),
      G('C. Movilidad', [['En cama o silla', 0], ['Se levanta pero no sale de casa', 1], ['Sale de casa', 2]]),
      G('D. Estrés psicológico o enfermedad aguda en 3 meses', [['Sí', 0], ['No', 2]]),
      G('E. Problemas neuropsicológicos', [['Demencia o depresión grave', 0], ['Demencia leve', 1], ['Ninguno', 2]]),
      G('F. IMC (o pantorrilla si no hay IMC)', [['IMC &lt;19 (pantorrilla &lt;31 cm)', 0], ['IMC 19 a &lt;21', 1], ['IMC 21 a &lt;23', 2], ['IMC ≥23 (pantorrilla ≥31 cm)', 3]])],
    res: (s) => ({ unit: '/ 14', pill: s >= 12 ? ['ok', 'Estado nutricional normal'] : s >= 8 ? ['warn', 'Riesgo de malnutrición'] : ['bad', 'Malnutrición'] }),
    note: 'Rubenstein y cols., 2001; Kaiser y cols., 2009. Si la circunferencia de pantorrilla reemplaza al IMC, solo puntúa 0 o 3.',
  }),
});

addTool({
  id: 'barthel', cat: 'scores', sec: SC_FU, ico: 'movimiento', car: ['kine', 'enfermeria', 'medicina'], n: 'Índice de Barthel', d: 'Independencia en actividades básicas de la vida diaria',
  k: 'barthel actividades basicas vida diaria abvd dependencia funcionalidad',
  render: scoreTool({
    lbl: 'Barthel',
    q: [G('Comer', [['Independiente', 10], ['Necesita ayuda para cortar, untar, etc.', 5], ['Dependiente', 0]]), G('Bañarse', [['Independiente', 5], ['Dependiente', 0]]),
      G('Vestirse', [['Independiente', 10], ['Necesita ayuda', 5], ['Dependiente', 0]]), G('Arreglarse (cara, pelo, dientes, afeitado)', [['Independiente', 5], ['Dependiente', 0]]),
      G('Deposiciones', [['Continente', 10], ['Incontinencia ocasional (≤1 por semana)', 5], ['Incontinente', 0]]), G('Micción', [['Continente', 10], ['Incontinencia ocasional (≤1 en 24 h)', 5], ['Incontinente o sondado sin autonomía', 0]]),
      G('Uso del retrete', [['Independiente', 10], ['Necesita ayuda', 5], ['Dependiente', 0]]), G('Traslado cama-sillón', [['Independiente', 15], ['Mínima ayuda', 10], ['Gran ayuda (puede sentarse)', 5], ['Dependiente', 0]]),
      G('Deambulación', [['Independiente 50 m (puede usar bastón)', 15], ['Necesita ayuda para 50 m', 10], ['Independiente en silla de ruedas 50 m', 5], ['Dependiente', 0]]), G('Escaleras', [['Independiente', 10], ['Necesita ayuda', 5], ['Dependiente', 0]])],
    res: (s) => ({ unit: '/ 100', pill: s === 100 ? ['ok', 'Independiente'] : s >= 91 ? ['ok', 'Dependencia escasa'] : s >= 61 ? ['warn', 'Dependencia moderada'] : s >= 21 ? ['bad', 'Dependencia grave'] : ['bad', 'Dependencia total'] }),
    note: 'Mahoney y Barthel, 1965; interpretación de Shah y cols., 1989. Puntúa lo que la persona hace, no lo que podría hacer.',
  }),
});

addTool({
  id: 'ashworth', cat: 'scores', sec: SC_FU, ico: 'movimiento', car: ['kine', 'medicina'], n: 'Ashworth modificada', d: 'Grado de espasticidad al movimiento pasivo',
  k: 'ashworth modificada espasticidad tono muscular neurologia rehabilitacion',
  render: scoreTool({
    lbl: 'Ashworth modificada',
    q: [G('Resistencia al estiramiento pasivo', [['0 · Sin aumento del tono', 0], ['1 · Leve aumento: «enganche» y liberación, o resistencia mínima al final del recorrido', 1], ['1+ · Leve aumento: enganche seguido de resistencia mínima en menos de la mitad del recorrido', 1.5],
      ['2 · Aumento marcado en casi todo el recorrido, pero se mueve con facilidad', 2], ['3 · Aumento considerable: el movimiento pasivo es difícil', 3], ['4 · Segmento rígido en flexión o extensión', 4]])],
    res: (s) => ({ big: s === 1.5 ? '1+' : nf(s, 0), unit: '/ 4', pill: s === 0 ? ['ok', 'Tono normal'] : s <= 1.5 ? ['warn', 'Espasticidad leve'] : s <= 2 ? ['warn', 'Espasticidad moderada'] : ['bad', 'Espasticidad grave'] }),
    note: 'Bohannon y Smith, 1987. Evalúa cada grupo muscular por separado, con el paciente relajado y a velocidad constante (≈1 s por recorrido).',
  }),
});

addTool({
  id: 'mmrc', cat: 'scores', sec: SC_FU, ico: 'pulmon', car: ['kine', 'medicina', 'enfermeria'], n: 'Disnea mMRC', d: 'Disnea en la vida diaria (Medical Research Council modificada)',
  k: 'mmrc disnea medical research council epoc gold',
  render: scoreTool({
    lbl: 'mMRC',
    q: [G('¿Cuándo le falta el aire?', [['0 · Solo con ejercicio intenso', 0], ['1 · Al apurar el paso en plano o subir una pendiente leve', 1], ['2 · Camina más lento que otros de su edad o debe parar a su propio ritmo en plano', 2],
      ['3 · Se detiene tras unos 100 m o pocos minutos en plano', 3], ['4 · No sale de casa por la disnea, o la tiene al vestirse', 4]])],
    res: (s) => ({ unit: '/ 4', pill: s >= 2 ? ['warn', 'Más sintomático (GOLD: mMRC ≥2)'] : ['ok', 'Menos sintomático'] }),
    note: 'En EPOC, mMRC ≥2 o CAT ≥10 clasifica como más sintomático en la evaluación GOLD.',
  }),
});

addTool({
  id: 'braden', cat: 'scores', sec: SC_SP, ico: 'escudo', car: ['enfermeria', 'kine', 'medicina'], n: 'Braden (lesiones por presión)', d: 'Riesgo de úlceras o lesiones por presión',
  k: 'braden lesiones por presion ulceras por presion escaras riesgo enfermeria',
  render: scoreTool({
    lbl: 'Braden',
    q: [G('Percepción sensorial', [['1 · Completamente limitada', 1], ['2 · Muy limitada', 2], ['3 · Levemente limitada', 3], ['4 · Sin alteración', 4]]),
      G('Humedad de la piel', [['1 · Constantemente húmeda', 1], ['2 · Muy húmeda', 2], ['3 · Ocasionalmente húmeda', 3], ['4 · Raramente húmeda', 4]]),
      G('Actividad', [['1 · En cama', 1], ['2 · En silla', 2], ['3 · Camina ocasionalmente', 3], ['4 · Camina con frecuencia', 4]]),
      G('Movilidad', [['1 · Completamente inmóvil', 1], ['2 · Muy limitada', 2], ['3 · Levemente limitada', 3], ['4 · Sin limitaciones', 4]]),
      G('Nutrición', [['1 · Muy pobre', 1], ['2 · Probablemente inadecuada', 2], ['3 · Adecuada', 3], ['4 · Excelente', 4]]),
      G('Fricción y cizallamiento', [['1 · Es un problema', 1], ['2 · Problema potencial', 2], ['3 · Sin problema aparente', 3]])],
    res: (s) => ({ unit: '/ 23', pill: s <= 9 ? ['bad', 'Riesgo muy alto'] : s <= 12 ? ['bad', 'Riesgo alto'] : s <= 14 ? ['warn', 'Riesgo moderado'] : s <= 18 ? ['warn', 'Riesgo bajo'] : ['ok', 'Sin riesgo'], sub: s <= 18 ? 'Cambios posturales programados según riesgo y superficie de apoyo (SEMP no sustituye los cambios posturales), manejo de la humedad y soporte nutricional.' : '' }),
    note: 'Bergstrom y cols., 1987. MINSAL, Norma Técnica N° 234 (Decreto Exento N° 73 de 2023, vigente desde marzo de 2024; reemplazó a la Norma N° 6 de la Res. Ex. N° 1031/2012): exige valoración al ingreso (Braden en adultos; Braden Q / NSRAS en pediatría/neonatología) y reevaluación periódica o ante cambios clínicos. Registrada en el Programa de Vigilancia de Eventos Adversos del Hospital Regional de Talca (PRVIC .HRT.UCSP E1).',
  }),
});

addTool({
  id: 'downton', cat: 'scores', sec: SC_SP, ico: 'escudo', car: ['enfermeria', 'kine', 'medicina'], n: 'Downton (riesgo de caídas)', d: 'Riesgo de caídas en hospitalizados y adultos mayores',
  k: 'downton caidas riesgo de caidas seguridad paciente adulto mayor',
  render: scoreTool({
    lbl: 'Downton',
    q: [G('Caídas previas', [['No', 0], ['Sí', 1]], 0),
      { t: 'Toma tranquilizantes o sedantes', p: 1 }, { t: 'Toma diuréticos', p: 1 }, { t: 'Toma hipotensores (no diuréticos)', p: 1 }, { t: 'Toma antiparkinsonianos', p: 1 }, { t: 'Toma antidepresivos', p: 1 }, { t: 'Toma otros medicamentos', p: 1 },
      { t: 'Alteraciones visuales', p: 1 }, { t: 'Alteraciones auditivas', p: 1 }, { t: 'Alteración de las extremidades (ictus, neuropatía, amputación…)', p: 1 },
      G('Estado mental', [['Orientado', 0], ['Confuso', 1]], 0), G('Deambulación', [['Normal', 0], ['Segura con ayuda', 1], ['Insegura con o sin ayuda', 1], ['Imposible', 1]], 0)],
    res: (s) => ({ unit: '/ 11', pill: s >= 3 ? ['bad', 'Riesgo alto de caídas'] : ['ok', 'Riesgo bajo'], sub: s >= 3 ? 'Medidas preventivas: barandas según protocolo, timbre al alcance, calzado adecuado, acompañamiento y revisión de fármacos.' : '' }),
    note: 'Downton, 1993. Puntúa 1 por cada medicamento, déficit sensorial o alteración presente. En Chile se enmarca en la Res. Ex. N° 1031/2012 del MINSAL (Norma N° 7 sobre Reporte de Caídas, ámbito GCL 2.2) y está incorporada en el formulario institucional del Hospital Regional de Talca (PRVIC .HRT.UCSP E1).',
  }),
});

addTool({
  id: 'capurro', cat: 'scores', sec: SC_O, ico: 'bebe', car: ['obste', 'medicina', 'enfermeria'], n: 'Capurro (edad gestacional)', d: 'Edad gestacional del recién nacido por signos somáticos',
  k: 'capurro edad gestacional recien nacido somatico neonato pretermino',
  render: scoreTool({
    lbl: 'Capurro somático',
    q: [G('Textura de la piel', [['Muy fina, gelatinosa', 0], ['Fina y lisa', 5], ['Algo más gruesa, discreta descamación superficial', 10], ['Gruesa, grietas superficiales, descamación de manos y pies', 15], ['Gruesa, grietas profundas apergaminadas', 20]]),
      G('Forma de la oreja', [['Chata, deforme, pabellón no incurvado', 0], ['Pabellón parcialmente incurvado en el borde', 8], ['Pabellón incurvado en toda la parte superior', 16], ['Pabellón totalmente incurvado', 24]]),
      G('Tamaño de la glándula mamaria', [['No palpable', 0], ['Palpable, &lt;5 mm', 5], ['5–10 mm', 10], ['&gt;10 mm', 15]]),
      G('Formación del pezón', [['Apenas visible, sin areola', 0], ['Diámetro &lt;7,5 mm, areola lisa y chata', 5], ['Diámetro &gt;7,5 mm, areola punteada, borde no levantado', 10], ['Diámetro &gt;7,5 mm, areola punteada, borde levantado', 15]]),
      G('Pliegues plantares', [['Sin pliegues', 0], ['Marcas mal definidas en la mitad anterior', 5], ['Marcas bien definidas en la mitad anterior y surcos en el tercio anterior', 10], ['Surcos en la mitad anterior', 15], ['Surcos en más de la mitad anterior', 20]])],
    res(s) {
      const d = 204 + s, w = Math.floor(d / 7);
      return { big: w + '+' + (d % 7), unit: 'semanas', pill: w < 37 ? ['warn', 'Pretérmino (&lt;37 sem)'] : w < 42 ? ['ok', 'De término'] : ['warn', 'Postérmino (≥42 sem)'], sub: '204 + ' + s + ' puntos = ' + d + ' días. Margen aproximado de ±1 semana.' };
    },
    note: 'Capurro y cols., 1978 (forma somática, para recién nacidos de ≥29 semanas sin compromiso neurológico).',
  }),
});

addTool({
  id: 'sofa', cat: 'scores', sec: SC_GR, ico: 'alerta', car: ['medicina', 'enfermeria'], n: 'SOFA', d: 'Disfunción orgánica secuencial (definición de sepsis)',
  k: 'sofa sepsis disfuncion organica uci sepsis-3',
  render: scoreTool({
    lbl: 'SOFA',
    q: [G('Respiración: PaO₂/FiO₂ (mmHg)', [['≥400', 0], ['&lt;400', 1], ['&lt;300', 2], ['&lt;200 con soporte ventilatorio', 3], ['&lt;100 con soporte ventilatorio', 4]]),
      G('Coagulación: plaquetas (×10³/µL)', [['≥150', 0], ['&lt;150', 1], ['&lt;100', 2], ['&lt;50', 3], ['&lt;20', 4]]),
      G('Hígado: bilirrubina (mg/dL)', [['&lt;1,2', 0], ['1,2–1,9', 1], ['2,0–5,9', 2], ['6,0–11,9', 3], ['≥12', 4]]),
      G('Cardiovascular', [['PAM ≥70 mmHg', 0], ['PAM &lt;70 mmHg', 1], ['Dopamina ≤5 o dobutamina (cualquier dosis)', 2], ['Dopamina &gt;5, o adrenalina o noradrenalina ≤0,1 µg/kg/min', 3], ['Dopamina &gt;15, o adrenalina o noradrenalina &gt;0,1 µg/kg/min', 4]]),
      G('Neurológico: Glasgow', [['15', 0], ['13–14', 1], ['10–12', 2], ['6–9', 3], ['&lt;6', 4]]),
      G('Renal: creatinina (mg/dL) o diuresis', [['&lt;1,2', 0], ['1,2–1,9', 1], ['2,0–3,4', 2], ['3,5–4,9 o diuresis &lt;500 mL/día', 3], ['≥5,0 o diuresis &lt;200 mL/día', 4]])],
    res: (s) => ({ unit: '/ 24', pill: s >= 11 ? ['bad', 'Disfunción orgánica grave'] : s >= 2 ? ['warn', 'Disfunción orgánica'] : ['ok', 'Sin disfunción relevante'], sub: 'Sepsis = infección + aumento agudo del SOFA ≥2 puntos respecto del basal (Sepsis-3, 2016).' }),
    note: 'Vincent y cols., 1996. Usa el peor valor de las últimas 24 h; aminas administradas durante al menos 1 hora.',
  }),
});

addTool({
  id: 'asa', cat: 'scores', sec: SC_GR, ico: 'escudo', car: ['medicina', 'odonto', 'enfermeria'], n: 'Clasificación ASA', d: 'Estado físico antes de una anestesia o procedimiento',
  k: 'asa estado fisico anestesia preoperatorio riesgo quirurgico',
  render: scoreTool({
    lbl: 'ASA',
    q: [G('Estado físico', [['I · Sano', 1], ['II · Enfermedad sistémica leve (HTA o diabetes controladas, fumador, embarazo, IMC 30–40)', 2],
      ['III · Enfermedad sistémica grave (diabetes o HTA mal controladas, EPOC, IMC ≥40, diálisis, infarto o ictus de más de 3 meses)', 3], ['IV · Enfermedad grave que amenaza la vida constantemente (infarto o ictus reciente, sepsis, insuficiencia grave)', 4],
      ['V · Moribundo, no se espera que sobreviva sin la operación', 5], ['VI · Muerte encefálica, donante de órganos', 6]]), { t: 'Cirugía de urgencia (se añade «E»)', p: 0 }],
    res: (s, st) => ({ big: 'ASA ' + ['', 'I', 'II', 'III', 'IV', 'V', 'VI'][st.pts[0]] + (st.chk[1] ? 'E' : ''), pill: st.pts[0] <= 2 ? ['ok', 'Riesgo bajo'] : st.pts[0] === 3 ? ['warn', 'Riesgo intermedio'] : ['bad', 'Riesgo alto'] }),
    note: 'American Society of Anesthesiologists, actualización 2020. En odontología, los pacientes ASA III o más suelen requerir interconsulta antes de procedimientos invasivos.',
  }),
});

/* ================================== GUÍAS ================================== */
addTool({
  id: 'iddsi', cat: 'ref', sec: RF_FO, ico: 'voz', car: ['fono', 'nutri', 'enfermeria', 'orl'], n: 'Texturas IDDSI', d: 'Niveles 0–7 de líquidos y alimentos para disfagia',
  k: 'iddsi texturas consistencias disfagia espesante nectar miel pudin pure picado',
  render(b) {
    b.innerHTML = tbl(['Nivel', 'Nombre', 'Cómo es'], [
      ['0', 'Fino', 'Fluye como el agua.'], ['1', 'Ligeramente espeso', 'Más espeso que el agua; pasa por una tetina.'], ['2', 'Levemente espeso', 'Se puede beber de un vaso; fluye rápido de una cuchara.'],
      ['3', 'Moderadamente espeso · Licuado', 'Se bebe o se come con cuchara; no se puede moldear.'], ['4', 'Extremadamente espeso · Puré', 'Se come con cuchara; mantiene su forma, sin grumos; no requiere masticar.'],
      ['5', 'Picado y húmedo', 'Trozos blandos y húmedos de ≤4 mm en adultos (≤2 mm en niños); mínima masticación.'], ['6', 'Suave y en trozos pequeños', 'Trozos blandos de ≤1,5 cm en adultos (≤8 mm en niños); se aplastan con el tenedor.'],
      ['7', 'Normal · Fácil de masticar', 'Alimentos cotidianos; la versión «fácil de masticar» es blanda pero de tamaño normal.'],
    ]) + boxH('Prueba de flujo (líquidos, niveles 0–3)', ['Llena una jeringa de 10 mL (punta Luer), destápala 10 segundos y mide lo que queda.', 'Nivel 0: queda &lt;1 mL · Nivel 1: 1–4 mL · Nivel 2: 4–8 mL · Nivel 3: &gt;8 mL (algo escurre) · Nivel 4: no escurre.']) +
      boxH('Pruebas con tenedor y cuchara (niveles 3–7)', ['Goteo por los dientes del tenedor: el nivel 3 cae en hilo; el 4 se queda en un montículo.', 'Presión con el tenedor: en el nivel 6 la uña del pulgar se pone blanca al aplastar y el trozo no recupera su forma.', 'Inclinación de la cuchara: el nivel 4 cae en bloque con poca sacudida y no deja residuo pegado.']) +
      '<div class="note">Marco IDDSI 2019, © International Dysphagia Diet Standardisation Initiative, licencia CC BY-SA 4.0 (iddsi.org). La elección del nivel depende de la evaluación de la deglución de cada paciente.</div>';
  },
});

addTool({
  id: 'timpano', cat: 'ref', sec: RF_FO, ico: 'oido', car: ['orl', 'fono', 'medicina'], n: 'Timpanometría y reflejo estapedial', d: 'Curvas de Jerger y su interpretación',
  k: 'timpanometria impedanciometria jerger curva a b c as ad reflejo estapedial otitis efusion',
  render(b) {
    b.innerHTML = tbl(['Tipo', 'Curva', 'Sugiere'], [
      ['A', 'Pico a presión normal (≈ −100 a +50 daPa) y admitancia normal', 'Oído medio normal; también en hipoacusia sensorioneural.'],
      ['As', 'Pico normal pero bajo (admitancia reducida)', 'Rigidez de la cadena: otosclerosis, timpanoesclerosis.'],
      ['Ad', 'Pico muy alto', 'Disrupción de la cadena osicular o tímpano flácido o cicatricial.'],
      ['B', 'Plana, sin pico', 'Volumen normal: otitis media con efusión. Volumen alto: perforación o tubo permeable. Volumen bajo: tapón de cerumen o sonda ocluida.'],
      ['C', 'Pico desplazado a presión negativa (&lt; −100 daPa)', 'Disfunción de la trompa de Eustaquio; otitis en inicio o resolución.'],
    ]) + boxH('Valores orientativos', ['Volumen del conducto: ≈0,6–1,5 mL en adultos y 0,4–1,0 mL en niños.', 'Admitancia estática: ≈0,3–1,6 mmho (mL) en adultos.']) +
      boxH('Reflejo estapedial', ['Contracción del músculo del estribo (VII par) ante sonidos de ≈70–100 dB sobre el umbral.', 'Ausente con hipoacusia conductiva en el oído explorado (incluida la otosclerosis), con hipoacusia sensorioneural profunda o con lesión del facial proximal al nervio del estribo.', 'El decay (caída rápida del reflejo) orienta a lesión retrococlear.']) +
      '<div class="note">Clasificación de Jerger (1970). Interpreta junto con la otoscopía y la audiometría.</div>';
  },
});

addTool({
  id: 'lenguaje', cat: 'ref', sec: RF_FO, ico: 'bebe', car: ['fono', 'medicina', 'enfermeria'], n: 'Desarrollo del lenguaje', d: 'Hitos por edad y señales de alerta',
  k: 'desarrollo del lenguaje hitos balbuceo primeras palabras retraso señales de alerta tea',
  render(b) {
    b.innerHTML = tbl(['Edad', 'Hitos habituales'], [
      ['0–3 meses', 'Llanto diferenciado, sonrisa social, sonidos vocálicos (gorjeos); se calma con la voz.'], ['4–6 meses', 'Juego vocal y risas; se orienta hacia la fuente sonora.'],
      ['6–9 meses', 'Balbuceo silábico repetido (ba-ba, ma-ma) sin significado; responde a su nombre.'], ['9–12 meses', 'Gestos (señalar, decir adiós); comprende «no» y órdenes simples con gesto; primeras palabras hacia los 12 meses.'],
      ['12–18 meses', 'Vocabulario que crece de a poco; sigue órdenes simples sin gesto; señala partes del cuerpo.'], ['18–24 meses', 'Explosión de vocabulario (≥50 palabras); combina dos palabras hacia los 24 meses.'],
      ['2–3 años', 'Frases de 3–4 palabras, pronombres, preguntas «qué» y «dónde»; extraños entienden cerca de la mitad a tres cuartos de lo que dice.'],
      ['3–4 años', 'Oraciones completas; relata experiencias; casi todo su habla es inteligible.'], ['4–5 años', 'Narraciones con tiempos verbales variados; la mayoría de los fonemas. La /r/ vibrante puede consolidarse hasta los 6 años.'],
    ]) + boxH('Señales de alerta (derivar sin esperar)', ['Sin balbuceo ni gestos (señalar, decir adiós) a los 12 meses.', 'Ninguna palabra a los 16 meses.', 'No combina dos palabras de forma espontánea a los 24 meses.', 'Pérdida de lenguaje o de habilidades sociales a cualquier edad.']) +
      '<div class="note">Rangos orientativos: la variabilidad normal es amplia. Ante cualquier retraso, evalúa la audición (audiometría u otoemisiones o potenciales evocados) y considera trastornos del espectro autista. Señales de alerta según Filipek y cols., 2000.</div>';
  },
});

addTool({
  id: 'vozref', cat: 'ref', sec: RF_FO, ico: 'voz', car: ['fono', 'orl'], n: 'Voz: parámetros de referencia', d: 'F0, perturbación, tiempos de fonación y hábitos vocales',
  k: 'voz frecuencia fundamental f0 jitter shimmer acustica higiene vocal tmf',
  render(b) {
    b.innerHTML = tbl(['Parámetro', 'Referencia orientativa'], [
      ['F0 adulto hombre', '≈85–155 Hz (media ≈120 Hz)'], ['F0 adulta mujer', '≈165–255 Hz (media ≈210 Hz)'], ['F0 infantil', '≈250–300 Hz o más'],
      ['Jitter local', 'Umbral patológico habitual ≈1,04 %'], ['Shimmer local', 'Umbral patológico habitual ≈3,81 %'], ['Relación s/z', '≈1; &gt;1,4 sugiere alteración glótica'], ['TMF', 'Adultos sanos suelen superar 15 s; &lt;10 s se considera reducido'],
    ]) + boxH('Higiene vocal básica', ['Hidratación y humidificación del ambiente.', 'Evitar gritar, hablar en ambientes ruidosos y el carraspeo.', 'Pausas vocales en uso profesional; técnica respiratoria.', 'Tratar el reflujo, evitar el tabaco y el exceso de alcohol o cafeína.', 'Disfonía de más de 4 semanas (o antes si hay riesgo): evaluación laringoscópica.']) +
      '<div class="note">Los umbrales de perturbación dependen del programa (MDVP o Praat), de la vocal y del micrófono; compáralos con la norma del equipo que usas.</div>';
  },
});

addTool({
  id: 'retino', cat: 'ref', sec: RF_OF, ico: 'ojo', car: ['tm_oft', 'medicina'], n: 'Retinopatía diabética', d: 'Clasificación clínica internacional y conducta orientativa',
  k: 'retinopatia diabetica clasificacion internacional edema macular microaneurismas proliferativa 4-2-1 fondo de ojo',
  render(b) {
    b.innerHTML = tbl(['Nivel', 'Hallazgos', 'Conducta orientativa'], [
      ['Sin retinopatía', 'Sin alteraciones', 'Control anual'], ['No proliferativa leve', 'Solo microaneurismas', 'Control anual'],
      ['No proliferativa moderada', 'Más que microaneurismas, pero menos que la grave', 'Control en 6–12 meses con oftalmología'],
      ['No proliferativa grave', 'Regla 4-2-1: &gt;20 hemorragias en cada uno de 4 cuadrantes, arrosariamiento venoso en ≥2 cuadrantes o IRMA en ≥1 cuadrante', 'Derivación preferente'],
      ['Proliferativa', 'Neovasos o hemorragia vítrea o prerretiniana', 'Derivación urgente (panfotocoagulación o antiangiogénicos)'],
    ]) + boxH('Edema macular diabético', ['Engrosamiento o exudados en el polo posterior; se confirma con OCT.', 'Con compromiso central: derivación preferente para antiangiogénicos.', 'Puede aparecer en cualquier nivel de retinopatía.']) +
      '<div class="note">Clasificación de Wilkinson y cols., 2003 (AAO). En Chile (Guía Clínica GES Retinopatía Diabética, MINSAL): tamizaje anual con fondo de ojo (en DM2 desde el diagnóstico; en DM1 desde el 5.º año; en embarazo antes o en el 1.er trimestre), derivación a oftalmología ante sospecha (confirmación ≤90 días) y fotocoagulación láser o vitrectomía según plazos GES.</div>';
  },
});

addTool({
  id: 'ocular', cat: 'ref', sec: RF_OF, ico: 'ojo', car: ['tm_oft', 'medicina'], n: 'Valores oculares y Van Herick', d: 'PIO, paquimetría, biometría, pupila y ángulo camerular',
  k: 'presion intraocular pio paquimetria longitud axial queratometria van herick angulo camara anterior pupila excavacion papilar',
  render(b) {
    b.innerHTML = tbl(['Medida', 'Valor habitual en adultos'], [
      ['Presión intraocular', '10–21 mmHg'], ['Paquimetría central', '≈540 µm (córneas delgadas subestiman la PIO de Goldmann)'], ['Longitud axial', '≈23,5 mm (22–24,5); corta en hipermetropía, larga en miopía'],
      ['Queratometría media', '≈43–44 D'], ['Profundidad de cámara anterior', '≈3 mm'], ['Diámetro corneal horizontal', '≈11,5–12 mm (&lt;10 microcórnea; &gt;13 megalocórnea)'],
      ['Pupila', '2–4 mm con luz y 4–8 mm en oscuridad; anisocoria fisiológica &lt;1 mm'], ['Excavación papilar (E/P)', 'Habitualmente &lt;0,5; asimetría &gt;0,2 entre ojos es sospechosa'],
      ['Amplitud de acomodación mínima', '15 − 0,25 × edad (Hofstetter), en dioptrías'],
    ]) + '<div class="cat">Ángulo camerular (Van Herick)</div>' + tbl(['Grado', 'Cámara periférica vs. grosor corneal', 'Ángulo'], [
      ['4', '≥1 grosor corneal', 'Abierto'], ['3', '¼ a ½', 'Abierto; cierre improbable'], ['2', '¼', 'Estrecho; cierre posible'], ['1', '&lt;¼', 'Muy estrecho; cierre probable'], ['0', 'Contacto iris-córnea', 'Cerrado'],
    ]) + '<div class="note">Van Herick y cols., 1969: haz de hendidura a 60° en el limbo temporal. Con grado ≤2, confirmar con gonioscopía antes de dilatar.</div>';
  },
});

addTool({
  id: 'realim', cat: 'ref', sec: RF_NU, ico: 'alerta', car: ['nutri', 'medicina', 'enfermeria'], n: 'Síndrome de realimentación', d: 'Quién está en riesgo y cómo iniciar el soporte',
  k: 'sindrome de realimentacion refeeding hipofosfatemia tiamina nice desnutricion',
  render(b) {
    b.innerHTML = boxH('Riesgo alto (NICE): uno o más', ['IMC &lt;16 kg/m².', 'Pérdida de peso no intencionada &gt;15 % en 3–6 meses.', 'Ingesta escasa o nula por más de 10 días.', 'Potasio, fósforo o magnesio bajos antes de alimentar.']) +
      boxH('…o dos o más', ['IMC &lt;18,5 kg/m².', 'Pérdida de peso &gt;10 % en 3–6 meses.', 'Ingesta escasa o nula por más de 5 días.', 'Alcoholismo o fármacos como insulina, quimioterapia, antiácidos o diuréticos.']) +
      boxH('Cómo iniciar', ['Empezar con un máximo de 10 kcal/kg/día y subir en 4–7 días hasta la meta; 5 kcal/kg/día si IMC &lt;14 o ayuno &gt;15 días.', 'Tiamina 200–300 mg/día antes de empezar y los primeros 10 días, más complejo B y multivitamínico.', 'Aportar potasio (2–4 mmol/kg/día), fósforo (0,3–0,6 mmol/kg/día) y magnesio según niveles.', 'Controlar electrolitos, glicemia, balance hídrico y signos de insuficiencia cardíaca a diario los primeros días.']) +
      '<div class="note">NICE CG32 (2006). La hipofosfatemia es el sello del síndrome y puede causar arritmias, insuficiencia respiratoria y muerte.</div>';
  },
});

addTool({
  id: 'macros', cat: 'ref', sec: RF_NU, ico: 'manzana', car: ['nutri', 'medicina', 'enfermeria'], n: 'Energía, proteínas y agua', d: 'Kcal por nutriente y requerimientos por situación',
  k: 'kcal por gramo carbohidratos proteinas grasas alcohol requerimientos proteicos agua nitrogeno erc dialisis',
  render(b) {
    b.innerHTML = tbl(['Nutriente', 'Energía'], [['Carbohidratos', '4 kcal/g'], ['Proteínas', '4 kcal/g (1 g de N = 6,25 g de proteína)'], ['Grasas', '9 kcal/g'], ['Alcohol', '7 kcal/g'], ['Fibra fermentable', '≈2 kcal/g']]) +
      '<div class="cat">Proteínas (g/kg/día)</div>' + tbl(['Situación', 'Aporte'], [['Adulto sano', '0,8'], ['Adulto mayor', '1,0–1,2 (más si está enfermo)'], ['Hospitalizado', '1,2–1,5'], ['Paciente crítico', '1,2–2,0'],
        ['ERC 3–5 sin diálisis, estable', '0,55–0,6 (diabéticos 0,6–0,8)'], ['Hemodiálisis o diálisis peritoneal', '1,0–1,2'], ['Quemado grave', '1,5–2,0']]) +
      boxH('Agua', ['Adulto: ≈30–35 mL/kg/día, o 1 mL por kcal.', 'Niños: regla de Holliday-Segar (ver Calculadoras).', 'Aumentar con fiebre, diarrea, drenajes o calor; restringir en insuficiencia cardíaca, renal o hiponatremia.']) +
      '<div class="note">Referencias: ASPEN/SCCM 2016 (crítico), ESPEN geriatría 2019, KDOQI 2020 (enfermedad renal).</div>';
  },
});

addTool({
  id: 'gonio', cat: 'ref', sec: RF_KI, ico: 'movimiento', car: ['kine', 'medicina'], n: 'Goniometría: rangos normales', d: 'Rangos articulares activos de referencia',
  k: 'goniometria rango articular movilidad grados flexion extension abduccion rotacion aaos',
  render(b) {
    b.innerHTML = tbl(['Articulación', 'Movimiento', 'Grados'], [
      ['Hombro', 'Flexión / extensión', '180 / 60'], ['', 'Abducción', '180'], ['', 'Rotación interna / externa', '70 / 90'], ['Codo', 'Flexión', '150'], ['Antebrazo', 'Pronación / supinación', '80 / 80'],
      ['Muñeca', 'Flexión / extensión', '80 / 70'], ['', 'Desviación radial / cubital', '20 / 30'], ['Cadera', 'Flexión / extensión', '120 / 30'], ['', 'Abducción / aducción', '45 / 30'], ['', 'Rotación interna / externa', '45 / 45'],
      ['Rodilla', 'Flexión', '135'], ['Tobillo', 'Dorsiflexión / plantiflexión', '20 / 50'], ['Pie', 'Inversión / eversión', '35 / 15'],
      ['Columna cervical', 'Flexión / extensión', '45 / 45'], ['', 'Inclinación lateral / rotación', '45 / 60'],
    ]) + '<div class="note">Valores aproximados de la AAOS. Varían con la edad, el sexo y el método; compara siempre con el lado sano y registra si el rango es activo o pasivo.</div>';
  },
});

addTool({
  id: 'borg', cat: 'ref', sec: RF_KI, ico: 'pulmon', car: ['kine', 'medicina', 'enfermeria'], n: 'Escala de Borg', d: 'Esfuerzo percibido y disnea (CR10 y 6–20)',
  k: 'borg esfuerzo percibido disnea cr10 rpe 6-20 ejercicio rehabilitacion',
  render(b) {
    b.innerHTML = tbl(['CR10', 'Sensación'], [['0', 'Nada'], ['0,5', 'Muy, muy leve'], ['1', 'Muy leve'], ['2', 'Leve'], ['3', 'Moderada'], ['4', 'Algo intensa'], ['5–6', 'Intensa'], ['7–8', 'Muy intensa'], ['9', 'Muy, muy intensa'], ['10', 'Máxima']]) +
      '<div class="cat">Escala original 6–20</div>' + tbl(['Puntaje', 'Esfuerzo'], [['6', 'Ningún esfuerzo'], ['7–8', 'Extremadamente ligero'], ['9–10', 'Muy ligero'], ['11–12', 'Ligero'], ['13–14', 'Algo duro'], ['15–16', 'Duro'], ['17–18', 'Muy duro'], ['19', 'Extremadamente duro'], ['20', 'Máximo']]) +
      '<div class="note">Borg, 1982 y 1998. En rehabilitación cardiopulmonar suele buscarse un esfuerzo de 3–5 en CR10 (12–14 en la escala 6–20). Útil cuando la frecuencia cardíaca no es fiable (betabloqueadores, marcapasos).</div>';
  },
});

addTool({
  id: 'erupcion', cat: 'ref', sec: RF_OD, ico: 'diente', car: ['odonto', 'medicina', 'enfermeria'], n: 'Erupción dentaria y notación FDI', d: 'Cronología de erupción y numeración de dientes',
  k: 'erupcion dentaria cronologia dientes temporales permanentes fdi notacion numeracion',
  render(b) {
    b.innerHTML = '<div class="cat">Dientes temporales (meses)</div>' + tbl(['Diente', 'Superior', 'Inferior'], [['Incisivo central', '8–12', '6–10'], ['Incisivo lateral', '9–13', '10–16'], ['Canino', '16–22', '17–23'], ['Primer molar', '13–19', '14–18'], ['Segundo molar', '25–33', '23–31']]) +
      '<div class="cat">Dientes permanentes (años)</div>' + tbl(['Diente', 'Superior', 'Inferior'], [['Incisivo central', '7–8', '6–7'], ['Incisivo lateral', '8–9', '7–8'], ['Canino', '11–12', '9–10'], ['Primer premolar', '10–11', '10–12'], ['Segundo premolar', '10–12', '11–12'], ['Primer molar', '6–7', '6–7'], ['Segundo molar', '12–13', '11–13'], ['Tercer molar', '17–21', '17–21']]) +
      boxH('Notación FDI (dos dígitos)', ['Primer dígito, el cuadrante: permanentes 1 superior derecho, 2 superior izquierdo, 3 inferior izquierdo, 4 inferior derecho; temporales 5 a 8 en el mismo orden.', 'Segundo dígito, el diente desde la línea media: 1 incisivo central … 8 tercer molar (temporales hasta 5).', 'Ejemplos: 11 incisivo central superior derecho; 36 primer molar inferior izquierdo; 85 segundo molar temporal inferior derecho.']) +
      '<div class="note">Rangos de la American Dental Association. Variaciones de 6 a 12 meses suelen ser normales.</div>';
  },
});

addTool({
  id: 'endocard', cat: 'ref', sec: RF_OD, ico: 'corazon', car: ['odonto', 'medicina'], n: 'Profilaxis de endocarditis', d: 'Quién la necesita y esquemas antes de procedimientos dentales',
  k: 'profilaxis endocarditis infecciosa antibiotica amoxicilina procedimiento dental aha 2021 valvula protesica',
  render(b) {
    b.innerHTML = boxH('Indicada solo en', ['Válvula protésica o material protésico usado en reparación valvular.', 'Endocarditis infecciosa previa.', 'Cardiopatía congénita cianótica no reparada, o reparada con material protésico en los primeros 6 meses, o con defecto residual junto al material.', 'Trasplante cardíaco con valvulopatía.']) +
      boxH('Procedimientos', ['Los que manipulan la encía o la región periapical, o perforan la mucosa oral.', 'No se indica en anestesia por tejido sano, radiografías, ajuste de ortodoncia ni exfoliación de dientes temporales.']) +
      tbl(['Situación', 'Adulto', 'Niño'], [['Vía oral', 'Amoxicilina 2 g', '50 mg/kg'], ['Sin vía oral', 'Ampicilina 2 g IM o EV, o cefazolina o ceftriaxona 1 g IM o EV', '50 mg/kg'],
        ['Alergia a penicilina (oral)', 'Cefalexina 2 g*, azitromicina o claritromicina 500 mg, o doxiciclina 100 mg', '50 mg/kg; 15 mg/kg; doxiciclina &lt;45 kg 2,2 mg/kg'],
        ['Alergia sin vía oral', 'Cefazolina o ceftriaxona 1 g IM o EV*', '50 mg/kg']]) +
      '<div class="note">Dosis única 30–60 minutos antes del procedimiento (AHA 2021). *No usar cefalosporinas si hubo anafilaxia, angioedema o urticaria con penicilinas. La clindamicina ya no se recomienda.</div>';
  },
});

addTool({
  id: 'cateter', cat: 'ref', sec: RF_EN, ico: 'jeringa', car: ['enfermeria', 'medicina', 'obste'], n: 'Catéteres venosos periféricos', d: 'Calibre, color, flujo aproximado y usos',
  k: 'cateter venoso periferico calibre gauge color flujo branula abbocath vvp',
  render(b) {
    const sw = (c) => '<span class="swatch" style="background:' + c + '"></span>';
    b.innerHTML = tbl(['Calibre', 'Color', 'Flujo aprox.', 'Usos'], [
      ['14 G', sw('#f28c28') + 'Naranjo', '240–330 mL/min', 'Trauma, hemorragia masiva'], ['16 G', sw('#9aa0a6') + 'Gris', '180–220 mL/min', 'Cirugía mayor, reanimación'],
      ['18 G', sw('#2e9e4f') + 'Verde', '90–105 mL/min', 'Transfusión, cirugía, contraste'], ['20 G', sw('#e985b5') + 'Rosado', '55–65 mL/min', 'Uso general en adultos'],
      ['22 G', sw('#2f6fd0') + 'Azul', '30–36 mL/min', 'Venas frágiles, adultos mayores, pediatría'], ['24 G', sw('#f2d024') + 'Amarillo', '18–24 mL/min', 'Neonatos y lactantes'], ['26 G', sw('#7b4fb3') + 'Violeta', '≈13–15 mL/min', 'Neonatos'],
    ]) + boxH('Buenas prácticas (NTS HRT. IAAS E6)', ['Usa el menor calibre que cumpla el objetivo y una vena del antebrazo, evitando pliegues.', 'Limpieza de la piel con agua y jabón de clorhexidina y antiséptico a base de clorhexidina (o alcohol al 70 % según NAD. HRT. IAAS E4; en menores de 2 meses sin recomendación establecida de clorhexidina).', 'Curación con apósito transparente estéril semipermeable (recambio cada 7 días) o gasa estéril (cada 2 días; preferir gasa si hay sangrado, diaforesis o humedad), o de inmediato si está suelto, húmedo o manchado.', 'En el Hospital Regional de Talca (NTS HRT. IAAS E6): programa el cambio de vía venosa periférica y bajadas cada 96 horas o según necesidad (S.O.S.), manteniendo circuito cerrado y fecha vigente registrada en el sitio de punción.', 'Evalúa el sitio en cada turno ante signos de flebitis y retira el catéter apenas deje de ser necesario.']) +
      '<div class="note">Colores según norma ISO 10555-5 (los flujos varían según fabricante y longitud); lineamientos clínicos de instalación y mantención según Hospital Regional de Talca, Norma de Prevención de Infecciones del Torrente Sanguíneo (NTS HRT. IAAS E6) y Norma de Uso de Antisépticos y Desinfectantes (NAD. HRT. IAAS E4).</div>';
  },
});

addTool({
  id: 'flebitis', cat: 'ref', sec: RF_EN, ico: 'escudo', car: ['enfermeria'], n: 'Escala de flebitis (VIP)', d: 'Valoración del sitio de inserción venosa',
  k: 'flebitis vip jackson escala sitio de insercion via venosa periferica',
  render(b) {
    b.innerHTML = tbl(['Puntos', 'Signos', 'Conducta'], [
      ['0', 'Sitio sano', 'Sin flebitis: observar'], ['1', 'Uno: dolor leve cerca del sitio o eritema leve', 'Posible primer signo: observar'],
      ['2', 'Dos: dolor, eritema o edema', 'Flebitis inicial: retirar y reinstalar en otro sitio'], ['3', 'Dolor en el trayecto, eritema e induración', 'Flebitis media: retirar y considerar tratamiento'],
      ['4', 'Lo anterior más cordón venoso palpable', 'Flebitis avanzada o inicio de tromboflebitis: retirar y tratar'], ['5', 'Lo anterior más fiebre', 'Tromboflebitis avanzada: retirar, tratar y avisar al médico'],
    ]) + '<div class="note">Escala VIP (Visual Infusion Phlebitis) de Jackson, 1998. En el Hospital Regional de Talca (NTS HRT. IAAS E6), la flebitis se define y vigila por sensibilidad local, dolor, eritema, calor local, induración y cordón venoso palpable; evalúa en cada turno para retirar oportunamente.</div>';
  },
});

addTool({
  id: 'correctos', cat: 'ref', sec: RF_EN, ico: 'escudo', car: ['enfermeria', 'obste', 'medicina'], n: 'Administración segura de medicamentos', d: 'Los «correctos» y los fármacos de alto riesgo',
  k: 'correctos administracion de medicamentos seguridad paciente alto riesgo doble chequeo',
  render(b) {
    b.innerHTML = boxH('Verifica antes de administrar (HRT / MINSAL)', ['Paciente correcto (NIP.HRT.SDGC E2): verifica el Brazalete de Identificación (BI) obligatorio con nombre, apellidos y RUN/RUT (en recién nacidos: nombre y RUT de la madre, peso, talla, fecha y hora de nacimiento; en cirugía se agrega grupo sanguíneo, peso y talla). No administrar ningún medicamento ni componente sanguíneo sin brazalete.', 'Medicamento correcto y vigente: revisa nombre, presentación, fecha de vencimiento y sistema de dosis diaria de Farmacia.', 'Dosis correcta: recalcula dosis por peso cuando corresponda.', 'Vía correcta y velocidad correcta de administración.', 'Hora y frecuencia correctas (los 5 correctos de la técnica IV en NTS HRT. IAAS E6: paciente, hora, medicamento, dosis y vía).', 'Alergias preguntadas y registradas; educación al paciente y respeto de su derecho a rechazar.', 'Registro inmediato con hora y profesional; los errores de medicación, errores de dispensación (evento centinela) y RAM se notifican según PRVIC .HRT.UCSP E1.']) +
      boxH('Alto riesgo: doble chequeo independiente', ['Insulinas', 'Heparina y anticoagulantes', 'Potasio y electrolitos concentrados', 'Opioides y sedantes', 'Quimioterapia', 'Fármacos vasoactivos']) +
      '<div class="note">MINSAL, Resolución Exenta N° 1031/2012 (ámbito GCL 2.2); Hospital Regional de Talca: Norma de Identificación de Pacientes Hospitalizados (NIP.HRT.SDGC E2), Norma de Prevención de Infecciones del Torrente Sanguíneo (NTS HRT. IAAS E6, 5 correctos) y Programa de Vigilancia de Eventos Adversos (PRVIC .HRT.UCSP E1).</div>';
  },
});

addTool({
  id: 'leopold', cat: 'ref', sec: RF_OB, ico: 'gestacion', car: ['obste', 'medicina'], n: 'Altura uterina y maniobras de Leopold', d: 'Referencias del examen obstétrico abdominal',
  k: 'altura uterina mcdonald leopold maniobras situacion presentacion posicion examen obstetrico',
  render(b) {
    b.innerHTML = tbl(['Semanas', 'Fondo uterino'], [['12', 'Sobre la sínfisis del pubis'], ['16', 'Entre el pubis y el ombligo'], ['20', 'A nivel del ombligo'], ['24–36', 'Altura en cm ≈ semanas (± 2 cm)'], ['36', 'Cerca del apéndice xifoides'], ['38–40', 'Desciende por el encajamiento']]) +
      boxH('Maniobras de Leopold', ['1.ª: palpar el fondo uterino para identificar qué polo fetal lo ocupa (nalgas o cabeza).', '2.ª: palpar los flancos para ubicar el dorso fetal (posición).', '3.ª (Pawlik): tomar el polo que está sobre la pelvis (presentación) y ver si está móvil.', '4.ª: hacia la pelvis, con la paciente de espaldas, para estimar el encajamiento.']) +
      '<div class="note">Regla de McDonald, con cinta métrica desde el borde superior de la sínfisis, concordante con la Guía Perinatal MINSAL (2015). Una diferencia &gt;2–3 cm con la edad gestacional obliga a revisar la edad gestacional y realizar estudio ecográfico (restricción de crecimiento, macrosomía, alteración del líquido amniótico).</div>';
  },
});

/* ---------- escalas y guías extra: oftalmología y odontología ---------- */
addTool({
  id: 'shaffer', cat: 'scores', sec: 'Ojo', ico: 'ojo', car: ['tm_oft', 'medicina'], n: 'Gonioscopía de Shaffer', d: 'Amplitud del ángulo iridocorneal y riesgo de cierre',
  k: 'shaffer gonioscopia angulo iridocorneal glaucoma cierre angular',
  render: scoreTool({
    lbl: 'Shaffer',
    q: [G('Estructura más posterior visible y amplitud', [['Grado 4 · 35–45°: se ve el cuerpo ciliar; cierre imposible', 4], ['Grado 3 · 20–35°: se ve el espolón escleral; cierre improbable', 3],
      ['Grado 2 · ≈20°: se ve la malla trabecular; cierre posible', 2], ['Grado 1 · ≤10°: solo la línea de Schwalbe o la malla anterior; cierre probable', 1],
      ['Hendidura · sin contacto, pero no se distinguen estructuras', 0.5], ['Grado 0 · contacto iris-córnea: ángulo cerrado', 0]])],
    res: (s) => ({ big: s === 0.5 ? 'Hendidura' : 'Grado ' + s, unit: '', pill: s >= 3 ? ['ok', 'Ángulo abierto'] : s === 2 ? ['warn', 'Ángulo estrecho'] : ['bad', 'Riesgo alto de cierre angular'], sub: s <= 2 ? 'Evita la midriasis sin evaluación especializada; considera iridotomía láser según el oftalmólogo.' : '' }),
    note: 'Shaffer, 1960. Se gradúa cada cuadrante por separado con lente de gonioscopía, en penumbra y con haz corto.',
  }),
});

addTool({
  id: 'kwb', cat: 'scores', sec: 'Ojo', ico: 'ojo', car: ['tm_oft', 'medicina'], n: 'Retinopatía hipertensiva (Keith-Wagener-Barker)', d: 'Grado de los cambios del fondo de ojo por hipertensión',
  k: 'retinopatia hipertensiva keith wagener barker fondo de ojo cruces arteriovenosos papiledema',
  render: scoreTool({
    lbl: 'Keith-Wagener-Barker',
    q: [G('Hallazgos del fondo de ojo', [['Grado I · estrechamiento arteriolar generalizado leve', 1], ['Grado II · estrechamiento más marcado y focal, con cruces arteriovenosos patológicos', 2],
      ['Grado III · lo anterior más hemorragias en llama, exudados algodonosos y exudados duros', 3], ['Grado IV · lo anterior más edema de papila', 4]])],
    res: (s) => ({ big: 'Grado ' + ['', 'I', 'II', 'III', 'IV'][s], unit: '', pill: s <= 2 ? ['warn', 'Cambios crónicos'] : ['bad', 'Daño de órgano blanco agudo'], sub: s >= 3 ? 'Los grados III y IV sugieren emergencia hipertensiva (antes «hipertensión maligna»): evaluación urgente.' : '' }),
    note: 'Keith, Wagener y Barker, 1939. La clasificación de Wong y Mitchell (2004) la simplifica en leve, moderada y maligna.',
  }),
});

addTool({
  id: 'miller', cat: 'scores', sec: 'Periodonto', ico: 'diente', car: ['odonto'], n: 'Movilidad dentaria (Miller)', d: 'Grado de movilidad de un diente',
  k: 'movilidad dentaria miller periodontitis trauma oclusal',
  render: scoreTool({
    lbl: 'Movilidad de Miller',
    q: [G('Movilidad al presionar entre dos instrumentos', [['Grado 0 · fisiológica (≈0,1–0,2 mm)', 0], ['Grado I · horizontal de hasta 1 mm', 1], ['Grado II · horizontal de más de 1 mm', 2], ['Grado III · horizontal de más de 1 mm y vertical (se hunde en el alvéolo)', 3]])],
    res: (s) => ({ big: 'Grado ' + ['0', 'I', 'II', 'III'][s], unit: '', pill: s === 0 ? ['ok', 'Fisiológica'] : s === 1 ? ['warn', 'Aumentada leve'] : ['bad', 'Aumentada'], sub: s >= 2 ? 'Busca pérdida de inserción, trauma oclusal o patología periapical; el grado III empeora el pronóstico del diente.' : '' }),
    note: 'Miller, 1950. Usa los mangos de dos instrumentos metálicos, no los dedos.',
  }),
});

addTool({
  id: 'oclusion', cat: 'ref', sec: RF_OD, ico: 'diente', car: ['odonto'], n: 'Oclusión de Angle y furcaciones', d: 'Relación molar y lesiones de furcación (Glickman)',
  k: 'angle clase i ii iii oclusion relacion molar division glickman furcacion',
  render(b) {
    b.innerHTML = '<div class="cat">Clasificación de Angle (primeros molares permanentes)</div>' + tbl(['Clase', 'Relación'], [
      ['I · neutroclusión', 'La cúspide mesiovestibular del primer molar superior ocluye en el surco vestibular del primer molar inferior.'],
      ['II · distoclusión', 'El surco vestibular del molar inferior queda distal a esa cúspide. División 1: incisivos superiores proinclinados con resalte aumentado. División 2: incisivos centrales superiores retroinclinados.'],
      ['III · mesioclusión', 'El surco vestibular del molar inferior queda mesial a esa cúspide; suele asociarse a mordida cruzada anterior.'],
    ]) + '<div class="cat">Lesiones de furcación (Glickman)</div>' + tbl(['Grado', 'Hallazgo'], [
      ['I', 'Incipiente: la sonda entra en la concavidad de la furca sin penetrar en sentido horizontal.'], ['II', 'Pérdida ósea parcial: la sonda penetra en la furca pero no la atraviesa (fondo de saco).'],
      ['III', 'La sonda atraviesa la furca de lado a lado, cubierta por tejido blando.'], ['IV', 'La furca atraviesa y queda visible por recesión gingival.'],
    ]) + '<div class="note">Angle, 1899; Glickman, 1953. Explora las furcas con sonda de Nabers.</div>';
  },
});
