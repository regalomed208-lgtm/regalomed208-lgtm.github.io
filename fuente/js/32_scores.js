/* ===================== ESCALAS CLÍNICAS ===================== */
const SC_N = 'Neurología', SC_U = 'Urgencias y sepsis', SC_R = 'Respiratorio y TEP', SC_C = 'Cardiovascular', SC_D = 'Digestivo', SC_I = 'Infecciones', SC_O = 'Obstetricia y neonatología';
const G = (g, o, d) => ({ g, o, d });

addTool({
  id: 'gcs', cat: 'scores', sec: SC_N, ic: '', n: 'Glasgow (GCS y GCS-P)', d: 'Nivel de consciencia + reactividad pupilar', k: 'glasgow coma conciencia trauma craneoencefalico tec gcs-p',
  render: scoreTool({
    lbl: 'Glasgow',
    q: [
      G('Apertura ocular (O)', [['Espontánea', 4], ['A la voz', 3], ['Al dolor (presión)', 2], ['Ninguna', 1]]),
      G('Respuesta verbal (V)', [['Orientada', 5], ['Confusa', 4], ['Palabras inapropiadas', 3], ['Sonidos incomprensibles', 2], ['Ninguna', 1]]),
      G('Respuesta motora (M)', [['Obedece órdenes', 6], ['Localiza el dolor', 5], ['Retirada (flexión normal)', 4], ['Flexión anormal (decorticación)', 3], ['Extensión (descerebración)', 2], ['Ninguna', 1]]),
      G('Reactividad pupilar (para GCS-P)', [['Ambas pupilas reactivas', 0], ['Una pupila no reactiva', -1], ['Ambas no reactivas', -2]], 0),
    ],
    res(s, st) {
      const gcs = st.pts[0] + st.pts[1] + st.pts[2];
      const p = gcs >= 13 ? ['ok', 'Leve (13–15)'] : gcs >= 9 ? ['warn', 'Moderado (9–12)'] : ['bad', 'Grave (≤8): proteger la vía aérea'];
      return { big: gcs, unit: '/ 15', pill: p, kv: [['Fórmula', 'O' + st.pts[0] + ' V' + st.pts[1] + ' M' + st.pts[2]], ['GCS-P (GCS − pupilas)', nf(s, 0)]] };
    },
    note: 'Registra siempre los componentes por separado (p. ej., O3 V4 M6). Si el paciente está intubado, la verbal se anota «VT». GCS-P = GCS − número de pupilas arreactivas (rango 1–15).',
  }),
});

const NIH = [
  ['1a. Nivel de consciencia', ['Alerta', 'Somnoliento (despierta con estímulo leve)', 'Obnubilado (requiere estímulos repetidos o dolorosos)', 'Coma / solo reflejos']],
  ['1b. Preguntas (mes y edad)', ['Ambas correctas', 'Una correcta', 'Ninguna correcta']],
  ['1c. Órdenes (abrir/cerrar ojos, apretar mano)', ['Realiza ambas', 'Realiza una', 'Ninguna']],
  ['2. Mirada conjugada', ['Normal', 'Parálisis parcial', 'Desviación forzada']],
  ['3. Campos visuales', ['Normal', 'Hemianopsia parcial', 'Hemianopsia completa', 'Ceguera bilateral']],
  ['4. Parálisis facial', ['Normal', 'Leve (asimetría)', 'Parcial (parálisis inferior total)', 'Completa (superior e inferior)']],
  ['5a. Motor brazo izquierdo', ['Sin caída (10 s)', 'Cae sin tocar la cama', 'Esfuerzo contra gravedad', 'Sin esfuerzo contra gravedad', 'Ningún movimiento']],
  ['5b. Motor brazo derecho', ['Sin caída (10 s)', 'Cae sin tocar la cama', 'Esfuerzo contra gravedad', 'Sin esfuerzo contra gravedad', 'Ningún movimiento']],
  ['6a. Motor pierna izquierda', ['Sin caída (5 s)', 'Cae sin tocar la cama', 'Esfuerzo contra gravedad', 'Sin esfuerzo contra gravedad', 'Ningún movimiento']],
  ['6b. Motor pierna derecha', ['Sin caída (5 s)', 'Cae sin tocar la cama', 'Esfuerzo contra gravedad', 'Sin esfuerzo contra gravedad', 'Ningún movimiento']],
  ['7. Ataxia de miembros', ['Ausente', 'En un miembro', 'En dos miembros']],
  ['8. Sensibilidad', ['Normal', 'Hipoestesia leve-moderada', 'Anestesia grave o total']],
  ['9. Lenguaje', ['Normal', 'Afasia leve-moderada', 'Afasia grave', 'Mutismo / afasia global']],
  ['10. Disartria', ['Normal', 'Leve-moderada', 'Grave / anartria']],
  ['11. Extinción / inatención', ['Normal', 'En una modalidad', 'En más de una modalidad']],
];
addTool({
  id: 'nihss', cat: 'scores', sec: SC_N, ic: '', n: 'NIHSS (ACV / ictus)', d: 'Gravedad del ACV isquémico en código ACV / ictus', k: 'ictus acv stroke nihss trombolisis codigo ictus ges',
  render: scoreTool({
    lbl: 'NIHSS',
    q: NIH.map(([g, o]) => G(g, o.map((t, i) => [t, i]), 0)),
    res(s) {
      const p = s === 0 ? ['ok', 'Sin déficit medible'] : s <= 4 ? ['ok', 'ACV / ictus menor (1–4)'] : s <= 15 ? ['warn', 'Moderado (5–15)'] : s <= 20 ? ['bad', 'Moderado-grave (16–20)'] : ['bad', 'Grave (21–42)'];
      return { unit: '/ 42', pill: p, sub: 'Puntúa lo que el paciente HACE, no lo que crees que podría hacer. Un NIHSS bajo con déficit discapacitante (afasia, hemianopsia) también puede ser candidato a reperfusión.' };
    },
    note: 'En Chile, el ACV isquémico en personas ≥15 años es patología GES (MINSAL): la evaluación urgente con neuroimagen y NIHSS guía la trombólisis IV (<4,5 h).',
  }),
});

addTool({
  id: 'qsofa', cat: 'scores', sec: SC_U, ic: '', n: 'qSOFA', d: 'Cribado rápido de mal pronóstico en sospecha de infección', k: 'sepsis qsofa sofa',
  render: scoreTool({
    q: [{ t: 'Frecuencia respiratoria ≥22 rpm', p: 1 }, { t: 'Alteración del estado mental (GCS <15)', p: 1 }, { t: 'Presión arterial sistólica ≤100 mmHg', p: 1 }],
    res: (s) => ({ unit: '/ 3', pill: s >= 2 ? ['bad', 'Alto riesgo de mal pronóstico'] : ['ok', 'Bajo riesgo (no descarta sepsis)'], sub: s >= 2 ? 'Evaluar disfunción orgánica (SOFA), lactato, hemocultivos y antibiótico precoz.' : 'qSOFA tiene baja sensibilidad: no lo uses para descartar sepsis; NEWS2 es mejor para cribado.' }),
  }),
});

addTool({
  id: 'news2', cat: 'scores', sec: SC_U, ic: '', n: 'NEWS2', d: 'Alerta temprana de deterioro clínico', k: 'news news2 early warning score deterioro signos vitales',
  render: scoreTool({
    lbl: 'NEWS2',
    q: [
      G('Frecuencia respiratoria', [['≤8', 3], ['9–11', 1], ['12–20', 0], ['21–24', 2], ['≥25', 3]]),
      G('SpO2 (escala 1)', [['≤91%', 3], ['92–93%', 2], ['94–95%', 1], ['≥96%', 0]]),
      G('Oxígeno suplementario', [['Aire ambiente', 0], ['Con oxígeno', 2]]),
      G('Presión sistólica', [['≤90', 3], ['91–100', 2], ['101–110', 1], ['111–219', 0], ['≥220', 3]]),
      G('Frecuencia cardíaca', [['≤40', 3], ['41–50', 1], ['51–90', 0], ['91–110', 1], ['111–130', 2], ['≥131', 3]]),
      G('Consciencia', [['Alerta', 0], ['Confusión nueva, responde a voz, dolor o no responde', 3]]),
      G('Temperatura', [['≤35,0 °C', 3], ['35,1–36,0', 1], ['36,1–38,0', 0], ['38,1–39,0', 1], ['≥39,1', 2]]),
    ],
    res(s, st) {
      const red = st.pts.some((p) => p === 3);
      const p = s >= 7 ? ['bad', 'Riesgo alto: respuesta de emergencia'] : s >= 5 ? ['bad', 'Riesgo medio: respuesta urgente'] : red ? ['warn', 'Bajo-medio: un parámetro en 3'] : ['ok', 'Riesgo bajo'];
      const sub = s >= 7 ? 'Valoración inmediata por equipo con competencias en paciente crítico; monitorización continua.' : s >= 5 ? 'Valoración médica urgente; monitorización mínima cada hora.' : red ? 'Valoración médica urgente del parámetro alterado.' : s >= 1 ? 'Monitorización mínima cada 4–6 h; avisar a enfermería responsable.' : 'Monitorización mínima cada 12 h.';
      return { unit: '/ 20', pill: p, sub };
    },
    note: 'En pacientes con insuficiencia respiratoria hipercápnica y objetivo de SpO2 88–92% se usa la escala 2 de SpO2.',
  }),
});

addTool({
  id: 'curb65', cat: 'scores', sec: SC_R, ic: '', n: 'CURB-65', d: 'Gravedad de la neumonía adquirida en la comunidad', k: 'neumonia nac curb crb65 hospitalizacion',
  render: scoreTool({
    q: [{ t: 'Confusión (nueva desorientación)', p: 1 }, { t: 'Urea >42 mg/dL (BUN >19 mg/dL; >7 mmol/L)', p: 1 }, { t: 'Frecuencia respiratoria ≥30 rpm', p: 1 }, { t: 'PAS <90 o PAD ≤60 mmHg', p: 1 }, { t: 'Edad ≥65 años', p: 1 }],
    res: (s) => ({ unit: '/ 5', pill: s <= 1 ? ['ok', 'Bajo riesgo (mortalidad <3%)'] : s === 2 ? ['warn', 'Intermedio (~9%)'] : ['bad', 'Alto riesgo (≥15%)'], sub: s <= 1 ? 'Considerar tratamiento ambulatorio si no hay otros factores (SatO2, comorbilidad, situación social).' : s === 2 ? 'Considerar ingreso hospitalario o estancia corta supervisada.' : 'Ingreso hospitalario; con 4–5 valorar UCI.' }),
    note: 'Sin analítica puede usarse CRB-65 (sin la urea). Para decidir UCI son más útiles los criterios ATS/IDSA. En Chile (Guía Clínica GES NAC ≥65 años, MINSAL): confirmación clínico-radiológica ≤48 h e inicio inmediato de tratamiento.',
  }),
});

addTool({
  id: 'wellstep', cat: 'scores', sec: SC_R, ic: '', n: 'Wells para TEP', d: 'Probabilidad clínica de tromboembolismo pulmonar', k: 'tep tromboembolismo pulmonar wells embolia dimero d',
  render: scoreTool({
    q: [{ t: 'Signos clínicos de TVP (edema, dolor a la palpación venosa)', p: 3 }, { t: 'El TEP es el diagnóstico más probable', p: 3 }, { t: 'Frecuencia cardíaca >100 lpm', p: 1.5 }, { t: 'Inmovilización ≥3 días o cirugía en las 4 semanas previas', p: 1.5 }, { t: 'TVP o TEP previos', p: 1.5 }, { t: 'Hemoptisis', p: 1 }, { t: 'Cáncer activo (tratamiento en 6 meses o paliativo)', p: 1 }],
    res: (s) => ({ unit: '/ 12,5', pill: s > 4 ? ['bad', 'TEP probable (>4)'] : ['ok', 'TEP improbable (≤4)'], sub: s > 4 ? 'Solicitar angio-TC (o gammagrafía V/Q). Si la demora es larga, considerar anticoagular mientras tanto.' : 'Solicitar dímero D (ajustado por edad en >50 años: edad × 10 ng/mL). Si es negativo, se descarta. Si además el riesgo es bajo, aplica PERC.', kv: [['Modelo de 3 niveles', s < 2 ? 'Bajo (<2)' : s <= 6 ? 'Moderado (2–6)' : 'Alto (>6)']] }),
  }),
});

addTool({
  id: 'perc', cat: 'scores', sec: SC_R, ic: '', n: 'PERC', d: 'Excluir TEP sin pruebas en pacientes de bajo riesgo', k: 'perc tep tromboembolismo regla',
  render: scoreTool({
    lbl: 'Criterios presentes',
    q: [{ t: 'Edad ≥50 años', p: 1 }, { t: 'Frecuencia cardíaca ≥100 lpm', p: 1 }, { t: 'SpO2 <95% (aire ambiente)', p: 1 }, { t: 'Hemoptisis', p: 1 }, { t: 'Uso de estrógenos', p: 1 }, { t: 'TVP o TEP previos', p: 1 }, { t: 'Edema unilateral de pierna', p: 1 }, { t: 'Cirugía o trauma con hospitalización en las últimas 4 semanas', p: 1 }],
    res: (s) => ({ unit: '/ 8', pill: s === 0 ? ['ok', 'PERC negativo'] : ['warn', 'PERC positivo'], sub: s === 0 ? 'Si la probabilidad clínica es BAJA (gestalt <15%), el TEP queda descartado sin dímero D.' : 'No se puede excluir con PERC: solicitar dímero D o imagen según Wells.' }),
    note: 'Solo aplicable si la sospecha clínica previa ya es baja.',
  }),
});

addTool({
  id: 'heart', cat: 'scores', sec: SC_C, ic: '', n: 'HEART', d: 'Riesgo de evento cardíaco mayor en dolor torácico', k: 'dolor toracico sindrome coronario heart score troponina',
  render: scoreTool({
    q: [
      G('Historia clínica', [['Poco sospechosa', 0], ['Moderadamente sospechosa', 1], ['Muy sospechosa', 2]]),
      G('ECG', [['Normal', 0], ['Alteración inespecífica de la repolarización (BRI, HVI, marcapasos…)', 1], ['Descenso del ST significativo', 2]]),
      G('Edad', [['<45 años', 0], ['45–64 años', 1], ['≥65 años', 2]]),
      G('Factores de riesgo', [['Ninguno conocido', 0], ['1–2 factores (HTA, DM, dislipemia, tabaco, obesidad, antecedentes familiares)', 1], ['≥3 factores o enfermedad aterosclerótica conocida', 2]]),
      G('Troponina inicial', [['≤ límite normal', 0], ['1–3 veces el límite', 1], ['>3 veces el límite', 2]]),
    ],
    res: (s) => ({ unit: '/ 10', pill: s <= 3 ? ['ok', 'Bajo riesgo (MACE ~1–2%)'] : s <= 6 ? ['warn', 'Riesgo moderado (~12–17%)'] : ['bad', 'Riesgo alto (~50–65%)'], sub: s <= 3 ? 'Candidato a alta precoz con seguimiento si las troponinas seriadas son negativas.' : s <= 6 ? 'Observación, troponinas seriadas y estudio de isquemia.' : 'Manejo invasivo precoz / valoración por cardiología.' }),
  }),
});

addTool({
  id: 'chads', cat: 'scores', sec: SC_C, ic: '', n: 'CHA₂DS₂-VASc', d: 'Riesgo de ictus en fibrilación auricular', k: 'fibrilacion auricular fa anticoagulacion cha2ds2vasc chads',
  render: scoreTool({
    q: [
      { t: 'Insuficiencia cardíaca / disfunción del VI', p: 1 }, { t: 'Hipertensión arterial', p: 1 },
      G('Edad', [['<65 años', 0], ['65–74 años', 1], ['≥75 años', 2]]),
      { t: 'Diabetes mellitus', p: 1 }, { t: 'Ictus, AIT o tromboembolismo previo', p: 2 }, { t: 'Enfermedad vascular (IAM, arteriopatía periférica, placa aórtica)', p: 1 },
      G('Sexo', [['Hombre', 0], ['Mujer', 1]]),
    ],
    res(s, st) {
      const fem = st.pts[st.pts.length - 1] === 1, r = s - (fem ? 1 : 0);
      const p = r >= 2 ? ['bad', 'Anticoagulación recomendada'] : r === 1 ? ['warn', 'Considerar anticoagulación'] : ['ok', 'Bajo riesgo: no anticoagular'];
      return { unit: '/ 9', pill: p, sub: 'Recomendación basada en la puntuación sin contar el sexo femenino (' + r + '). Preferir anticoagulantes de acción directa salvo estenosis mitral moderada-grave o prótesis mecánica.' };
    },
  }),
});

addTool({
  id: 'hasbled', cat: 'scores', sec: SC_C, ic: '', n: 'HAS-BLED', d: 'Riesgo de sangrado con anticoagulación', k: 'sangrado hemorragia anticoagulacion hasbled',
  render: scoreTool({
    q: [{ t: 'Hipertensión no controlada (PAS >160)', p: 1 }, { t: 'Función renal alterada (diálisis, trasplante, Cr >2,26 mg/dL)', p: 1 }, { t: 'Función hepática alterada (cirrosis o bilirrubina >2× y transaminasas >3×)', p: 1 }, { t: 'Ictus previo', p: 1 }, { t: 'Sangrado previo o predisposición (anemia)', p: 1 }, { t: 'INR lábil (tiempo en rango <60%)', p: 1 }, { t: 'Edad >65 años', p: 1 }, { t: 'Fármacos (antiagregantes, AINE)', p: 1 }, { t: 'Alcohol (≥8 bebidas/semana)', p: 1 }],
    res: (s) => ({ unit: '/ 9', pill: s >= 3 ? ['bad', 'Riesgo alto de sangrado'] : ['ok', 'Riesgo bajo-moderado'], sub: 'Un HAS-BLED alto NO contraindica la anticoagulación: obliga a corregir factores modificables y a un seguimiento más estrecho.' }),
  }),
});

addTool({
  id: 'wellstvp', cat: 'scores', sec: SC_C, ic: '', n: 'Wells para TVP', d: 'Probabilidad clínica de trombosis venosa profunda', k: 'tvp trombosis venosa profunda wells dimero',
  render: scoreTool({
    q: [{ t: 'Cáncer activo', p: 1 }, { t: 'Parálisis, paresia o inmovilización reciente con yeso', p: 1 }, { t: 'Encamamiento ≥3 días o cirugía mayor en 12 semanas', p: 1 }, { t: 'Dolor localizado en el trayecto venoso profundo', p: 1 }, { t: 'Pierna entera hinchada', p: 1 }, { t: 'Pantorrilla >3 cm mayor que la contralateral', p: 1 }, { t: 'Edema con fóvea solo en la pierna sintomática', p: 1 }, { t: 'Venas superficiales colaterales (no varicosas)', p: 1 }, { t: 'TVP previa documentada', p: 1 }, { t: 'Diagnóstico alternativo al menos igual de probable', p: -2 }],
    res: (s) => ({ unit: '', pill: s >= 2 ? ['bad', 'TVP probable (≥2)'] : ['ok', 'TVP improbable (<2)'], sub: s >= 2 ? 'Ecografía Doppler de compresión (si es negativa, dímero D o repetir eco en una semana).' : 'Dímero D: si es negativo, se descarta TVP; si es positivo, ecografía.' }),
  }),
});

addTool({
  id: 'child', cat: 'scores', sec: SC_D, ic: '', n: 'Child-Pugh', d: 'Función hepática y pronóstico en cirrosis', k: 'cirrosis child pugh hepatopatia',
  render: scoreTool({
    q: [
      G('Bilirrubina total', [['<2 mg/dL', 1], ['2–3 mg/dL', 2], ['>3 mg/dL', 3]]),
      G('Albúmina', [['>3,5 g/dL', 1], ['2,8–3,5 g/dL', 2], ['<2,8 g/dL', 3]]),
      G('INR', [['<1,7', 1], ['1,7–2,3', 2], ['>2,3', 3]]),
      G('Ascitis', [['Ausente', 1], ['Leve / controlada con diuréticos', 2], ['Moderada-grave / refractaria', 3]]),
      G('Encefalopatía', [['Ausente', 1], ['Grado I–II (o controlada)', 2], ['Grado III–IV', 3]]),
    ],
    res: (s) => ({ unit: '/ 15', pill: s <= 6 ? ['ok', 'Clase A (5–6)'] : s <= 9 ? ['warn', 'Clase B (7–9)'] : ['bad', 'Clase C (10–15)'], sub: s <= 6 ? 'Supervivencia aproximada al año ~100%.' : s <= 9 ? 'Supervivencia aproximada al año ~80%. Valorar trasplante.' : 'Supervivencia aproximada al año ~45%. Derivar a unidad de trasplante.' }),
  }),
});

addTool({
  id: 'meld', cat: 'scores', sec: SC_D, ic: '', n: 'MELD-Na', d: 'Mortalidad a 3 meses en hepatopatía terminal', k: 'meld meld-na cirrosis trasplante hepatico',
  render(b) {
    b.innerHTML = '<div class="row3">' + fIn('bil', 'Bilirrubina', 'mg/dL') + fIn('cr', 'Creatinina', 'mg/dL') + fIn('inr', 'INR', '') + '</div>' + fIn('na', 'Sodio', 'mEq/L') +
      fSeg('dial', 'Diálisis ≥2 veces en la última semana', [['0', 'No'], ['1', 'Sí']], '0') + '<div id="out"></div><div class="note">Valores <1 se redondean a 1; creatinina máxima 4 (o 4 si está en diálisis); sodio acotado a 125–137. La corrección por sodio se aplica si MELD >11 (fórmula UNOS 2016).</div>';
    bindLive(b, () => {
      let bil = gv('bil'), cr = gv('cr'), inr = gv('inr'), na = gv('na');
      if (!pos(bil, cr, inr)) return out(EMPTY());
      bil = Math.max(bil, 1); inr = Math.max(inr, 1); cr = gs('dial') === '1' ? 4 : Math.min(Math.max(cr, 1), 4);
      let m = 10 * (0.957 * Math.log(cr) + 0.378 * Math.log(bil) + 1.12 * Math.log(inr) + 0.643);
      m = Math.round(m * 10) / 10;
      let mn = m;
      if (pos(na) && m > 11) { na = Math.min(Math.max(na, 125), 137); mn = m + 1.32 * (137 - na) - 0.033 * m * (137 - na); }
      mn = Math.round(mn);
      const p = mn < 10 ? ['ok', 'Mortalidad a 90 días ~2%'] : mn < 20 ? ['warn', '~6%'] : mn < 30 ? ['bad', '~20%'] : mn < 40 ? ['bad', '~50%'] : ['bad', '~70%'];
      out(resBox({ lbl: pos(na) ? 'MELD-Na' : 'MELD', big: mn, pill: p, kv: [['MELD (sin sodio)', nf(Math.round(m), 0)]], sub: 'Valorar derivación a trasplante con MELD ≥15.' }));
    });
  },
});

addTool({
  id: 'alvarado', cat: 'scores', sec: SC_D, ic: '', n: 'Alvarado', d: 'Probabilidad de apendicitis aguda', k: 'apendicitis alvarado mantrels dolor fosa iliaca derecha',
  render: scoreTool({
    q: [{ t: 'Dolor migratorio a fosa ilíaca derecha', p: 1 }, { t: 'Anorexia (o acetona en orina)', p: 1 }, { t: 'Náuseas o vómitos', p: 1 }, { t: 'Dolor a la palpación en fosa ilíaca derecha', p: 2 }, { t: 'Rebote (Blumberg)', p: 1 }, { t: 'Temperatura ≥37,3 °C', p: 1 }, { t: 'Leucocitosis >10.000/µL', p: 2 }, { t: 'Desviación izquierda (neutrófilos >75%)', p: 1 }],
    res: (s) => ({ unit: '/ 10', pill: s <= 4 ? ['ok', 'Improbable (1–4)'] : s <= 6 ? ['warn', 'Posible (5–6)'] : s <= 8 ? ['bad', 'Probable (7–8)'] : ['bad', 'Muy probable (9–10)'], sub: s <= 4 ? 'Baja probabilidad: observación o buscar otro diagnóstico.' : s <= 6 ? 'Imagen (ecografía, TC) u observación con reevaluación.' : 'Valoración quirúrgica.' }),
  }),
});

addTool({
  id: 'bisap', cat: 'scores', sec: SC_D, ic: '', n: 'BISAP', d: 'Gravedad de la pancreatitis aguda (primeras 24 h)', k: 'pancreatitis bisap ranson gravedad',
  render: scoreTool({
    q: [{ t: 'BUN >25 mg/dL (urea >53 mg/dL)', p: 1 }, { t: 'Alteración del estado mental (Impaired mental status)', p: 1 }, { t: 'SIRS (≥2 criterios)', p: 1, h: 'T >38 o <36 °C; FC >90; FR >20 o PaCO2 <32; leucocitos >12.000 o <4.000 o >10% cayados' }, { t: 'Edad >60 años', p: 1 }, { t: 'Derrame pleural', p: 1 }],
    res: (s) => ({ unit: '/ 5', pill: s >= 3 ? ['bad', 'Riesgo alto (mortalidad ~5–20%)'] : ['ok', 'Riesgo bajo (<2%)'], sub: 'Pilares: fluidoterapia (Ringer lactato) guiada por objetivos, analgesia y nutrición enteral precoz. Antibióticos solo si hay infección demostrada.' }),
  }),
});

addTool({
  id: 'gbs', cat: 'scores', sec: SC_D, ic: '', n: 'Glasgow-Blatchford', d: 'Riesgo en hemorragia digestiva alta', k: 'hemorragia digestiva alta hda blatchford endoscopia',
  render: scoreTool({
    q: [
      G('BUN (mg/dL)', [['<18,2', 0], ['18,2–22,3', 2], ['22,4–28', 3], ['28,1–70', 4], ['>70', 6]]),
      G('Hemoglobina (g/dL)', [['Hombre ≥13 / mujer ≥12', 0], ['Hombre 12–12,9', 1], ['Mujer 10–11,9', 1], ['Hombre 10–11,9', 3], ['<10 (ambos sexos)', 6]]),
      G('Presión sistólica (mmHg)', [['≥110', 0], ['100–109', 1], ['90–99', 2], ['<90', 3]]),
      { t: 'Frecuencia cardíaca ≥100 lpm', p: 1 }, { t: 'Melena', p: 1 }, { t: 'Síncope', p: 2 }, { t: 'Enfermedad hepática', p: 2 }, { t: 'Insuficiencia cardíaca', p: 2 },
    ],
    res: (s) => ({ unit: '/ 23', pill: s <= 1 ? ['ok', 'Muy bajo riesgo'] : s <= 7 ? ['warn', 'Riesgo intermedio'] : ['bad', 'Riesgo alto'], sub: s <= 1 ? 'Puede valorarse manejo ambulatorio con endoscopia diferida.' : 'Ingreso, IBP IV, endoscopia en <24 h (más precoz si inestable). Transfundir con Hb <7 g/dL (<8 si cardiopatía).' }),
  }),
});

addTool({
  id: 'centor', cat: 'scores', sec: SC_I, ic: '', n: 'Centor / McIsaac', d: 'Faringitis estreptocócica', k: 'faringitis amigdalitis estreptococo centor mcisaac',
  render: scoreTool({
    q: [{ t: 'Fiebre >38 °C', p: 1 }, { t: 'Ausencia de tos', p: 1 }, { t: 'Adenopatías cervicales anteriores dolorosas', p: 1 }, { t: 'Exudado o hipertrofia amigdalar', p: 1 }, G('Edad', [['3–14 años', 1], ['15–44 años', 0], ['≥45 años', -1]])],
    res: (s) => ({ unit: '', pill: s <= 1 ? ['ok', 'Riesgo bajo'] : s <= 3 ? ['warn', 'Riesgo intermedio'] : ['bad', 'Riesgo alto'], sub: s <= 1 ? 'No se recomienda test ni antibiótico (probable vírica).' : s <= 3 ? 'Realizar test rápido de estreptococo (o cultivo) y tratar si es positivo.' : 'Realizar test rápido; tratar si es positivo (amoxicilina o penicilina 10 días).' }),
  }),
});

addTool({
  id: 'bishop', cat: 'scores', sec: SC_O, ic: '', n: 'Bishop', d: 'Madurez cervical antes de la inducción del parto', k: 'bishop induccion parto cuello cervix',
  render: scoreTool({
    q: [
      G('Dilatación', [['Cerrado', 0], ['1–2 cm', 1], ['3–4 cm', 2], ['≥5 cm', 3]]),
      G('Borramiento', [['0–30%', 0], ['40–50%', 1], ['60–70%', 2], ['≥80%', 3]]),
      G('Altura de la presentación', [['−3', 0], ['−2', 1], ['−1 / 0', 2], ['+1 / +2', 3]]),
      G('Consistencia', [['Firme', 0], ['Media', 1], ['Blanda', 2]]),
      G('Posición', [['Posterior', 0], ['Media', 1], ['Anterior', 2]]),
    ],
    res: (s) => ({ unit: '/ 13', pill: s >= 8 ? ['ok', 'Cuello favorable'] : s >= 7 ? ['warn', 'Intermedio'] : ['bad', 'Cuello desfavorable'], sub: s >= 8 ? 'Alta probabilidad de parto vaginal con inducción (oxitocina/amniotomía).' : 'Considerar maduración cervical (prostaglandinas, balón) antes de la oxitocina.' }),
  }),
});

addTool({
  id: 'apgar', cat: 'scores', sec: SC_O, ic: '', n: 'APGAR', d: 'Valoración del recién nacido al 1 y 5 minutos', k: 'apgar recien nacido neonato',
  render: scoreTool({
    q: [
      G('Apariencia (color)', [['Cianosis o palidez global', 0], ['Acrocianosis', 1], ['Rosado completo', 2]]),
      G('Pulso (FC)', [['Ausente', 0], ['<100 lpm', 1], ['≥100 lpm', 2]]),
      G('Gesticulación (reflejos)', [['Sin respuesta', 0], ['Mueca', 1], ['Llanto, tos o estornudo', 2]]),
      G('Actividad (tono)', [['Flácido', 0], ['Cierta flexión', 1], ['Movimientos activos', 2]]),
      G('Respiración', [['Ausente', 0], ['Lenta, irregular', 1], ['Buena, llanto', 2]]),
    ],
    res: (s) => ({ unit: '/ 10', pill: s >= 7 ? ['ok', 'Normal (7–10)'] : s >= 4 ? ['warn', 'Depresión moderada (4–6)'] : ['bad', 'Depresión grave (0–3)'], sub: 'La reanimación neonatal NO espera al APGAR: se guía por respiración, tono y FC en los primeros 30–60 s.' }),
  }),
});

addTool({
  id: 'silverman', cat: 'scores', sec: SC_O, ic: '', n: 'Silverman-Andersen', d: 'Dificultad respiratoria del recién nacido', k: 'silverman andersen dificultad respiratoria neonato',
  render: scoreTool({
    q: [
      G('Movimientos toracoabdominales', [['Rítmicos y regulares', 0], ['Tórax inmóvil, abdomen en movimiento', 1], ['Disociación toracoabdominal', 2]]),
      G('Tiraje intercostal', [['Ausente', 0], ['Leve', 1], ['Marcado', 2]]),
      G('Retracción xifoidea', [['Ausente', 0], ['Leve', 1], ['Marcada', 2]]),
      G('Aleteo nasal', [['Ausente', 0], ['Leve', 1], ['Marcado', 2]]),
      G('Quejido espiratorio', [['Ausente', 0], ['Audible con estetoscopio', 1], ['Audible sin estetoscopio', 2]]),
    ],
    res: (s) => ({ unit: '/ 10', pill: s === 0 ? ['ok', 'Sin dificultad'] : s <= 3 ? ['ok', 'Dificultad leve (1–3)'] : s <= 6 ? ['warn', 'Moderada (4–6)'] : ['bad', 'Grave (7–10)'], sub: 'A mayor puntuación, peor. Valorar soporte respiratorio (CPAP) en dificultad moderada-grave.' }),
  }),
});
