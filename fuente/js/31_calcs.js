/* ===================== CALCULADORAS ===================== */
const SEC_A = 'Antropometría y riñón', SEC_M = 'Medio interno', SEC_C = 'Cardiorrespiratorio', SEC_F = 'Fluidos y fármacos', SEC_O = 'Obstetricia', SEC_U = 'Utilidades';

addTool({
  id: 'imc', cat: 'calc', sec: SEC_A, ic: '⚖️', n: 'IMC y peso corporal', d: 'IMC (OMS), peso ideal y ajustado, superficie corporal', k: 'bmi indice masa obesidad mosteller devine',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('peso', 'Peso', 'kg', { p: 'peso' }) + fIn('talla', 'Talla', 'cm', { p: 'talla' }) + '</div>' + SEXO() + '<div id="out"></div>' +
      '<div class="note">En menores de 18 años el IMC se interpreta con percentiles por edad y sexo (OMS/CDC), no con estos cortes. El peso ajustado se usa para dosificar algunos fármacos en obesidad (p. ej., aminoglucósidos).</div>';
    bindLive(b, () => {
      const p = gv('peso'), t = gv('talla'), sx = gs('sexo');
      if (!pos(p, t)) return out(EMPTY());
      const m = t / 100, imc = p / (m * m);
      const cls = imc < 18.5 ? ['warn', 'Bajo peso'] : imc < 25 ? ['ok', 'Normopeso'] : imc < 30 ? ['warn', 'Sobrepeso'] : imc < 35 ? ['bad', 'Obesidad grado I'] : imc < 40 ? ['bad', 'Obesidad grado II'] : ['bad', 'Obesidad grado III'];
      const pi = (sx === 'F' ? 45.5 : 50) + 2.3 * (t / 2.54 - 60);
      out(resBox({
        lbl: 'Índice de masa corporal', big: nf(imc), unit: 'kg/m²', pill: cls,
        kv: [
          ['Rango de peso saludable', nf(18.5 * m * m, 0) + '–' + nf(24.9 * m * m, 0) + ' kg'],
          ['Peso ideal (Devine)', nf(pi) + ' kg'],
          ['Peso ajustado', p > pi * 1.2 ? nf(pi + 0.4 * (p - pi)) + ' kg' : 'no aplica'],
          ['Superficie corporal (Mosteller)', nf(Math.sqrt((t * p) / 3600), 2) + ' m²'],
        ],
      }));
    });
  },
});

addTool({
  id: 'tfg', cat: 'calc', sec: SEC_A, ic: '🫘', n: 'Función renal (TFG)', d: 'CKD-EPI 2021, Cockcroft-Gault, Schwartz y estadio KDIGO', k: 'filtrado glomerular creatinina aclaramiento erc renal',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('cr', 'Creatinina sérica', '', { ph: '0,9' }) + fSeg('cru', 'Unidad', [['mg', 'mg/dL'], ['um', 'µmol/L']], 'mg') + '</div>' +
      '<div class="row2">' + fIn('edad', 'Edad', 'años', { p: 'edad' }) + fIn('peso', 'Peso', 'kg', { p: 'peso' }) + '</div>' + fIn('talla', 'Talla (para Schwartz pediátrico)', 'cm', { p: 'talla' }) + SEXO() + '<div id="out"></div>' +
      '<div class="note">CKD-EPI 2021 no usa raza. Cockcroft-Gault estima aclaramiento de creatinina (mL/min) y es el que figura en muchas fichas técnicas para ajustar dosis. Ninguna fórmula es válida en insuficiencia renal aguda (creatinina inestable).</div>';
    bindLive(b, () => {
      let cr = gv('cr'); const age = gv('edad'), w = gv('peso'), h = gv('talla'), f = gs('sexo') === 'F';
      if (!pos(cr, age)) return out(EMPTY());
      if (gs('cru') === 'um') cr /= 88.4;
      const kv = [];
      let main = null;
      if (age >= 18) {
        const k = f ? 0.7 : 0.9, a = f ? -0.241 : -0.302;
        main = 142 * Math.pow(Math.min(cr / k, 1), a) * Math.pow(Math.max(cr / k, 1), -1.2) * Math.pow(0.9938, age) * (f ? 1.012 : 1);
        kv.push(['CKD-EPI 2021', nf(main, 0) + ' mL/min/1,73 m²']);
      }
      if (pos(w) && age >= 18) kv.push(['Cockcroft-Gault', nf(((140 - age) * w) / (72 * cr) * (f ? 0.85 : 1), 0) + ' mL/min']);
      if (age < 18 && pos(h)) { main = (0.413 * h) / cr; kv.push(['Schwartz (pediátrico)', nf(main, 0) + ' mL/min/1,73 m²']); }
      if (main == null) return out(EMPTY(age < 18 ? 'En menores de 18 años introduce la talla para Schwartz.' : undefined));
      const st = main >= 90 ? ['ok', 'G1 · normal o alta'] : main >= 60 ? ['ok', 'G2 · levemente disminuida'] : main >= 45 ? ['warn', 'G3a · leve-moderada'] : main >= 30 ? ['warn', 'G3b · moderada-grave'] : main >= 15 ? ['bad', 'G4 · gravemente disminuida'] : ['bad', 'G5 · fallo renal'];
      out(resBox({ lbl: 'Filtrado glomerular estimado', big: nf(main, 0), unit: 'mL/min/1,73 m²', pill: st, kv, sub: 'La categoría G de KDIGO requiere persistencia >3 meses y se completa con la albuminuria (A1 <30, A2 30–300, A3 >300 mg/g).' }));
    });
  },
});

function gasInterp(ph, pc, hc, cron) {
  const L = [];
  let prim, cls;
  const mAc = hc < 22, mAl = hc > 26, rAc = pc > 45, rAl = pc < 35;
  if (ph < 7.35) {
    cls = 'bad';
    prim = mAc && rAc ? 'Acidosis mixta (metabólica + respiratoria)' : mAc ? 'Acidosis metabólica' : rAc ? 'Acidosis respiratoria' : 'Acidemia sin causa clara (revisar datos)';
  } else if (ph > 7.45) {
    cls = 'warn';
    prim = mAl && rAl ? 'Alcalosis mixta (metabólica + respiratoria)' : mAl ? 'Alcalosis metabólica' : rAl ? 'Alcalosis respiratoria' : 'Alcalemia sin causa clara (revisar datos)';
  } else {
    cls = 'ok';
    if ((rAc && mAl) || (rAl && mAc)) { prim = 'pH normal con pCO2 y HCO3 alterados en sentidos opuestos: trastorno mixto'; cls = 'warn'; }
    else if (rAc || rAl || mAc || mAl) { prim = 'pH normal con una alteración aislada: probable trastorno mixto'; cls = 'warn'; }
    else prim = 'pH, pCO2 y HCO3 normales';
  }
  const rng = (e, t) => nf(e - t) + '–' + nf(e + t);
  if (prim === 'Acidosis metabólica') {
    const e = 1.5 * hc + 8;
    L.push('pCO2 esperada (Winter): ' + rng(e, 2) + ' mmHg');
    L.push(pc > e + 2 ? '→ pCO2 más alta de lo esperado: <b>acidosis respiratoria asociada</b>' : pc < e - 2 ? '→ pCO2 más baja de lo esperado: <b>alcalosis respiratoria asociada</b>' : '→ Compensación respiratoria adecuada');
  } else if (prim === 'Alcalosis metabólica') {
    const e = 0.7 * hc + 21;
    L.push('pCO2 esperada: ' + rng(e, 2) + ' mmHg');
    L.push(pc > e + 2 ? '→ pCO2 más alta: <b>acidosis respiratoria asociada</b>' : pc < e - 2 ? '→ pCO2 más baja: <b>alcalosis respiratoria asociada</b>' : '→ Compensación respiratoria adecuada');
  } else if (prim === 'Acidosis respiratoria') {
    const e = 24 + (cron ? 0.35 : 0.1) * (pc - 40);
    L.push('HCO3 esperado (' + (cron ? 'crónica' : 'aguda') + '): ' + rng(e, 2) + ' mEq/L');
    L.push(hc > e + 2 ? '→ HCO3 más alto: <b>alcalosis metabólica asociada</b>' : hc < e - 2 ? '→ HCO3 más bajo: <b>acidosis metabólica asociada</b>' : '→ Compensación metabólica adecuada');
  } else if (prim === 'Alcalosis respiratoria') {
    const e = 24 - (cron ? 0.4 : 0.2) * (40 - pc);
    L.push('HCO3 esperado (' + (cron ? 'crónica' : 'aguda') + '): ' + rng(e, 2) + ' mEq/L');
    L.push(hc > e + 2 ? '→ HCO3 más alto: <b>alcalosis metabólica asociada</b>' : hc < e - 2 ? '→ HCO3 más bajo: <b>acidosis metabólica asociada</b>' : '→ Compensación metabólica adecuada');
  }
  return { prim, cls, L };
}
addTool({
  id: 'gases', cat: 'calc', sec: SEC_M, ic: '🧪', n: 'Gasometría arterial', d: 'Trastorno primario, compensación, anion gap y delta/delta', k: 'acido base acidosis alcalosis winter brecha anionica gap',
  render(b) {
    b.innerHTML = '<div class="row3">' + fIn('ph', 'pH', '', { ph: '7,40' }) + fIn('pc', 'pCO2', 'mmHg', { ph: '40' }) + fIn('hc', 'HCO3', 'mEq/L', { ph: '24' }) + '</div>' +
      '<div class="row3">' + fIn('na', 'Na', 'mEq/L') + fIn('cl', 'Cl', 'mEq/L') + fIn('alb', 'Albúmina', 'g/dL') + '</div>' +
      fSeg('cron', 'Si es respiratorio, evolución', [['0', 'Aguda'], ['1', 'Crónica (>48 h)']], '0') + '<div id="out"></div>' +
      boxH('Causas frecuentes', ['<b>AG elevado</b> (GOLDMARK): glicoles, oxoprolina (paracetamol), L-lactato, D-lactato, metanol, aspirina, insuficiencia renal, cetoacidosis.', '<b>AG normal</b>: diarrea, acidosis tubular renal, fístulas, ureterosigmoidostomía, sobrecarga de SF 0,9%, acetazolamida.', '<b>Alcalosis metabólica</b>: vómitos/SNG, diuréticos, hiperaldosteronismo, posthipercapnia.']);
    bindLive(b, () => {
      const ph = gv('ph'), pc = gv('pc'), hc = gv('hc'), na = gv('na'), cl = gv('cl'), alb = gv('alb');
      if (!pos(ph, pc, hc)) return out(EMPTY('Introduce al menos pH, pCO2 y HCO3.'));
      const g = gasInterp(ph, pc, hc, gs('cron') === '1');
      const kv = [];
      const L = g.L.slice();
      if (pos(na, cl)) {
        const ag = na - cl - hc;
        const agc = pos(alb) ? ag + 2.5 * (4 - alb) : ag;
        kv.push(['Anion gap', nf(ag) + ' mEq/L']);
        if (pos(alb)) kv.push(['AG corregido por albúmina', nf(agc) + ' mEq/L']);
        if (agc > 12) {
          L.push('<b>Anion gap elevado</b>: acidosis metabólica con AG alto' + (hc >= 22 ? ' (aunque el HCO3 sea normal: buscar alcalosis metabólica asociada)' : ''));
          if (hc < 24) {
            const dd = (agc - 12) / (24 - hc);
            kv.push(['Delta/delta', nf(dd, 2)]);
            L.push(dd < 0.4 ? 'Δ/Δ <0,4: predomina acidosis hiperclorémica (AG normal)' : dd < 0.8 ? 'Δ/Δ 0,4–0,8: acidosis mixta AG alto + AG normal' : dd <= 2 ? 'Δ/Δ 0,8–2: acidosis con AG alto pura' : 'Δ/Δ >2: alcalosis metabólica asociada (o acidosis respiratoria crónica previa)');
          }
        } else if (hc < 22) L.push('Anion gap normal: acidosis hiperclorémica');
      }
      out(resBox({ lbl: 'Interpretación', big: '<span class="big2">' + g.prim + '</span>', pill: [g.cls, ph < 7.35 ? 'Acidemia' : ph > 7.45 ? 'Alcalemia' : 'pH normal'], kv, list: L }));
    });
  },
});

addTool({
  id: 'sodio', cat: 'calc', sec: SEC_M, ic: '🧂', n: 'Sodio: hipo e hipernatremia', d: 'Na corregido por glucosa, agua corporal, Adrogué-Madias, déficit de agua', k: 'natremia hiponatremia hipernatremia salino hipertonico 3% agua libre',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('na', 'Na sérico', 'mEq/L') + fIn('glu', 'Glucosa (opcional)', 'mg/dL') + '</div>' + fIn('peso', 'Peso', 'kg', { p: 'peso' }) +
      fSel('grp', 'Paciente (agua corporal total)', [['0.6', 'Niño / hombre <65 años (60%)'], ['0.5', 'Mujer <65 años (50%)'], ['0.5b', 'Hombre ≥65 años (50%)'], ['0.45', 'Mujer ≥65 años (45%)']], '0.6') +
      '<div class="row2">' + fSel('inf', 'Solución a infundir', [['513', 'NaCl 3% (513)'], ['154', 'NaCl 0,9% (154)'], ['130', 'Ringer lactato (130)'], ['77', 'NaCl 0,45% (77)'], ['0', 'Suero glucosado 5% (0)']], '154') + fIn('kinf', 'K añadido', 'mEq/L', { v: 0 }) + '</div>' +
      '<div id="out"></div>' +
      boxH('Recuerda', ['Hiponatremia crónica: no subir más de <b>8–10 mEq/L en 24 h</b> (6–8 si alto riesgo de desmielinización: alcoholismo, desnutrición, hipopotasemia, hepatopatía, Na ≤105).', 'Hiponatremia grave sintomática (convulsiones, coma): bolo de NaCl 3% 150 mL en 20 min (2 mL/kg en niños), repetible hasta 2–3 veces, buscando +4–6 mEq/L.', 'Hipernatremia crónica: bajar ≤10–12 mEq/L en 24 h.', 'Controlar natremia cada 2–4 h al inicio: las fórmulas no predicen la diuresis acuosa.']);
    bindLive(b, () => {
      const na = gv('na'), glu = gv('glu'), w = gv('peso'), ki = gv('kinf') || 0, ni = Number(gs('inf'));
      if (!pos(na)) return out(EMPTY());
      const kv = [];
      if (pos(glu) && glu > 100) {
        kv.push(['Na corregido (Katz, 1,6)', nf(na + 1.6 * (glu - 100) / 100) + ' mEq/L']);
        kv.push(['Na corregido (Hillier, 2,4)', nf(na + 2.4 * (glu - 100) / 100) + ' mEq/L']);
      }
      const pill = na < 125 ? ['bad', 'Hiponatremia grave'] : na < 130 ? ['warn', 'Hiponatremia moderada'] : na < 135 ? ['warn', 'Hiponatremia leve'] : na <= 145 ? ['ok', 'Normonatremia'] : na <= 160 ? ['warn', 'Hipernatremia'] : ['bad', 'Hipernatremia grave'];
      const L = [];
      if (pos(w)) {
        const act = w * parseFloat(gs('grp'));
        kv.push(['Agua corporal total', nf(act) + ' L']);
        const d = (ni + ki - na) / (act + 1);
        kv.push(['Cambio por 1 L de la solución', (d > 0 ? '+' : '') + nf(d, 2) + ' mEq/L']);
        if (na < 135 && d > 0) {
          const v8 = 8 / d;
          L.push('Para subir 8 mEq/L en 24 h: ~<b>' + nf(v8 * 1000, 0) + ' mL</b> (' + nf((v8 * 1000) / 24, 0) + ' mL/h)');
        }
        if (na > 145) {
          const def = act * (na / 140 - 1);
          kv.push(['Déficit de agua libre', nf(def, 1) + ' L']);
          if (d < 0) { const v = 10 / -d; L.push('Para bajar 10 mEq/L en 24 h con esta solución: ~<b>' + nf(v * 1000, 0) + ' mL</b> (' + nf((v * 1000) / 24, 0) + ' mL/h) + pérdidas en curso'); }
        }
      }
      out(resBox({ lbl: 'Sodio', big: nf(na), unit: 'mEq/L', pill, kv, list: L }));
    });
  },
});

addTool({
  id: 'calcio', cat: 'calc', sec: SEC_M, ic: '🦴', n: 'Calcio corregido', d: 'Corrección del calcio total por albúmina', k: 'hipocalcemia hipercalcemia albumina',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('ca', 'Calcio total', 'mg/dL') + fIn('alb', 'Albúmina', 'g/dL') + '</div><div id="out"></div><div class="note">Ca corregido = Ca + 0,8 × (4 − albúmina). Si hay alteraciones ácido-base, hipoalbuminemia grave o enfermedad crítica, mide el <b>calcio iónico</b> (normal 4,5–5,3 mg/dL; 1,12–1,32 mmol/L).</div>';
    bindLive(b, () => {
      const ca = gv('ca'), alb = gv('alb');
      if (!pos(ca, alb)) return out(EMPTY());
      const c = ca + 0.8 * (4 - alb);
      const p = c < 8.5 ? ['warn', 'Hipocalcemia'] : c <= 10.5 ? ['ok', 'Normal (8,5–10,5)'] : c < 12 ? ['warn', 'Hipercalcemia leve'] : c < 14 ? ['bad', 'Hipercalcemia moderada'] : ['bad', 'Hipercalcemia grave (crisis)'];
      out(resBox({ lbl: 'Calcio corregido', big: nf(c), unit: 'mg/dL', pill: p, kv: [['En mmol/L', nf(c / 4.008, 2)]] }));
    });
  },
});

addTool({
  id: 'osm', cat: 'calc', sec: SEC_M, ic: '💧', n: 'Osmolaridad y gap osmolar', d: 'Osmolaridad calculada, efectiva y brecha osmolar', k: 'osmolalidad tonicidad metanol etilenglicol',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('na', 'Na', 'mEq/L') + fIn('glu', 'Glucosa', 'mg/dL') + '</div><div class="row2">' + fIn('u', 'Urea o BUN', 'mg/dL') + fSeg('uu', 'Dato', [['bun', 'BUN'], ['urea', 'Urea']], 'bun') + '</div>' +
      fIn('om', 'Osmolalidad medida (opcional)', 'mOsm/kg') + '<div id="out"></div><div class="note">Osm = 2·Na + glucosa/18 + BUN/2,8 (urea/6). Normal 275–295. Gap osmolar >10 sugiere alcoholes tóxicos (metanol, etilenglicol), etanol, manitol o cetonas.</div>';
    bindLive(b, () => {
      const na = gv('na'), glu = gv('glu'), om = gv('om');
      let u = gv('u');
      if (!pos(na, glu)) return out(EMPTY());
      if (!isFinite(u)) u = 0;
      const bun = gs('uu') === 'urea' ? u / 2.14 : u;
      const osm = 2 * na + glu / 18 + bun / 2.8, ef = 2 * na + glu / 18;
      const kv = [['Osmolaridad efectiva (tonicidad)', nf(ef, 0) + ' mOsm/L']];
      if (pos(om)) kv.push(['Gap osmolar', nf(om - osm, 0) + (om - osm > 10 ? ' (elevado)' : '')]);
      const p = osm < 275 ? ['warn', 'Baja'] : osm <= 295 ? ['ok', 'Normal'] : osm < 320 ? ['warn', 'Elevada'] : ['bad', 'Muy elevada'];
      out(resBox({ lbl: 'Osmolaridad calculada', big: nf(osm, 0), unit: 'mOsm/L', pill: p, kv }));
    });
  },
});

addTool({
  id: 'pam', cat: 'calc', sec: SEC_C, ic: '🩸', n: 'PAM e índice de shock', d: 'Presión arterial media, presión de pulso e índice de shock', k: 'presion arterial media shock index hemorragia sepsis',
  render(b) {
    b.innerHTML = '<div class="row3">' + fIn('pas', 'PAS', 'mmHg') + fIn('pad', 'PAD', 'mmHg') + fIn('fc', 'FC', 'lpm') + '</div><div id="out"></div><div class="note">Objetivo habitual en el shock séptico: PAM ≥65 mmHg. Índice de shock = FC/PAS: normal 0,5–0,7; ≥0,9 alerta; ≥1 sugiere shock o hemorragia significativa.</div>';
    bindLive(b, () => {
      const s = gv('pas'), d = gv('pad'), fc = gv('fc');
      if (!pos(s, d)) return out(EMPTY());
      const pam = (s + 2 * d) / 3;
      const kv = [['Presión de pulso', nf(s - d, 0) + ' mmHg']];
      let pill = pam < 65 ? ['bad', 'PAM baja (<65)'] : pam > 110 ? ['warn', 'PAM elevada'] : ['ok', 'PAM adecuada'];
      if (pos(fc)) {
        const si = fc / s;
        kv.push(['Índice de shock', nf(si, 2) + (si >= 1 ? ' · elevado' : si >= 0.9 ? ' · alerta' : ' · normal')]);
        kv.push(['Índice de shock modificado (FC/PAM)', nf(fc / pam, 2)]);
        if (si >= 1) pill = ['bad', 'Índice de shock ≥1'];
      }
      out(resBox({ lbl: 'Presión arterial media', big: nf(pam, 0), unit: 'mmHg', pill, kv }));
    });
  },
});

addTool({
  id: 'qtc', cat: 'calc', sec: SEC_C, ic: '💓', n: 'QT corregido', d: 'Bazett, Fridericia, Framingham y Hodges', k: 'qtc electrocardiograma ecg torsades',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('qt', 'QT medido', 'ms') + fIn('fc', 'Frecuencia cardíaca', 'lpm') + '</div>' + SEXO() + '<div id="out"></div><div class="note">Mide el QT en DII o V5 (método de la tangente). Bazett sobrecorrige con FC >90 lpm y subcorrige con FC <60: usa Fridericia o Framingham en esos casos. QTc ≥500 ms o aumento >60 ms = alto riesgo de torsade de pointes: revisar fármacos, K y Mg.</div>';
    bindLive(b, () => {
      const qt = gv('qt'), fc = gv('fc'), f = gs('sexo') === 'F';
      if (!pos(qt, fc)) return out(EMPTY());
      const rr = 60 / fc;
      const baz = qt / Math.sqrt(rr), fri = qt / Math.cbrt(rr), fra = qt + 154 * (1 - rr), hod = qt + 1.75 * (fc - 60);
      const main = fc > 90 || fc < 60 ? fri : baz;
      const lim = f ? 460 : 450;
      const p = main >= 500 ? ['bad', 'Muy prolongado (≥500 ms)'] : main > lim ? ['warn', 'Prolongado (>' + lim + ' ms)'] : main < 350 ? ['warn', 'QT corto (<350 ms)'] : ['ok', 'Normal'];
      out(resBox({ lbl: 'QTc (' + (main === fri ? 'Fridericia' : 'Bazett') + ')', big: nf(main, 0), unit: 'ms', pill: p, kv: [['Bazett', nf(baz, 0) + ' ms'], ['Fridericia', nf(fri, 0) + ' ms'], ['Framingham', nf(fra, 0) + ' ms'], ['Hodges', nf(hod, 0) + ' ms'], ['Intervalo RR', nf(rr * 1000, 0) + ' ms']] }));
    });
  },
});

addTool({
  id: 'pafi', cat: 'calc', sec: SEC_C, ic: '🫁', n: 'PaFi y gradiente A-a', d: 'PaO2/FiO2 (Berlín), SaFi y gradiente alvéolo-arterial', k: 'pao2 fio2 sdra distres oxigenacion gradiente alveolo arterial safi',
  render(b) {
    b.innerHTML = '<div class="row2">' + fIn('pao2', 'PaO2', 'mmHg') + fIn('fio2', 'FiO2', '%', { v: 21 }) + '</div><div class="row2">' + fIn('paco2', 'PaCO2', 'mmHg', { v: 40 }) + fIn('edad', 'Edad', 'años', { p: 'edad' }) + '</div>' +
      '<div class="row2">' + fIn('patm', 'Presión barométrica', 'mmHg', { v: 760 }) + fIn('spo2', 'SpO2 (para SaFi)', '%') + '</div><div id="out"></div>' +
      '<div class="note">Presión barométrica aproximada: nivel del mar 760; 1000 m ≈ 674; 1500 m ≈ 634; 2240 m (Ciudad de México) ≈ 585; 2600 m (Bogotá) ≈ 560; 3650 m (La Paz) ≈ 495 mmHg. En altura la PaFi «normal» es menor (algunos la ajustan × Patm/760). SaFi solo es válida con SpO2 ≤97%.</div>';
    bindLive(b, () => {
      const pao2 = gv('pao2'), fio2 = gv('fio2') / 100, paco2 = gv('paco2'), age = gv('edad'), patm = gv('patm') || 760, spo2 = gv('spo2');
      if (!pos(pao2, fio2) || fio2 < 0.21 || fio2 > 1) return out(EMPTY('Introduce PaO2 y FiO2 (21–100%).'));
      const pf = pao2 / fio2;
      const p = pf > 300 ? ['ok', '>300 · sin criterio de SDRA'] : pf > 200 ? ['warn', '200–300 · SDRA leve*'] : pf > 100 ? ['bad', '100–200 · SDRA moderado*'] : ['bad', '≤100 · SDRA grave*'];
      const kv = [];
      if (pos(paco2)) {
        const pA = fio2 * (patm - 47) - paco2 / 0.8;
        kv.push(['PAO2 (alveolar)', nf(pA, 0) + ' mmHg']);
        kv.push(['Gradiente A-a', nf(pA - pao2, 0) + ' mmHg']);
        if (pos(age)) kv.push(['Gradiente esperado (edad/4 + 4)', '≤' + nf(age / 4 + 4, 0) + ' mmHg']);
      }
      if (pos(spo2) && spo2 <= 97) kv.push(['SaFi', nf(spo2 / fio2, 0) + ' (≈ PaFi 300 si 315; 200 si 235)']);
      out(resBox({ lbl: 'PaO2/FiO2', big: nf(pf, 0), pill: p, kv, sub: '*Berlín exige además inicio agudo, infiltrados bilaterales, origen no cardiogénico y PEEP ≥5 cmH2O.' }));
    });
  },
});

addTool({
  id: 'vent', cat: 'calc', sec: SEC_C, ic: '🌬️', n: 'Ventilación protectora', d: 'Peso predicho y volumen corriente 6–8 mL/kg', k: 'ventilacion mecanica volumen tidal corriente ardsnet peso predicho',
  render(b) {
    b.innerHTML = fIn('talla', 'Talla', 'cm', { p: 'talla' }) + SEXO() + '<div id="out"></div>' +
      boxH('Objetivos de ventilación protectora', ['Volumen corriente 6 mL/kg de peso predicho (4–8).', 'Presión meseta ≤30 cmH2O y driving pressure (meseta − PEEP) ≤15.', 'SpO2 88–95% / PaO2 55–80 mmHg; tolerar hipercapnia si pH ≥7,25.', 'PEEP según tabla PEEP/FiO2; prono ≥16 h/día si PaFi <150.']);
    bindLive(b, () => {
      const t = gv('talla');
      if (!pos(t)) return out(EMPTY());
      const pbw = (gs('sexo') === 'F' ? 45.5 : 50) + 0.91 * (t - 152.4);
      if (pbw <= 0) return out(EMPTY('Talla fuera de rango.'));
      out(resBox({ lbl: 'Peso corporal predicho', big: nf(pbw, 1), unit: 'kg', kv: [['VT 6 mL/kg', nf(pbw * 6, 0) + ' mL'], ['VT 7 mL/kg', nf(pbw * 7, 0) + ' mL'], ['VT 8 mL/kg', nf(pbw * 8, 0) + ' mL'], ['VT 4 mL/kg (mínimo)', nf(pbw * 4, 0) + ' mL']] }));
    });
  },
});

addTool({
  id: 'holliday', cat: 'calc', sec: SEC_F, ic: '🚰', n: 'Líquidos de mantenimiento', d: 'Holliday-Segar (regla 4-2-1)', k: 'holliday segar mantenimiento sueroterapia pediatria 4 2 1',
  render(b) {
    b.innerHTML = fIn('peso', 'Peso', 'kg', { p: 'peso' }) + '<div id="out"></div><div class="note">En pediatría hospitalaria se recomiendan soluciones isotónicas con glucosa (p. ej., NaCl 0,9% + glucosa 5%) para evitar hiponatremia. En adultos, 25–30 mL/kg/día suele bastar; ajustar en insuficiencia cardíaca o renal, SIADH y pérdidas activas.</div>';
    bindLive(b, () => {
      const w = gv('peso');
      if (!pos(w)) return out(EMPTY());
      const dia = w <= 10 ? 100 * w : w <= 20 ? 1000 + 50 * (w - 10) : 1500 + 20 * (w - 20);
      const h = w <= 10 ? 4 * w : w <= 20 ? 40 + 2 * (w - 10) : 60 + (w - 20);
      out(resBox({ lbl: 'Mantenimiento', big: nf(h, 0), unit: 'mL/h', kv: [['Total diario', nf(dia, 0) + ' mL/día'], ['Adulto 25–30 mL/kg/día', nf(25 * w, 0) + '–' + nf(30 * w, 0) + ' mL/día']] }));
    });
  },
});

const BURN_REG = [['Cabeza y cuello', 9, 18], ['Brazo izquierdo', 9, 9], ['Brazo derecho', 9, 9], ['Tronco anterior', 18, 18], ['Tronco posterior', 18, 18], ['Pierna izquierda', 18, 13.5], ['Pierna derecha', 18, 13.5], ['Periné', 1, 1]];
addTool({
  id: 'parkland', cat: 'calc', sec: SEC_F, ic: '🔥', n: 'Quemados (Parkland)', d: 'Reposición en 24 h y superficie quemada (regla de los 9)', k: 'quemadura parkland regla de los nueve scq resucitacion',
  render(b) {
    b.innerHTML = fIn('peso', 'Peso', 'kg', { p: 'peso' }) + fIn('scq', 'Superficie corporal quemada (2.º profundo y 3.er grado)', '%') + fIn('hrs', 'Horas desde la quemadura', 'h', { v: 0 }) +
      fSeg('pac', 'Paciente', [['a', 'Adulto'], ['n', 'Niño']], 'a') + '<div id="out"></div>' +
      '<div class="sel"><b>Regla de los 9 (toca para sumar regiones completas)</b><div id="reg"></div></div>' +
      '<div class="note">La palma del paciente (con dedos) ≈ 1% de su superficie. No contar quemaduras de 1.er grado. Indicado si SCQ ≥20% en adultos (≥10–15% en niños). Ajustar el ritmo según diuresis: 0,5 mL/kg/h en adultos y 1 mL/kg/h en niños <30 kg. En niños pequeños añadir mantenimiento con glucosa.</div>';
    const reg = b.querySelector('#reg');
    const on = BURN_REG.map(() => false);
    const drawReg = () => {
      const c = gs('pac') === 'n' ? 2 : 1;
      reg.innerHTML = BURN_REG.map((r, i) => '<div class="item' + (on[i] ? ' on' : '') + '" data-i="' + i + '"><div class="ck">✓</div><div class="tx">' + r[0] + '</div><div class="pt">' + nf(r[c]) + '%</div></div>').join('');
    };
    reg.onclick = (ev) => {
      const it = ev.target.closest('.item'); if (!it) return;
      const i = +it.dataset.i; on[i] = !on[i];
      const c = gs('pac') === 'n' ? 2 : 1;
      $('#scq').value = BURN_REG.reduce((s, r, j) => s + (on[j] ? r[c] : 0), 0);
      drawReg(); $('#scq').dispatchEvent(new Event('input', { bubbles: true }));
    };
    drawReg();
    bindLive(b, () => {
      drawReg();
      if (on.some(Boolean)) { const c = gs('pac') === 'n' ? 2 : 1; $('#scq').value = BURN_REG.reduce((s, r, j) => s + (on[j] ? r[c] : 0), 0); }
      const w = gv('peso'), s = Math.min(gv('scq'), 100), hrs = Math.max(0, gv('hrs') || 0), kid = gs('pac') === 'n';
      if (!pos(w, s)) return out(EMPTY());
      const tot = 4 * w * s, half = tot / 2;
      const r1 = hrs < 8 ? half / (8 - hrs) : 0;
      const mod = (kid ? 3 : 2) * w * s;
      out(resBox({
        lbl: 'Parkland (4 mL × kg × %SCQ)', big: nf(tot, 0), unit: 'mL en 24 h',
        kv: [
          ['Primeras 8 h (desde la quemadura)', nf(half, 0) + ' mL'],
          ['Ritmo hasta completar 8 h', hrs < 8 ? nf(r1, 0) + ' mL/h' : 'ya pasaron 8 h'],
          ['Siguientes 16 h', nf(half / 16, 0) + ' mL/h'],
          ['Fórmula modificada (' + (kid ? 3 : 2) + ' mL)', nf(mod, 0) + ' mL/24 h'],
          ['Diuresis objetivo', nf(w * (kid && w < 30 ? 1 : 0.5), 0) + ' mL/h'],
        ],
        sub: 'Cristaloide de elección: Ringer lactato.',
      }));
    });
  },
});

addTool({
  id: 'goteo', cat: 'calc', sec: SEC_F, ic: '💉', n: 'Goteo de sueros', d: 'mL/h y gotas por minuto (macro y microgotero)', k: 'goteo gotas minuto microgotas macrogotas suero velocidad infusion',
  render(b) {
    b.innerHTML = fIn('vol', 'Volumen a pasar', 'mL') + '<div class="row2">' + fIn('h', 'Horas', 'h') + fIn('min', 'Minutos', 'min', { v: 0 }) + '</div>' +
      fSel('fac', 'Equipo de infusión', [['20', 'Macrogotero · 20 gotas/mL'], ['15', 'Macrogotero · 15 gotas/mL'], ['10', 'Macrogotero · 10 gotas/mL'], ['60', 'Microgotero · 60 microgotas/mL']], '20') +
      '<div id="out"></div><div class="note">Con microgotero, microgotas/min = mL/h. Regla rápida con macrogotero de 20: gotas/min ≈ mL/h ÷ 3.</div>';
    bindLive(b, () => {
      const v = gv('vol'), t = (gv('h') || 0) * 60 + (gv('min') || 0), f = +gs('fac');
      if (!pos(v, t)) return out(EMPTY());
      const mlh = (v / t) * 60, gpm = (v * f) / t;
      out(resBox({ lbl: 'Velocidad', big: nf(gpm, 0), unit: f === 60 ? 'microgotas/min' : 'gotas/min', kv: [['Ritmo', nf(mlh, 1) + ' mL/h'], ['Una gota cada', nf(60 / gpm, 1) + ' s']] }));
    });
  },
});

const DRUGS = [
  ['', 'Personalizado', 'mcg/kg/min', '', '', ''],
  ['nora', 'Noradrenalina', 'mcg/kg/min', 4, 250, '0,05–0,5 mcg/kg/min (más en shock refractario)'],
  ['adre', 'Adrenalina', 'mcg/kg/min', 4, 250, '0,05–0,5 mcg/kg/min'],
  ['dopa', 'Dopamina', 'mcg/kg/min', 400, 250, '5–20 mcg/kg/min'],
  ['dobu', 'Dobutamina', 'mcg/kg/min', 250, 250, '2,5–20 mcg/kg/min'],
  ['ntg', 'Nitroglicerina', 'mcg/min', 50, 250, '5–200 mcg/min'],
  ['mida', 'Midazolam', 'mg/kg/h', 50, 100, '0,02–0,1 mg/kg/h'],
  ['fent', 'Fentanilo', 'mcg/kg/h', 1, 100, '0,5–2 mcg/kg/h (cantidad en mg)'],
  ['prop', 'Propofol 1%', 'mcg/kg/min', 1000, 100, '5–50 mcg/kg/min (puro: 10 mg/mL)'],
  ['insu', 'Insulina regular', 'U/kg/h', 100, 100, '0,1 U/kg/h en cetoacidosis'],
  ['hep', 'Heparina no fraccionada', 'U/kg/h', 25000, 250, '18 U/kg/h tras bolo de 80 U/kg (ajustar por TTPa)'],
  ['amio', 'Amiodarona', 'mg/min', 900, 500, '1 mg/min 6 h, luego 0,5 mg/min 18 h'],
];
const DUNITS = ['mcg/kg/min', 'mcg/kg/h', 'mcg/min', 'mg/kg/h', 'mg/h', 'mg/min', 'U/kg/h', 'U/h'];
function doseToPerH(d, u, w) { // devuelve mg/h o U/h
  switch (u) {
    case 'mcg/kg/min': return (d * w * 60) / 1000;
    case 'mcg/kg/h': return (d * w) / 1000;
    case 'mcg/min': return (d * 60) / 1000;
    case 'mg/kg/h': return d * w;
    case 'mg/h': return d;
    case 'mg/min': return d * 60;
    case 'U/kg/h': return d * w;
    default: return d;
  }
}
addTool({
  id: 'infus', cat: 'calc', sec: SEC_F, ic: '⏱️', n: 'Infusiones continuas', d: 'Dosis ↔ mL/h para vasoactivos, sedación, insulina, heparina', k: 'bomba infusion noradrenalina dopamina dobutamina mcg kg min ml h vasoactivos',
  render(b) {
    b.innerHTML = fSel('drug', 'Fármaco (dilución de ejemplo, ajústala a la tuya)', DRUGS.map((d) => [d[0], d[1]]), '') +
      '<div class="row2">' + fIn('amt', 'Cantidad de fármaco', '<span id="au">mg</span>') + fIn('vol', 'Volumen total', 'mL') + '</div>' +
      fIn('peso', 'Peso', 'kg', { p: 'peso' }) + fSel('unit', 'Unidad de dosis', DUNITS.map((u) => [u, u]), 'mcg/kg/min') +
      fSeg('mode', 'Calcular', [['d', 'Dosis → mL/h'], ['r', 'mL/h → dosis']], 'd') +
      '<div class="row2">' + fIn('dose', 'Dosis', '') + fIn('rate', 'Ritmo', 'mL/h') + '</div><div id="rng" class="note"></div><div id="out"></div>';
    $('#drug').onchange = () => {
      const d = DRUGS.find((x) => x[0] === gs('drug'));
      if (d && d[0]) { $('#amt').value = d[3]; $('#vol').value = d[4]; $('#unit').value = d[2]; }
      $('#rng').innerHTML = d && d[5] ? 'Rango habitual orientativo: <b>' + d[5] + '</b>' : '';
    };
    bindLive(b, () => {
      const u = gs('unit'), isU = u.startsWith('U');
      $('#au').textContent = isU ? 'U' : 'mg';
      const md = gs('mode');
      $('#dose').disabled = md === 'r'; $('#rate').disabled = md === 'd';
      const amt = gv('amt'), vol = gv('vol'), w = gv('peso');
      if (!pos(amt, vol)) return out(EMPTY('Introduce la cantidad de fármaco y el volumen.'));
      if (u.includes('/kg/') && !pos(w)) return out(EMPTY('Esta unidad necesita el peso.'));
      const c = amt / vol;
      const cTxt = isU ? nf(c, 2) + ' U/mL' : nf(c * 1000, 1) + ' mcg/mL (' + nf(c, 3) + ' mg/mL)';
      if (md === 'd') {
        const d = gv('dose');
        if (!pos(d)) return out(resBox({ lbl: 'Concentración', big: cTxt }));
        const mlh = doseToPerH(d, u, w) / c;
        $('#rate').value = Math.round(mlh * 10) / 10;
        out(resBox({ lbl: 'Ritmo de infusión', big: nf(mlh, 1), unit: 'mL/h', kv: [['Concentración', cTxt], ['Equivale a', nf(doseToPerH(d, u, w), 3) + (isU ? ' U/h' : ' mg/h')]] }));
      } else {
        const r = gv('rate');
        if (!pos(r)) return out(resBox({ lbl: 'Concentración', big: cTxt }));
        const perH = r * c, one = doseToPerH(1, u, w);
        const d = perH / one;
        $('#dose').value = Math.round(d * 1000) / 1000;
        out(resBox({ lbl: 'Dosis administrada', big: nf(d, 3), unit: u, kv: [['Concentración', cTxt], ['Equivale a', nf(perH, 3) + (isU ? ' U/h' : ' mg/h')]] }));
      }
    });
  },
});

const PEDS = [
  ['', 'Personalizado', '', '', '', '', ''],
  ['para', 'Paracetamol', 15, 1000, 'cada 6 h (máx. 75 mg/kg/día; 4 g/día)', 24, 'Jarabe 120 mg/5 mL = 24 mg/mL · 160 mg/5 mL = 32 · gotas 100 mg/mL'],
  ['ibu', 'Ibuprofeno', 10, 400, 'cada 8 h (máx. 40 mg/kg/día); >6 meses', 20, 'Suspensión 100 mg/5 mL = 20 mg/mL · 200 mg/5 mL = 40'],
  ['amox', 'Amoxicilina (dosis alta)', 45, 2000, 'cada 12 h (90 mg/kg/día): OMA, neumonía', 100, 'Suspensión 250 mg/5 mL = 50 mg/mL · 500 mg/5 mL = 100'],
  ['dexa', 'Dexametasona (laringitis/crup)', 0.6, 16, 'dosis única (0,15–0,6 mg/kg)', 4, 'Ampolla 4 mg/mL (puede darse por boca)'],
  ['pred', 'Prednisolona (crisis asmática)', 1, 40, 'cada 24 h, 3–5 días (1–2 mg/kg/día)', 3, 'Solución 15 mg/5 mL = 3 mg/mL · 20 mg/5 mL = 4'],
  ['onda', 'Ondansetrón', 0.15, 4, 'dosis única (vómitos en gastroenteritis)', 0.8, 'Solución 4 mg/5 mL = 0,8 mg/mL · ampolla 2 mg/mL'],
];
addTool({
  id: 'pedi', cat: 'calc', sec: SEC_F, ic: '🧒', n: 'Dosis pediátrica por peso', d: 'mg/kg → mg y mL según presentación, con dosis máxima', k: 'pediatria dosis paracetamol ibuprofeno amoxicilina jarabe suspension mg kg',
  render(b) {
    b.innerHTML = fSel('drug', 'Fármaco', PEDS.map((d) => [d[0], d[1]]), '') + fIn('peso', 'Peso del niño', 'kg', { p: 'peso' }) +
      '<div class="row2">' + fIn('mgkg', 'Dosis', 'mg/kg/dosis') + fIn('max', 'Dosis máxima', 'mg/dosis') + '</div>' + fIn('conc', 'Concentración de la presentación', 'mg/mL') +
      '<div id="pinfo" class="note"></div><div id="out"></div>';
    $('#drug').onchange = () => {
      const d = PEDS.find((x) => x[0] === gs('drug'));
      if (d && d[0]) { $('#mgkg').value = d[2]; $('#max').value = d[3]; $('#conc').value = d[5]; }
      $('#pinfo').innerHTML = d && d[0] ? '<b>' + d[1] + ':</b> ' + d[2] + ' mg/kg ' + d[4] + '. Presentaciones habituales: ' + d[6] + '. Comprueba la concentración del envase.' : '';
    };
    bindLive(b, () => {
      const w = gv('peso'), mk = gv('mgkg'), mx = gv('max'), c = gv('conc');
      if (!pos(w, mk)) return out(EMPTY());
      let mg = w * mk; const capped = pos(mx) && mg > mx;
      if (capped) mg = mx;
      const kv = [['Cálculo', nf(w) + ' kg × ' + nf(mk, 2) + ' mg/kg = ' + nf(w * mk, 1) + ' mg']];
      if (capped) kv.push(['Limitada a dosis máxima', nf(mx) + ' mg']);
      out(resBox({ lbl: 'Dosis', big: nf(mg, 1), unit: 'mg', pill: capped ? ['warn', 'Dosis máxima alcanzada'] : null, sub: pos(c) ? 'Volumen: <b>' + nf(mg / c, 1) + ' mL</b> (' + nf(c, 2) + ' mg/mL)' : 'Añade la concentración para obtener los mL.', kv }));
    });
  },
});

addTool({
  id: 'cortico', cat: 'calc', sec: SEC_F, ic: '💊', n: 'Equivalencias de corticoides', d: 'Dosis equivalentes entre glucocorticoides', k: 'corticoides prednisona dexametasona hidrocortisona metilprednisolona equivalencia',
  render(b) {
    const C = [['hc', 'Hidrocortisona', 20, '1', '1', 'Corta (8–12 h)'], ['pdn', 'Prednisona', 5, '4', '0,8', 'Intermedia (12–36 h)'], ['pdl', 'Prednisolona', 5, '4', '0,8', 'Intermedia (12–36 h)'], ['mp', 'Metilprednisolona', 4, '5', '0,5', 'Intermedia (12–36 h)'], ['dfz', 'Deflazacort', 6, '≈4', '—', 'Intermedia'], ['dx', 'Dexametasona', 0.75, '25–30', '0', 'Larga (36–72 h)'], ['bm', 'Betametasona', 0.6, '25–30', '0', 'Larga (36–72 h)']];
    b.innerHTML = fSel('cd', 'Corticoide de partida', C.map((c) => [c[0], c[1]]), 'pdn') + fIn('dose', 'Dosis', 'mg') + '<div id="out"></div>' +
      tbl(['Fármaco', 'Dosis eq.', 'Potencia gluco', 'Mineralo', 'Duración'], C.map((c) => [c[1], String(c[2]).replace('.', ',') + ' mg', c[3], c[4], c[5]])) +
      '<div class="note">Equivalencias antiinflamatorias aproximadas. La hidrocortisona es de elección en la insuficiencia suprarrenal (actividad mineralocorticoide); la fludrocortisona se usa como mineralocorticoide puro.</div>';
    bindLive(b, () => {
      const d = gv('dose'); const s = C.find((c) => c[0] === gs('cd'));
      if (!pos(d)) return out(EMPTY());
      const k = d / s[2];
      out(resBox({ lbl: nf(d, 2) + ' mg de ' + s[1].toLowerCase() + ' equivalen a', kv: C.filter((c) => c !== s).map((c) => [c[1], nf(k * c[2], 2) + ' mg']) }));
    });
  },
});

function parseD(s) { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
const DAY = 864e5;
const fmtD = (d) => d.toLocaleDateString('es', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
addTool({
  id: 'eg', cat: 'calc', sec: SEC_O, ic: '🤰', n: 'Edad gestacional y FPP', d: 'Por FUR (Naegele) o por ecografía', k: 'embarazo fur fpp fecha probable de parto semanas gestacion naegele ecografia',
  render(b) {
    b.innerHTML = fSeg('m', 'Método', [['fur', 'Por FUR'], ['eco', 'Por ecografía']], 'fur') + fDate('fur', 'Fecha de última regla (FUR)') +
      '<div id="ecoF" class="hidden">' + fDate('feco', 'Fecha de la ecografía') + '<div class="row2">' + fIn('esem', 'EG en la ecografía', 'sem') + fIn('edia', '+ días', 'd', { v: 0 }) + '</div></div>' +
      fDate('ref', 'Fecha de referencia (vacío = hoy)') + '<div id="out"></div><div class="note">FPP = FUR + 280 días (regla de Naegele). Si la ecografía del 1.er trimestre (LCN) discrepa más de 5–7 días de la FUR, se fecha por ecografía.</div>';
    bindLive(b, () => {
      const eco = gs('m') === 'eco';
      $('#ecoF').classList.toggle('hidden', !eco);
      $('#fur').closest('.f').classList.toggle('hidden', eco);
      const ref = parseD(gs('ref')) || new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
      let fur;
      if (eco) {
        const fe = parseD(gs('feco')), s = gv('esem'), d = gv('edia') || 0;
        if (!fe || !okN(s)) return out(EMPTY());
        fur = new Date(fe.getTime() - Math.round((s * 7 + d)) * DAY);
      } else {
        fur = parseD(gs('fur'));
        if (!fur) return out(EMPTY());
      }
      const days = Math.round((ref - fur) / DAY);
      if (days < 0) return out(EMPTY('La fecha de referencia es anterior a la FUR.'));
      const w = Math.floor(days / 7), d = days % 7;
      const fpp = new Date(fur.getTime() + 280 * DAY);
      const tri = w < 14 ? '1.er trimestre' : w < 28 ? '2.º trimestre' : '3.er trimestre';
      const p = w >= 42 ? ['bad', 'Postérmino (≥42 sem)'] : w >= 37 ? ['ok', 'A término'] : w >= 22 ? ['warn', 'Pretérmino si naciera'] : ['info', tri];
      out(resBox({ lbl: 'Edad gestacional', big: w + ' sem + ' + d + ' d', pill: p, kv: [['Fecha probable de parto', fmtD(fpp)], ['Trimestre', tri], (() => { const r = Math.round((fpp - ref) / DAY); return r >= 0 ? ['Días hasta la FPP', nf(r, 0)] : ['FPP superada hace', nf(-r, 0) + ' días']; })(), ['FUR' + (eco ? ' (corregida)' : ''), fmtD(fur)]] }));
    });
  },
});

const CONV = [
  ['Glucosa', 'mg/dL', 'mmol/L', (x) => x / 18.016, (y) => y * 18.016],
  ['Creatinina', 'mg/dL', 'µmol/L', (x) => x * 88.4, (y) => y / 88.4],
  ['Urea → BUN', 'urea mg/dL', 'BUN mg/dL', (x) => x / 2.14, (y) => y * 2.14],
  ['Urea', 'mg/dL', 'mmol/L', (x) => x / 6.006, (y) => y * 6.006],
  ['Colesterol (total, LDL, HDL)', 'mg/dL', 'mmol/L', (x) => x / 38.67, (y) => y * 38.67],
  ['Triglicéridos', 'mg/dL', 'mmol/L', (x) => x / 88.57, (y) => y * 88.57],
  ['Calcio', 'mg/dL', 'mmol/L', (x) => x / 4.008, (y) => y * 4.008],
  ['Magnesio', 'mg/dL', 'mmol/L', (x) => x / 2.431, (y) => y * 2.431],
  ['Fósforo', 'mg/dL', 'mmol/L', (x) => x / 3.097, (y) => y * 3.097],
  ['Bilirrubina', 'mg/dL', 'µmol/L', (x) => x * 17.1, (y) => y / 17.1],
  ['Hemoglobina', 'g/dL', 'g/L', (x) => x * 10, (y) => y / 10],
  ['Temperatura', '°C', '°F', (x) => x * 1.8 + 32, (y) => (y - 32) / 1.8],
  ['Peso', 'kg', 'lb', (x) => x * 2.2046, (y) => y / 2.2046],
  ['Longitud', 'cm', 'pulgadas', (x) => x / 2.54, (y) => y * 2.54],
  ['Presión', 'mmHg', 'kPa', (x) => x / 7.5006, (y) => y * 7.5006],
  ['Presión', 'cmH2O', 'mmHg', (x) => x / 1.3595, (y) => y * 1.3595],
];
addTool({
  id: 'conv', cat: 'calc', sec: SEC_U, ic: '🔁', n: 'Conversor de unidades', d: 'mg/dL ↔ mmol/L, °C ↔ °F, kg ↔ lb y más', k: 'unidades conversion mmol mg dl glucosa creatinina temperatura',
  render(b) {
    b.innerHTML = fSel('cv', 'Magnitud', CONV.map((c, i) => [i, c[0] + ' (' + c[1] + ' ↔ ' + c[2] + ')']), 0) +
      '<div class="row2"><div class="f"><label id="la"></label><div class="in"><input id="ca" type="number" inputmode="decimal" step="any"></div></div><div class="f"><label id="lb"></label><div class="in"><input id="cb" type="number" inputmode="decimal" step="any"></div></div></div>' +
      '<div class="note">Escribe en cualquiera de las dos casillas.</div>';
    const lbl = () => { const c = CONV[+gs('cv')]; $('#la').textContent = c[1]; $('#lb').textContent = c[2]; };
    const r4 = (x) => Math.round(x * 1000) / 1000;
    $('#cv').onchange = () => { lbl(); $('#ca').dispatchEvent(new Event('input')); };
    $('#ca').oninput = () => { const x = gv('ca'); $('#cb').value = okN(x) ? r4(CONV[+gs('cv')][3](x)) : ''; };
    $('#cb').oninput = () => { const y = gv('cb'); $('#ca').value = okN(y) ? r4(CONV[+gs('cv')][4](y)) : ''; };
    lbl();
  },
});
