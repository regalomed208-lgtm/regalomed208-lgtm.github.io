/* ===================== GUÍAS Y REFERENCIAS ===================== */
const RF_E = 'Emergencias', RF_R = 'Referencias rápidas', RF_N = 'Exploración neurológica', RF_P = 'Personal';

/* ---------- Asistente de RCP ---------- */
const mmss = (s) => { s = Math.max(0, Math.floor(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
addTool({
  id: 'rcp', cat: 'ref', sec: RF_E, ic: '', n: 'Asistente de RCP', d: 'Cronómetro, metrónomo 110/min, ciclos de 2 min y registro', k: 'rcp reanimacion paro cardiaco metronomo cronometro acls',
  render(b) {
    b.innerHTML = '<div class="timer" id="tT">00:00</div><div class="beat" id="tB"></div>' +
      '<div class="res" style="text-align:center"><div class="kv" style="grid-template-columns:1fr 1fr"><span>Ciclo actual</span><span id="tC">2:00</span><span>Desde última adrenalina</span><span id="tA">—</span><span>Descargas</span><span id="tS">0</span></div></div>' +
      '<div class="btns"><button class="btn pri" id="bStart">▶ Iniciar RCP</button><button class="btn on" id="bMet">Metrónomo</button></div>' +
      '<div class="btns"><button class="btn" data-ev="Descarga">Descarga</button><button class="btn" data-ev="Adrenalina 1 mg">Adrenalina</button><button class="btn" data-ev="Amiodarona">Amiodarona</button>' +
      '<button class="btn" data-ev="Análisis de ritmo">Ritmo</button><button class="btn" data-ev="Vía aérea avanzada">Vía aérea</button><button class="btn" data-ev="Recuperación de circulación (RCE)">RCE</button></div>' +
      '<div class="box"><h4>Registro</h4><div class="log" id="tL"></div></div>' +
      '<div class="btns"><button class="btn" id="bCopy">Copiar registro</button><button class="btn" id="bReset">Reiniciar</button></div>' +
      '<div class="note">Compresiones 100–120/min, 5–6 cm, reexpansión completa, cambiar de compresor cada 2 min, pausas &lt;10 s. Adrenalina cada 3–5 min. Mantén la pantalla encendida durante su uso.</div>';
    let run = false, acc = 0, t0 = 0, cyc0 = 0, cycN = 1, adr = null, shocks = 0, met = true, actx = null, nextBeat = 0, wl = null;
    const log = [];
    const el = (id) => b.querySelector('#' + id);
    const now = () => (run ? acc + (performance.now() - t0) / 1000 : acc);
    const beep = (f = 880, d = 0.05, at = 0, vol = 0.25) => {
      if (!actx) return;
      const o = actx.createOscillator(), g = actx.createGain();
      o.frequency.value = f; o.type = 'square';
      const t = at || actx.currentTime;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + d + 0.02);
    };
    const drawLog = () => {
      el('tL').innerHTML = log.length ? log.slice().reverse().map((x) => '<div><b>' + mmss(x[0]) + '</b><span>' + x[1] + '</span></div>').join('') : '<div class="note">Sin eventos todavía.</div>';
    };
    const addLog = (t) => { log.push([now(), t]); drawLog(); };
    const tick = () => {
      const s = now();
      el('tT').textContent = mmss(s);
      const c = s - cyc0;
      if (run && c >= 120) {
        cyc0 += 120; cycN++;
        addLog('Fin de ciclo ' + (cycN - 1) + ': analizar ritmo y cambiar compresor');
        beep(660, 0.25); setTimeout(() => beep(990, 0.35), 300);
        try { navigator.vibrate && navigator.vibrate([300, 150, 300]); } catch (e) { /* */ }
      }
      el('tC').textContent = mmss(120 - (s - cyc0)) + ' (n.º ' + cycN + ')';
      if (adr == null) el('tA').textContent = '—';
      else {
        const a = s - adr;
        el('tA').innerHTML = '<span style="color:' + (a >= 300 ? 'var(--bad)' : a >= 180 ? 'var(--warn)' : 'var(--tx)') + '">' + mmss(a) + (a >= 180 ? ' · toca dosis' : '') + '</span>';
      }
      el('tS').textContent = shocks;
      if (run && met && actx) {
        while (nextBeat < actx.currentTime + 0.12) { beep(1200, 0.03, nextBeat, 0.2); nextBeat += 60 / 110; }
      }
    };
    const iv = setInterval(tick, 50);
    el('bStart').onclick = async () => {
      if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = null; } }
      if (actx && actx.state === 'suspended') actx.resume();
      if (!run) {
        run = true; t0 = performance.now();
        if (actx) nextBeat = actx.currentTime + 0.05;
        if (!log.length) addLog('▶ Inicio de RCP'); else addLog('▶ Reanudación');
        el('bStart').textContent = '⏸ Pausar';
        try { if (navigator.wakeLock) wl = await navigator.wakeLock.request('screen'); } catch (e) { wl = null; }
      } else {
        acc = now(); run = false; addLog('⏸ Pausa');
        el('bStart').textContent = '▶ Reanudar';
      }
      el('tB').classList.toggle('go', run && met);
    };
    el('bMet').onclick = () => { met = !met; el('bMet').classList.toggle('on', met); el('tB').classList.toggle('go', run && met); if (actx) nextBeat = actx.currentTime + 0.05; };
    b.querySelectorAll('[data-ev]').forEach((x) => (x.onclick = () => {
      const t = x.dataset.ev;
      if (t.includes('Adrenalina')) adr = now();
      if (t.includes('Descarga')) shocks++;
      if (t.includes('Amiodarona')) { const n = log.filter((l) => l[1].includes('Amiodarona')).length; addLog(t + (n === 0 ? ' 300 mg' : ' 150 mg')); return; }
      addLog(t);
    }));
    el('bReset').onclick = () => {
      if (log.length && !confirm('¿Reiniciar el cronómetro y borrar el registro?')) return;
      run = false; acc = 0; cyc0 = 0; cycN = 1; adr = null; shocks = 0; log.length = 0;
      el('bStart').textContent = '▶ Iniciar RCP'; el('tB').classList.remove('go'); drawLog();
    };
    el('bCopy').onclick = () => {
      const txt = 'Registro RCP\n' + log.map((x) => mmss(x[0]) + '  ' + x[1]).join('\n');
      const done = () => { el('bCopy').textContent = 'Copiado ✓'; setTimeout(() => (el('bCopy').textContent = 'Copiar registro'), 1500); };
      const fallback = () => { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { /* */ } ta.remove(); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
    };
    drawLog();
    return () => { clearInterval(iv); try { actx && actx.close(); } catch (e) { /* */ } try { wl && wl.release(); } catch (e) { /* */ } };
  },
});

addTool({
  id: 'acls', cat: 'ref', sec: RF_E, ic: '', n: 'RCP avanzada (ACLS/PALS)', d: 'Algoritmos de paro, bradicardia y taquicardia con dosis', k: 'acls pals paro cardiaco fibrilacion ventricular asistolia aesp adrenalina amiodarona bradicardia taquicardia cardioversion',
  render(b) {
    b.innerHTML =
      boxH('RCP de calidad', ['Compresiones 100–120/min, 5–6 cm de profundidad (adulto), reexpansión completa, mínimas interrupciones (&lt;10 s).', 'Sin vía aérea avanzada: 30:2. Con tubo o dispositivo supraglótico: compresiones continuas y 1 ventilación cada 6 s (10/min).', 'Capnografía: EtCO2 &lt;10 mmHg indica RCP ineficaz; un aumento brusco (&gt;40) sugiere RCE.']) +
      boxH('Ritmo desfibrilable (FV / TV sin pulso)', ['Descarga (bifásico 120–200 J según el equipo; monofásico 360 J) → RCP 2 min.', 'Tras la 2.ª descarga: <b>adrenalina 1 mg IV/IO</b>, repetir cada 3–5 min.', 'Tras la 3.ª descarga: <b>amiodarona 300 mg</b> IV/IO; 2.ª dosis <b>150 mg</b> (alternativa: lidocaína 1–1,5 mg/kg, luego 0,5–0,75 mg/kg).']) +
      boxH('Ritmo no desfibrilable (asistolia / AESP)', ['<b>Adrenalina 1 mg</b> lo antes posible y cada 3–5 min.', 'RCP 2 min entre análisis de ritmo.', 'Buscar y tratar causas reversibles.']) +
      boxH('Causas reversibles: 5H y 5T', ['<b>H</b>ipoxia · <b>H</b>ipovolemia · <b>H</b>idrogeniones (acidosis) · <b>H</b>ipo/<b>h</b>iperpotasemia · <b>H</b>ipotermia', 'Neumotórax a <b>t</b>ensión · <b>T</b>aponamiento · <b>T</b>óxicos · <b>T</b>rombosis pulmonar · <b>T</b>rombosis coronaria']) +
      boxH('Cuidados tras la RCE', ['SpO2 92–98%, PaCO2 35–45 mmHg.', 'PAS &gt;90 y PAM ≥65 mmHg.', 'ECG de 12 derivaciones: coronariografía urgente si hay elevación del ST.', 'Control de temperatura: evitar fiebre (&gt;37,7 °C) al menos 72 h.', 'Glucemia, electrolitos, sedoanalgesia, neuroprotección.']) +
      boxH('Bradicardia con pulso (inestable)', ['<b>Atropina 1 mg</b> IV cada 3–5 min (máx. 3 mg).', 'Si no responde: marcapasos transcutáneo, <b>dopamina</b> 5–20 mcg/kg/min o <b>adrenalina</b> 2–10 mcg/min.', 'Signos de inestabilidad: hipotensión, alteración de consciencia, shock, dolor isquémico, insuficiencia cardíaca aguda.']) +
      boxH('Taquicardia con pulso', ['<b>Inestable</b> → cardioversión sincronizada (sedación si es posible): QRS estrecho regular 50–100 J; estrecho irregular (FA) 120–200 J; ancho regular 100 J; ancho irregular → desfibrilar.', '<b>Estable, QRS estrecho regular</b> → maniobras vagales (Valsalva modificada) → <b>adenosina 6 mg</b> IV rápida con bolo de SF, luego <b>12 mg</b>.', '<b>Estable, QRS ancho</b> → considerar adenosina solo si es regular y monomorfa; amiodarona 150 mg en 10 min; consultar a cardiología.']) +
      boxH('Pediatría (PALS)', ['Compresiones: 1/3 del diámetro anteroposterior (≈4 cm lactante, 5 cm niño). 30:2 con un reanimador, <b>15:2 con dos</b>. Con vía aérea avanzada: 1 ventilación cada 2–3 s.', 'Desfibrilación: <b>2 J/kg</b>, luego <b>4 J/kg</b> (máx. 10 J/kg o dosis de adulto).', '<b>Adrenalina 0,01 mg/kg</b> IV/IO (0,1 mL/kg de la dilución 0,1 mg/mL), máx. 1 mg, cada 3–5 min.', '<b>Amiodarona 5 mg/kg</b> (máx. 300 mg), hasta 3 dosis en FV/TV refractaria.', 'Bradicardia &lt;60 lpm con mala perfusión pese a oxigenación: iniciar RCP.']);
  },
});

addTool({
  id: 'urg', cat: 'ref', sec: RF_E, ic: '', n: 'Urgencias: dosis clave', d: 'Anafilaxia, hiperpotasemia, convulsiones, SCA, ictus, sepsis…', k: 'urgencias anafilaxia hiperkalemia estatus epileptico hipoglucemia cetoacidosis asma edema pulmonar sca ictus sepsis dosis adulto',
  render(b) {
    b.innerHTML = '<div class="note" style="margin-top:0">Dosis orientativas para adultos salvo que se indique. Confirma siempre con el protocolo de tu servicio.</div>' +
      boxH('Anafilaxia', ['<b>Adrenalina IM 0,01 mg/kg</b> (1 mg/mL) en cara anterolateral del muslo: máx. 0,5 mg adulto, 0,3 mg niño. Repetir cada 5–15 min si es necesario.', 'Decúbito con piernas elevadas, O2 alto flujo, SF 0,9% 1–2 L (20 mL/kg en niños).', 'Broncoespasmo: salbutamol nebulizado. Refractaria: adrenalina en infusión.', 'Antihistamínicos y corticoides son de 2.ª línea (no sustituyen a la adrenalina).']) +
      boxH('Hiperpotasemia', ['Cambios en el ECG o K ≥6,5: <b>gluconato cálcico 10% 10–30 mL IV</b> en 5–10 min (estabiliza la membrana; repetir si persisten los cambios).', 'Desplazar K: <b>insulina regular 10 U IV + 25 g de glucosa</b> (50 mL de SG 50%); controlar glucemia. <b>Salbutamol</b> nebulizado 10–20 mg.', 'Bicarbonato si acidosis metabólica. Eliminar: furosemida, resinas/patirómero, diálisis.']) +
      boxH('Hipoglucemia', ['Consciente: 15–20 g de glucosa oral; recontrolar a los 15 min.', 'Inconsciente: <b>glucosa 50% 50 mL</b> (25 g) o SG 10% 150–250 mL IV; sin vía: <b>glucagón 1 mg IM/SC</b>.', 'Alcohólicos/desnutridos: tiamina 100 mg IV.']) +
      boxH('Estatus epiléptico (≥5 min)', ['<b>Benzodiacepina</b>: lorazepam 0,1 mg/kg IV (máx. 4 mg/dosis) o diazepam 0,15–0,2 mg/kg IV (máx. 10 mg) o midazolam 10 mg IM (&gt;40 kg); repetir una vez a los 5 min.', 'Si persiste: <b>levetiracetam 60 mg/kg</b> (máx. 4.500 mg) o fenitoína/fosfenitoína 20 mg/kg (EF) o valproato 40 mg/kg (máx. 3.000 mg).', 'Refractario: intubación y anestésicos (midazolam, propofol). Glucemia capilar siempre.']) +
      boxH('Intoxicación por opioides', ['<b>Naloxona</b> 0,04–0,4 mg IV titulando cada 2–3 min (2 mg IN/IM extrahospitalario). Vida media corta: vigilar resedación.']) +
      boxH('Cetoacidosis diabética', ['SF 0,9% 1–1,5 L la primera hora.', 'K &lt;3,3: reponer ANTES de la insulina. K 3,3–5,2: añadir 20–30 mEq/L.', '<b>Insulina regular 0,1 U/kg/h</b> IV (o bolo 0,1 U/kg + 0,1 U/kg/h).', 'Añadir glucosa cuando la glucemia sea &lt;250 mg/dL. Resolución: pH &gt;7,3, HCO3 ≥15–18, AG normal.']) +
      boxH('Crisis asmática / EPOC', ['<b>Salbutamol</b> 2,5–5 mg nebulizado cada 20 min ×3 (o 4–8 puffs con cámara) + <b>bromuro de ipratropio</b> 0,5 mg.', '<b>Prednisona 40–50 mg VO</b> (o metilprednisolona/hidrocortisona IV).', 'Grave: <b>sulfato de magnesio 2 g IV</b> en 20 min. Objetivo SpO2 93–95% (88–92% en EPOC).']) +
      boxH('Edema agudo de pulmón cardiogénico', ['Sentado, O2 / ventilación no invasiva (CPAP).', '<b>Furosemida 40 mg IV</b> (o 1–2,5 veces la dosis oral habitual).', '<b>Nitroglicerina</b> SL o IV si PAS &gt;110 mmHg.']) +
      boxH('Síndrome coronario agudo (Guía GES IAM, MINSAL)', ['ECG en &lt;10 min; troponina ultrasensible seriada.', '<b>AAS 162–500 mg</b> masticada sin cubierta entérica (salvo alergia); mantenimiento posterior 100 mg/día.', 'Nitroglicerina SL 0,4 mg si dolor y PAS &gt;90 (no en IAM de VD ni con inhibidores de PDE5).', 'O2 solo si SpO2 &lt;90%.', 'IAMCEST: angioplastía primaria (&lt;120 min desde el primer contacto médico) o fibrinólisis dentro de <b>≤30 min</b> desde la confirmación en ECG (garantía GES).']) +
      boxH('ACV isquémico agudo / Ictus (Guía GES ACV ≥15 años, MINSAL)', ['Hora de inicio (última vez visto bien), glucemia capilar, NIHSS, TC/angio-TC urgentes para descartar hemorragia.', 'Trombólisis IV en &lt;4,5 h: estándar protocolizado MINSAL/GES <b>alteplasa 0,9 mg/kg</b> (máx. 90 mg; 10% en bolo en 1 min, 90% en 60 min); tenecteplasa 0,25 mg/kg (máx. 25 mg) según guías internacionales recientes.', 'PA &lt;185/110 antes y &lt;180/105 en las 24 h siguientes; no administrar antiagregantes ni anticoagulantes dentro de las primeras 24 h post-trombólisis.', 'Oclusión de gran vaso: trombectomía mecánica (hasta 24 h en casos seleccionados).']) +
      boxH('Sepsis y shock séptico', ['Lactato, hemocultivos ×2 y <b>antibiótico en la 1.ª hora</b>.', 'Hipotensión o lactato ≥4: <b>cristaloides 30 mL/kg</b> en las primeras 3 h, reevaluando la respuesta.', 'PAM &lt;65 pese a fluidos: <b>noradrenalina</b>. Considerar hidrocortisona 200 mg/día si requiere dosis crecientes.']) +
      boxH('Emergencia hipertensiva', ['Reducir la PAM ≤25% en la 1.ª hora y luego a 160/100 en 2–6 h.', 'Excepciones: disección aórtica (PAS &lt;120 en 20 min), preeclampsia grave/eclampsia (sulfato de magnesio + labetalol/hidralazina), ictus (umbrales propios).']);
  },
});

addTool({
  id: 'tox', cat: 'ref', sec: RF_E, ic: '', n: 'Antídotos y toxíndromes', d: 'Antídotos específicos y reconocimiento de síndromes tóxicos', k: 'intoxicacion antidoto toxindrome naloxona flumazenilo acetilcisteina paracetamol organofosforados',
  render(b) {
    b.innerHTML = '<div class="cat">Toxíndromes</div>' + tbl(['Síndrome', 'Signos', 'Ejemplos'], [
      ['Simpaticomimético', 'Taquicardia, HTA, hipertermia, midriasis, <b>diaforesis</b>, agitación', 'Cocaína, anfetaminas'],
      ['Anticolinérgico', 'Taquicardia, hipertermia, midriasis, <b>piel seca y roja</b>, retención urinaria, íleo, delirio', 'Antihistamínicos, antidepresivos tricíclicos, atropina'],
      ['Colinérgico', 'Miosis, bradicardia, broncorrea, sialorrea, lagrimeo, diarrea, vómitos, fasciculaciones', 'Organofosforados, carbamatos'],
      ['Opioide', 'Miosis puntiforme, depresión respiratoria, coma', 'Morfina, heroína, fentanilo, tramadol'],
      ['Sedante-hipnótico', 'Depresión del SNC con signos vitales casi normales', 'Benzodiacepinas, barbitúricos, alcohol'],
      ['Serotoninérgico', '<b>Clonus</b> (inducible u ocular), hiperreflexia, agitación, hipertermia, diarrea', 'ISRS + tramadol, linezolid, IMAO'],
    ]) + '<div class="cat">Antídotos</div>' + tbl(['Tóxico', 'Antídoto', 'Notas'], [
      ['Paracetamol', '<b>N-acetilcisteína</b>', '150 mg/kg en 1 h → 50 mg/kg en 4 h → 100 mg/kg en 16 h. Nomograma de Rumack-Matthew (≥4 h)'],
      ['Opioides', '<b>Naloxona</b>', '0,04–0,4 mg IV titulada'],
      ['Benzodiacepinas', 'Flumazenilo', '0,2 mg IV; evitar en consumo crónico, epilepsia o coingesta de tricíclicos'],
      ['Organofosforados / carbamatos', '<b>Atropina</b> + pralidoxima', 'Atropina 1–2 mg IV, doblar cada 5 min hasta secar secreciones'],
      ['Anticoagulantes cumarínicos', 'Vitamina K + complejo protrombínico', 'Vitamina K 10 mg IV lenta si hay sangrado'],
      ['Heparina no fraccionada', 'Protamina', '1 mg por cada 100 U de heparina (máx. 50 mg)'],
      ['Dabigatrán', 'Idarucizumab', '5 g IV'],
      ['Anti-Xa (rivaroxabán, apixabán)', 'Andexanet alfa o complejo protrombínico', 'Según disponibilidad'],
      ['Metanol / etilenglicol', 'Fomepizol (o etanol)', '± hemodiálisis'],
      ['Cianuro (humo de incendios)', 'Hidroxocobalamina', '5 g IV'],
      ['Monóxido de carbono', 'O2 al 100%', 'Cámara hiperbárica si es grave o embarazada'],
      ['Betabloqueantes', 'Glucagón', '3–10 mg IV; insulina a dosis altas'],
      ['Antagonistas del calcio', 'Calcio IV + insulina a dosis altas', 'Vasopresores'],
      ['Digoxina', 'Anticuerpos antidigoxina (Fab)', 'Arritmias graves, K &gt;5–6'],
      ['Antidepresivos tricíclicos', 'Bicarbonato sódico', '1–2 mEq/kg si QRS &gt;100 ms o arritmias'],
      ['Anestésicos locales', 'Emulsión lipídica 20%', '1,5 mL/kg en bolo'],
      ['Isoniazida', 'Piridoxina', '1 g por cada g ingerido (5 g si desconocido)'],
      ['Hierro', 'Deferoxamina', 'IV en intoxicación grave'],
      ['Metahemoglobinemia', 'Azul de metileno', '1–2 mg/kg IV'],
      ['Sulfonilureas', 'Octreotida + glucosa', '50 mcg SC cada 6–8 h'],
      ['Anticolinérgicos', 'Fisostigmina', 'Con monitorización; contraindicada si QRS ancho'],
    ]) + '<div class="note"><b>Chile · CITUC</b> (Centro de Información Toxicológica de la Pontificia Universidad Católica de Chile, atención 24/7): Emergencias toxicológicas <b>+56 2 2635 3800</b> · Emergencias químicas <b>+56 2 2247 3600</b>.</div>';
  },
});

/* ---------- Valores de laboratorio ---------- */
const LAB = [
  ['Hemograma', 'Hemoglobina', 'H 13,5–17,5 · M 12–16 g/dL'], ['Hemograma', 'Hematocrito', 'H 41–53% · M 36–46%'], ['Hemograma', 'VCM', '80–100 fL'], ['Hemograma', 'HCM / CHCM', '27–33 pg · 32–36 g/dL'], ['Hemograma', 'ADE (RDW)', '11,5–14,5%'],
  ['Hemograma', 'Leucocitos', '4.500–11.000/µL'], ['Hemograma', 'Neutrófilos', '1.800–7.700/µL (40–70%)'], ['Hemograma', 'Linfocitos', '1.000–4.800/µL (20–40%)'], ['Hemograma', 'Eosinófilos', '&lt;500/µL'], ['Hemograma', 'Plaquetas', '150.000–450.000/µL'],
  ['Hemograma', 'Reticulocitos', '0,5–2,5%'], ['Hemograma', 'VHS', 'H &lt;15–20 · M &lt;20–30 mm/h (aumenta con la edad)'],
  ['Coagulación', 'Tiempo de protrombina', '11–13,5 s'], ['Coagulación', 'INR', '0,8–1,2 (anticoagulado: 2–3)'], ['Coagulación', 'TTPK (TTPA)', '25–35 s'], ['Coagulación', 'Fibrinógeno', '200–400 mg/dL'], ['Coagulación', 'Dímero D', '&lt;500 ng/mL FEU (&gt;50 años: edad × 10)'],
  ['Electrolitos y renal', 'Sodio', '135–145 mEq/L'], ['Electrolitos y renal', 'Potasio', '3,5–5,0 mEq/L'], ['Electrolitos y renal', 'Cloro', '98–106 mEq/L'], ['Electrolitos y renal', 'Bicarbonato', '22–26 mEq/L'],
  ['Electrolitos y renal', 'Calcio total', '8,5–10,5 mg/dL'], ['Electrolitos y renal', 'Calcio iónico', '4,5–5,3 mg/dL (1,12–1,32 mmol/L)'], ['Electrolitos y renal', 'Magnesio', '1,7–2,4 mg/dL'], ['Electrolitos y renal', 'Fósforo', '2,5–4,5 mg/dL'],
  ['Electrolitos y renal', 'Creatinina', 'H 0,7–1,3 · M 0,6–1,1 mg/dL'], ['Electrolitos y renal', 'BUN', '7–20 mg/dL'], ['Electrolitos y renal', 'Urea', '15–45 mg/dL'], ['Electrolitos y renal', 'Ácido úrico', 'H 3,4–7,0 · M 2,4–6,0 mg/dL'], ['Electrolitos y renal', 'Osmolalidad plasmática', '275–295 mOsm/kg'],
  ['Glucosa', 'Glucemia en ayunas', '70–99 mg/dL (prediabetes 100–125; diabetes ≥126)'], ['Glucosa', 'HbA1c', 'Seguimiento DM2 MINSAL/ISP: meta habitual &lt;7% (criterio diagnóstico ADA ≥6,5%; en Chile el ISP/MINSAL diagnostica por glicemia en ayunas o PTGO)'], ['Glucosa', 'Glucosa 2 h tras SOG/PTGO 75 g', '&lt;140 mg/dL (diabetes ≥200)'],
  ['Hígado y páncreas', 'AST (GOT)', '10–40 U/L'], ['Hígado y páncreas', 'ALT (GPT)', '7–40 U/L'], ['Hígado y páncreas', 'Fosfatasa alcalina', '40–130 U/L'], ['Hígado y páncreas', 'GGT', 'H &lt;60 · M &lt;40 U/L'],
  ['Hígado y páncreas', 'Bilirrubina total', '0,3–1,2 mg/dL'], ['Hígado y páncreas', 'Bilirrubina directa', '&lt;0,3 mg/dL'], ['Hígado y páncreas', 'Albúmina', '3,5–5,0 g/dL'], ['Hígado y páncreas', 'Proteínas totales', '6,0–8,3 g/dL'],
  ['Hígado y páncreas', 'Amilasa', '30–110 U/L'], ['Hígado y páncreas', 'Lipasa', '&lt;60 U/L (varía según la técnica)'], ['Hígado y páncreas', 'LDH', '140–280 U/L'],
  ['Gases arteriales', 'pH', '7,35–7,45'], ['Gases arteriales', 'PaCO2', '35–45 mmHg'], ['Gases arteriales', 'PaO2', '80–100 mmHg (nivel del mar)'], ['Gases arteriales', 'HCO3', '22–26 mEq/L'], ['Gases arteriales', 'Exceso de base', '−2 a +2'], ['Gases arteriales', 'Lactato', '&lt;2 mmol/L'], ['Gases arteriales', 'Anion gap', '8–12 mEq/L'],
  ['Lípidos', 'Colesterol total', '&lt;200 mg/dL'], ['Lípidos', 'LDL', '&lt;100 mg/dL (objetivo según riesgo: &lt;70 o &lt;55)'], ['Lípidos', 'HDL', 'H &gt;40 · M &gt;50 mg/dL'], ['Lípidos', 'Triglicéridos', '&lt;150 mg/dL'],
  ['Tiroides', 'TSH', '0,4–4,0 mU/L'], ['Tiroides', 'T4 libre', '0,8–1,8 ng/dL'], ['Tiroides', 'T3 total', '80–200 ng/dL'],
  ['Cardíacos', 'Troponina', '&lt; percentil 99 del laboratorio'], ['Cardíacos', 'BNP', '&lt;100 pg/mL (IC improbable)'], ['Cardíacos', 'NT-proBNP', '&lt;300 pg/mL descarta IC aguda'], ['Cardíacos', 'CK total', '30–200 U/L'],
  ['Inflamación', 'PCR', '&lt;0,5 mg/dL (&lt;5 mg/L)'], ['Inflamación', 'Procalcitonina', '&lt;0,1 ng/mL (&gt;0,5 sugiere infección bacteriana)'],
  ['Hierro y vitaminas', 'Ferritina', 'H 30–400 · M 15–150 ng/mL'], ['Hierro y vitaminas', 'Hierro sérico', '60–170 µg/dL'], ['Hierro y vitaminas', 'Saturación de transferrina', '20–50%'], ['Hierro y vitaminas', 'Vitamina B12', '200–900 pg/mL'], ['Hierro y vitaminas', 'Ácido fólico', '&gt;4 ng/mL'], ['Hierro y vitaminas', 'Vitamina D (25-OH)', '30–100 ng/mL (deficiencia &lt;20)'],
  ['Orina', 'Densidad', '1,005–1,030'], ['Orina', 'pH urinario', '4,5–8'], ['Orina', 'Cociente albúmina/creatinina', '&lt;30 mg/g'], ['Orina', 'Sedimento', 'Hematíes &lt;3/campo · leucocitos &lt;5/campo'], ['Orina', 'Diuresis', '0,5–1 mL/kg/h (oliguria &lt;0,5 mL/kg/h)'],
  ['LCR', 'Presión de apertura', '10–20 cmH2O'], ['LCR', 'Células', '&lt;5/µL (mononucleares)'], ['LCR', 'Proteínas', '15–45 mg/dL'], ['LCR', 'Glucosa', '45–80 mg/dL (&gt;60% de la glucemia)'],
  ['Signos vitales (adulto)', 'Frecuencia cardíaca', '60–100 lpm'], ['Signos vitales (adulto)', 'Frecuencia respiratoria', '12–20 rpm'], ['Signos vitales (adulto)', 'Presión arterial', 'Óptima &lt;120/80 · HTA MINSAL/GES ≥140/90 mmHg (meta &lt;130/80 en DM2 según guías MINSAL, o umbral AHA/ACC)'], ['Signos vitales (adulto)', 'Temperatura', '36,1–37,2 °C (fiebre ≥38,0)'], ['Signos vitales (adulto)', 'SpO2', '≥94% (EPOC: 88–92%)'],
];
addTool({
  id: 'lab', cat: 'ref', sec: RF_R, ic: '', n: 'Valores de laboratorio', d: 'Rangos de referencia del adulto con buscador', k: 'laboratorio valores normales referencia rangos hemograma bioquimica',
  render(b) {
    b.innerHTML = '<div class="lsearch"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="lq" type="search" placeholder="Buscar parámetro…" autocomplete="off"></div><div id="lt"></div><div class="note">Rangos orientativos de adulto: cada laboratorio (incluido el Laboratorio Clínico HRT) publica sus valores de referencia según su metodología. Criterios metabólicos y cardiovasculares contrastados con guías clínicas MINSAL e ISP de Chile.</div>';
    const draw = () => {
      const q = normTxt(b.querySelector('#lq').value.trim());
      const rows = LAB.filter((r) => !q || normTxt(r[0] + ' ' + r[1]).includes(q));
      let h = '';
      [...new Set(rows.map((r) => r[0]))].forEach((s) => { h += '<div class="cat">' + s + '</div>' + tbl(['Parámetro', 'Referencia'], rows.filter((r) => r[0] === s).map((r) => [r[1], r[2]])); });
      b.querySelector('#lt').innerHTML = h || '<p class="note">Sin resultados.</p>';
    };
    b.querySelector('#lq').oninput = draw;
    draw();
  },
});

addTool({
  id: 'vitped', cat: 'ref', sec: RF_R, ic: '', n: 'Signos vitales pediátricos', d: 'FC, FR y PAS normales por edad; fórmulas rápidas', k: 'pediatria signos vitales frecuencia cardiaca respiratoria presion edad nino peso estimado',
  render(b) {
    b.innerHTML = tbl(['Edad', 'FC (lpm)', 'FR (rpm)', 'PAS (mmHg)'], [
      ['Recién nacido (&lt;1 mes)', '100–205', '30–60', '60–84'], ['Lactante (1–12 m)', '100–180', '30–53', '72–104'], ['1–2 años', '98–140', '22–37', '86–106'],
      ['Preescolar (3–5 a)', '80–120', '20–28', '89–112'], ['Escolar (6–11 a)', '75–118', '18–25', '97–115'], ['Adolescente (12–15 a)', '60–100', '12–20', '110–131'],
    ]) + boxH('Fórmulas útiles', ['Hipotensión (1–10 años): PAS &lt; <b>70 + 2 × edad</b> (años). Menores de 1 año: PAS &lt;70; mayores de 10: &lt;90.', 'Peso estimado (1–10 años): <b>(edad + 4) × 2</b> kg.', 'Tubo endotraqueal con balón: <b>edad/4 + 3,5</b> mm de diámetro interno; profundidad ≈ 3 × diámetro.', 'Diuresis normal: 1–2 mL/kg/h en lactantes, 1 mL/kg/h en niños.']) + '<div class="note">Rangos en vigilia (PALS 2020). Fiebre, dolor y llanto elevan FC y FR.</div>';
  },
});

addTool({
  id: 'o2', cat: 'ref', sec: RF_R, ic: '', n: 'Oxigenoterapia', d: 'Dispositivos, flujos, FiO2 aproximada y objetivos de SpO2', k: 'oxigeno fio2 canula nasal venturi mascarilla reservorio alto flujo',
  render(b) {
    b.innerHTML = tbl(['Dispositivo', 'Flujo', 'FiO2 aprox.'], [
      ['Cánula nasal', '1–6 L/min', '24–44% (≈ +4% por litro)'], ['Mascarilla simple', '5–10 L/min', '35–55%'], ['Mascarilla Venturi', 'Según la válvula', '24–60% (fija y precisa)'],
      ['Mascarilla con reservorio', '10–15 L/min', '60–90%'], ['Cánula nasal de alto flujo', '30–60 L/min', '21–100% (ajustable)'], ['VMNI (CPAP/BiPAP)', '—', 'Hasta 100%'],
    ]) + boxH('Objetivos de SpO2', ['General: <b>94–98%</b>.', 'Riesgo de hipercapnia (EPOC, obesidad-hipoventilación, neuromuscular): <b>88–92%</b>.', 'No dar O2 a pacientes no hipoxémicos (p. ej., SCA con SpO2 ≥90%).', 'Intoxicación por CO: O2 al 100% (la SpO2 es falsamente normal).']) +
      boxH('Cuándo escalar', ['Trabajo respiratorio aumentado, FR &gt;30, SpO2 baja pese a reservorio → alto flujo / VMNI / valorar intubación.', 'Gasometría si hay riesgo de hipercapnia o deterioro.']);
  },
});

addTool({
  id: 'ecg', cat: 'ref', sec: RF_R, ic: '', n: 'Lectura sistemática del ECG', d: 'Ritmo, frecuencia, eje, intervalos, isquemia e hipertrofia', k: 'ecg electrocardiograma lectura eje intervalos pr qrs qt hipertrofia isquemia',
  render(b) {
    b.innerHTML = boxH('1. Calibración y ritmo', ['Velocidad 25 mm/s; 10 mm = 1 mV.', 'Sinusal: P positiva en I, II y aVF, negativa en aVR, cada P seguida de QRS, PR constante.']) +
      boxH('2. Frecuencia', ['Ritmo regular: <b>300 ÷ cuadros grandes</b> entre R y R (o 1.500 ÷ cuadros pequeños).', 'Irregular: n.º de QRS en 10 s (tira completa) × 6.']) +
      boxH('3. Eje', ['I y aVF positivos: eje normal (−30° a +90°).', 'I positivo y aVF negativo: mira II (si es negativo, desviación izquierda).', 'I negativo y aVF positivo: desviación derecha.']) +
      boxH('4. Intervalos', ['PR 120–200 ms (3–5 cuadros pequeños). &gt;200 = BAV de 1.er grado; &lt;120 = preexcitación.', 'QRS &lt;120 ms. ≥120: bloqueo de rama (BRD: rSR\' en V1; BRI: R ancha en V6, QS en V1), ritmo ventricular, hiperpotasemia.', 'QTc &lt;450 ms (H) / &lt;460 ms (M): usa la calculadora de QTc.']) +
      boxH('5. Onda P', ['Crecimiento auricular derecho: P &gt;2,5 mm en II.', 'Crecimiento auricular izquierdo: P &gt;120 ms bimodal en II o negativa profunda en V1.']) +
      boxH('6. QRS: hipertrofia y Q patológicas', ['HVI (Sokolow-Lyon): S en V1 + R en V5 o V6 &gt;35 mm.', 'HVD: R &gt; S en V1 con desviación derecha del eje.', 'Q patológica: &gt;40 ms o &gt;25% de la R (necrosis).']) +
      boxH('7. ST y onda T', ['Elevación del ST en ≥2 derivaciones contiguas: ≥1 mm (≥2 mm en V2–V3 en hombres; 1,5 mm en mujeres) → IAMCEST.', 'Territorios: <b>V1–V4</b> anterior (DA) · <b>I, aVL, V5–V6</b> lateral (Cx) · <b>II, III, aVF</b> inferior (CD) · descenso en V1–V3 → posterior.', 'Pericarditis: ascenso del ST difuso, cóncavo, con descenso del PR.', 'Hiperpotasemia: T picudas → PR largo, P aplanada → QRS ancho → onda sinusoidal.']);
  },
});

/* ---------- Exploración neurológica ---------- */
addTool({
  id: 'pares', cat: 'ref', sec: RF_N, ic: '', n: 'Pares craneales', d: 'Función, exploración y signos de lesión de los 12 pares', k: 'pares craneales nervios craneales exploracion neurologica',
  render(b) {
    b.innerHTML = tbl(['Par', 'Función', 'Exploración · lesión'], [
      ['I Olfatorio', 'Olfato', 'Olores no irritantes por cada fosa · anosmia (TCE, Parkinson, infecciones virales)'],
      ['II Óptico', 'Visión', 'Agudeza, campos, fondo de ojo, reflejo fotomotor (aferente) · defectos campimétricos, pupila de Marcus Gunn'],
      ['III Oculomotor', 'Músculos extraoculares (salvo RL y OS), elevador del párpado, miosis y acomodación', 'Motilidad, pupilas · ojo «abajo y afuera», ptosis, midriasis (compresión: aneurisma de comunicante posterior, herniación uncal)'],
      ['IV Troclear', 'Oblicuo superior (mirar abajo y adentro)', 'Diplopía vertical al bajar escaleras; inclina la cabeza al lado sano'],
      ['V Trigémino', 'Sensibilidad facial; masticación', 'Sensibilidad V1–V3, reflejo corneal, maseteros · neuralgia del trigémino'],
      ['VI Abducens', 'Recto lateral (abducción)', 'Diplopía horizontal; ojo desviado hacia dentro · falso signo localizador en hipertensión intracraneal'],
      ['VII Facial', 'Mímica facial, gusto 2/3 anteriores, lagrimal y salivales', 'Cejas, cerrar ojos, sonreír · periférica (toda la hemicara) vs central (respeta la frente)'],
      ['VIII Vestibulococlear', 'Audición y equilibrio', 'Weber, Rinne, HINTS, Dix-Hallpike · hipoacusia, vértigo, nistagmo'],
      ['IX Glosofaríngeo', 'Sensibilidad faríngea, gusto 1/3 posterior, parótida', 'Reflejo nauseoso (aferente)'],
      ['X Vago', 'Paladar, faringe, laringe; parasimpático visceral', 'Elevación del velo, voz, deglución · úvula desviada al lado sano, disfonía'],
      ['XI Accesorio', 'ECM y trapecio', 'Girar la cabeza y encoger los hombros contra resistencia'],
      ['XII Hipogloso', 'Músculos de la lengua', 'Protrusión lingual · desviación HACIA el lado lesionado, atrofia, fasciculaciones'],
    ]) + '<div class="note">Mnemotecnia de tipo (S sensitivo, M motor, B ambos), del I al XII: «Some Say Marry Money But My Brother Says Big Brains Matter More».</div>';
  },
});

addTool({
  id: 'derma', cat: 'ref', sec: RF_N, ic: '', n: 'Raíces: dermatomas, miotomas y reflejos', d: 'Exploración radicular + escala MRC y graduación de reflejos', k: 'dermatomas miotomas reflejos osteotendinosos radiculopatia mrc fuerza',
  render(b) {
    b.innerHTML = tbl(['Raíz', 'Motor', 'Sensibilidad', 'Reflejo'], [
      ['C5', 'Abducción del hombro (deltoides), flexión del codo', 'Cara lateral del hombro y brazo', 'Bicipital (C5–C6)'],
      ['C6', 'Extensión de la muñeca', 'Pulgar e índice, borde radial del antebrazo', 'Estilorradial (C5–C6)'],
      ['C7', 'Extensión del codo (tríceps) y de los dedos', 'Dedo medio', 'Tricipital (C7)'],
      ['C8', 'Flexión de los dedos', 'Anular y meñique, borde cubital', '—'],
      ['T1', 'Abducción de los dedos (interóseos)', 'Cara medial del brazo', '—'],
      ['T4 / T10', '—', 'Pezón / ombligo', 'Cutáneos abdominales (T8–T12)'],
      ['L2', 'Flexión de la cadera (psoas)', 'Cara anterior y superior del muslo', 'Cremastérico (L1–L2)'],
      ['L3', 'Extensión de la rodilla (cuádriceps)', 'Cara anteromedial del muslo y rodilla', 'Rotuliano (L3–L4)'],
      ['L4', 'Dorsiflexión del tobillo (tibial anterior)', 'Cara medial de la pierna y maléolo medial', 'Rotuliano'],
      ['L5', 'Extensión del dedo gordo; eversión e inversión', 'Dorso del pie y 1.er espacio', '(Isquiotibial medial)'],
      ['S1', 'Flexión plantar (de puntillas)', 'Borde lateral y planta del pie', 'Aquíleo (S1)'],
      ['S2–S4', 'Esfínteres', 'Periné (silla de montar)', 'Anal y bulbocavernoso'],
    ]) + '<div class="cat">Fuerza muscular (escala MRC)</div>' + tbl(['Grado', 'Descripción'], [
      ['0', 'Sin contracción'], ['1', 'Contracción visible o palpable, sin movimiento'], ['2', 'Movimiento sin vencer la gravedad'], ['3', 'Vence la gravedad, no la resistencia'], ['4', 'Vence resistencia moderada'], ['5', 'Fuerza normal'],
    ]) + '<div class="cat">Reflejos osteotendinosos</div>' + tbl(['Grado', 'Significado'], [
      ['0', 'Ausente'], ['1+', 'Disminuido'], ['2+', 'Normal'], ['3+', 'Vivo / aumentado'], ['4+', 'Clonus (patológico)'],
    ]) + '<div class="note">Hiperreflexia, clonus y Babinski = primera motoneurona. Hiporreflexia, atrofia y fasciculaciones = segunda motoneurona.</div>';
  },
});

addTool({
  id: 'rass', cat: 'ref', sec: RF_N, ic: '', n: 'Escala RASS', d: 'Agitación y sedación (Richmond)', k: 'rass sedacion agitacion richmond uci delirium cam-icu',
  render(b) {
    b.innerHTML = tbl(['Puntos', 'Estado', 'Descripción'], [
      ['+4', 'Combativo', 'Violento, peligro inmediato para el personal'], ['+3', 'Muy agitado', 'Se arranca tubos o catéteres; agresivo'], ['+2', 'Agitado', 'Movimientos frecuentes sin propósito; lucha con el ventilador'], ['+1', 'Inquieto', 'Ansioso, movimientos no agresivos'],
      ['0', 'Alerta y tranquilo', ''], ['−1', 'Somnoliento', 'Despierta a la voz y mantiene el contacto visual &gt;10 s'], ['−2', 'Sedación leve', 'Despierta brevemente a la voz (&lt;10 s)'], ['−3', 'Sedación moderada', 'Movimiento o apertura ocular a la voz, sin contacto visual'],
      ['−4', 'Sedación profunda', 'Sin respuesta a la voz; se mueve con estímulo físico'], ['−5', 'No despertable', 'Sin respuesta a la voz ni al estímulo físico'],
    ]) + '<div class="note">Objetivo habitual en UCI: RASS 0 a −2 (sedación ligera). Con RASS ≥ −3, evaluar delirium con CAM-ICU.</div>';
  },
});

/* ---------- Personal ---------- */
addTool({
  id: 'notas', cat: 'ref', sec: RF_P, ic: '', n: 'Mis notas', d: 'Bloc de notas guardado solo en este dispositivo', k: 'notas apuntes pendientes turno',
  noDisc: true,
  render(b) {
    b.innerHTML = '<div class="btns"><button class="btn" id="nSoap">+ Plantilla SOAP</button><button class="btn" id="nDate">+ Fecha y hora</button><button class="btn" id="nDel">Borrar todo</button></div>' +
      '<textarea class="notes" id="nTx" placeholder="Pendientes del turno, teléfonos útiles, dosis que siempre olvidas…"></textarea><div class="note" id="nSt">Se guarda automáticamente en este navegador (no se envía a ningún sitio). Evita anotar datos identificativos de pacientes.</div>';
    const tx = b.querySelector('#nTx');
    tx.value = store.get('notes', '');
    let tm = null;
    const save = () => { store.set('notes', tx.value); b.querySelector('#nSt').textContent = 'Guardado · ' + new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' }); };
    tx.oninput = () => { clearTimeout(tm); tm = setTimeout(save, 400); };
    const ins = (s) => { const p = tx.selectionStart != null ? tx.selectionStart : tx.value.length; tx.value = tx.value.slice(0, p) + s + tx.value.slice(p); tx.focus(); save(); };
    b.querySelector('#nSoap').onclick = () => ins('\nS: \nO: PA   FC   FR   T°   SpO2   \nA: \nP: \n');
    b.querySelector('#nDate').onclick = () => ins('\n— ' + new Date().toLocaleString('es', { dateStyle: 'medium', timeStyle: 'short' }) + ' —\n');
    b.querySelector('#nDel').onclick = () => { if (tx.value && confirm('¿Borrar todas las notas? No se puede deshacer.')) { tx.value = ''; save(); } };
    return () => { clearTimeout(tm); save(); };
  },
});
