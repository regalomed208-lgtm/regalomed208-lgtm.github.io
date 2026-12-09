/* ===================== FICHAS · ÓRGANOS ===================== */
I('corazon', {
  n: 'Corazón', g: 'Órganos · mediastino medio', syn: 'cardiaco auscultacion focos',
  d: 'Órgano muscular de ~300 g dentro del pericardio, con 2/3 a la izquierda de la línea media; choque de la punta en el 5.º espacio intercostal, línea medioclavicular izquierda. Cuatro cavidades y cuatro válvulas (tricúspide, pulmonar, mitral y aórtica).',
  f: 'Bomba de la circulación: gasto cardíaco = FC × volumen sistólico (~5 L/min). Conducción: nodo sinusal (60–100 lpm) → nodo AV → haz de His → ramas → Purkinje.',
  irr: 'Coronarias derecha e izquierda (se llenan en diástole); drenaje por el seno coronario a la aurícula derecha.',
  rel: 'Delante: esternón y cartílagos. Detrás: esófago (aurícula izquierda) y aorta descendente. Abajo: diafragma.',
  ex: 'Focos: aórtico (2.º EIC derecho), pulmonar (2.º EIC izquierdo), tricuspídeo (borde esternal izquierdo bajo) y mitral (ápex).',
  c: 'Síndrome coronario agudo: ECG en <10 min y troponinas. Insuficiencia cardíaca, FA, valvulopatías (estenosis aórtica: síncope, angina, disnea). Taponamiento (tríada de Beck: hipotensión, ingurgitación yugular, ruidos apagados; pulso paradójico). Pericarditis: dolor que mejora inclinándose hacia delante, ST elevado difuso.',
});
I('pulmon', {
  n: 'Pulmones', g: 'Órganos · tórax', syn: 'pulmonar lobulos pleura',
  d: 'Órganos esponjosos envueltos por la pleura. Derecho: 3 lóbulos (cisuras oblicua y horizontal). Izquierdo: 2 lóbulos (con língula) y escotadura cardíaca. Hilio: bronquio, a. pulmonar, vv. pulmonares, bronquiales y linfáticos.',
  f: 'Intercambio gaseoso en ~300–500 millones de alvéolos (~70 m²); regulación ácido-base por el CO2; filtro de émbolos; la ECA pulmonar convierte angiotensina I en II.',
  irr: 'Funcional: aa. pulmonares. Nutricia: aa. bronquiales (de la aorta).',
  rel: 'Mediastino, diafragma y pared costal; los vértices sobrepasan la clavícula (riesgo de neumotórax en accesos subclavios).',
  ex: 'Inspección, expansión, percusión (matidez = derrame/consolidación; hiperresonancia = neumotórax), murmullo vesicular, crepitantes, sibilancias.',
  c: 'El bronquio principal derecho es más vertical y ancho: aspiraciones e intubación selectiva derecha. Neumotórax a tensión: descompresión inmediata (2.º EIC línea medioclavicular o 4.º–5.º EIC línea axilar). Neumonía (CURB-65), EPOC, asma, TEP, cáncer de pulmón.',
});
I('traquea', {
  n: 'Tráquea', g: 'Órganos · vía aérea',
  d: 'Tubo de 10–12 cm con 16–20 anillos cartilaginosos en C (cerrados por detrás por el músculo traqueal), del cricoides (C6) a la carina (T4–T5).',
  f: 'Conducción del aire, aclaramiento mucociliar y reflejo tusígeno (carina muy sensible).',
  irr: 'Aa. tiroideas inferiores y bronquiales.',
  rel: 'Detrás: esófago y nn. laríngeos recurrentes. Delante: istmo tiroideo (anillos 2–4), tronco braquiocefálico y arco aórtico.',
  c: 'Desviación traqueal: al lado contrario en neumotórax a tensión o derrame masivo; al mismo lado en atelectasia. Tubo endotraqueal 2–4 cm sobre la carina. Traqueostomía (2.º–3.er anillo) vs cricotiroidotomía de urgencia. Estenosis tras intubación prolongada.',
});
I('laringe', {
  n: 'Laringe', g: 'Órganos · vía aérea', syn: 'cuerdas vocales glotis epiglotis cricotiroidea',
  d: 'Entre C3 y C6, formada por los cartílagos tiroides, cricoides (único anillo completo), epiglotis y aritenoides. Regiones: supraglotis, glotis (cuerdas vocales) y subglotis.',
  f: 'Protege la vía aérea al deglutir, permite la fonación y la tos, y conduce el aire.',
  inv: 'N. laríngeo superior (sensibilidad supraglótica; rama externa → cricotiroideo) y n. laríngeo recurrente (resto de músculos intrínsecos).',
  rel: 'Membrana cricotiroidea palpable entre tiroides y cricoides: acceso quirúrgico urgente («no puedo intubar, no puedo oxigenar»).',
  c: 'Epiglotitis (babeo, posición en trípode: no explorar la orofaringe; asegurar la vía aérea en quirófano). Crup (tos perruna, estridor; dexametasona). Cáncer laríngeo: disfonía >3 semanas en fumador → laringoscopia. Edema de glotis en anafilaxia: adrenalina IM.',
});
I('tiroides', {
  n: 'Glándula tiroides', g: 'Órganos · cuello', syn: 'tiroidea',
  d: 'Glándula de ~20 g en forma de H: dos lóbulos unidos por el istmo sobre los anillos traqueales 2–4. Envuelta por la fascia pretraqueal: asciende al tragar. Paratiroides en su cara posterior.',
  f: 'Produce T4 y T3 (metabolismo, termogénesis, desarrollo neurológico) bajo control de la TSH; las células C producen calcitonina.',
  irr: 'Aa. tiroideas superior (carótida externa) e inferior (tronco tirocervical).',
  rel: 'N. laríngeo recurrente, paratiroides, tráquea, esófago y vaina carotídea.',
  ex: 'Palpar desde atrás mientras el paciente traga.',
  c: 'Hipotiroidismo (TSH alta, T4L baja; Hashimoto) e hipertiroidismo (TSH baja; Graves, nódulo tóxico; tormenta tiroidea). Nódulo: TSH + ecografía ± PAAF. Postiroidectomía: hipocalcemia (Chvostek, Trousseau), lesión recurrencial y hematoma compresivo (abrir la herida a pie de cama).',
});
I('esofago', {
  n: 'Esófago', g: 'Órganos · digestivo',
  d: 'Tubo muscular de ~25 cm desde C6 hasta el cardias; atraviesa el diafragma en T10. Tres estrecheces: cricofaríngea, aórtica/bronquial y diafragmática.',
  f: 'Transporta el bolo por peristaltismo; el esfínter esofágico inferior impide el reflujo.',
  irr: 'Tiroideas inferiores, ramas aórticas y gástrica izquierda. Su drenaje venoso es una anastomosis portosistémica.',
  rel: 'Delante: tráquea y aurícula izquierda. Al lado: aorta. Los vagos forman el plexo esofágico.',
  c: 'ERGE y esófago de Barrett (→ adenocarcinoma). Várices esofágicas: hemorragia masiva → terlipresina, antibiótico y ligadura endoscópica. Boerhaave (rotura tras vómitos: dolor torácico, enfisema subcutáneo). Mallory-Weiss. Acalasia. Cuerpos extraños en las estrecheces. Disfagia en mayores → endoscopia.',
});
I('higado', {
  n: 'Hígado', g: 'Órganos · abdomen', syn: 'hepatico',
  d: 'La mayor glándula (~1,5 kg), en el hipocondrio derecho y epigastrio. Lóbulos derecho, izquierdo, caudado y cuadrado; 8 segmentos de Couinaud. Hilio con la tríada portal.',
  f: 'Metabolismo de glúcidos, lípidos y proteínas; síntesis de albúmina y factores de coagulación; bilis; detoxificación y metabolismo de fármacos; depósito de glucógeno, vitaminas y hierro.',
  irr: 'Doble aporte: vena porta (~75%) y arteria hepática (~25%). Drena por las venas hepáticas a la VCI.',
  rel: 'Diafragma, vesícula, estómago, duodeno, riñón derecho y ángulo hepático del colon.',
  ex: 'Borde palpable en inspiración bajo el reborde costal derecho; matidez de 6–12 cm en la línea medioclavicular.',
  c: 'Cirrosis (Child-Pugh, MELD-Na), hepatitis, fallo hepático agudo (paracetamol → N-acetilcisteína), hepatocarcinoma (cribado ecográfico semestral en cirróticos), absceso hepático, trauma hepático. Encefalopatía hepática: lactulosa ± rifaximina.',
});
I('vesicula', {
  n: 'Vesícula biliar', g: 'Órganos · vías biliares', syn: 'colecistitis colelitiasis murphy',
  d: 'Saco piriforme de 7–10 cm en la cara inferior del hígado (fondo, cuerpo y cuello); el conducto cístico se une al hepático común para formar el colédoco.',
  f: 'Almacena y concentra la bilis; se contrae con la colecistoquinina tras comidas grasas.',
  irr: 'A. cística (rama de la hepática derecha), en el triángulo de Calot.',
  ex: 'Signo de Murphy: se interrumpe la inspiración al palpar el punto cístico.',
  c: 'Cólico biliar, colecistitis aguda (fiebre, Murphy +, ecografía; criterios de Tokio), coledocolitiasis, colangitis (tríada de Charcot: fiebre, ictericia, dolor; péntada de Reynolds con hipotensión y confusión → CPRE urgente), pancreatitis biliar. Vesícula palpable indolora + ictericia: sospechar cáncer periampular (Courvoisier).',
});
I('estomago', {
  n: 'Estómago', g: 'Órganos · digestivo', syn: 'gastrico',
  d: 'Porción más dilatada del tubo digestivo (epigastrio e hipocondrio izquierdo): cardias, fondo, cuerpo, antro y píloro; curvaturas mayor y menor.',
  f: 'Almacena y mezcla el alimento; HCl y pepsina; factor intrínseco (absorción de B12); gastrina y grelina.',
  irr: 'Gástricas izquierda y derecha, gastroepiploicas y gástricas cortas.',
  rel: 'Hígado, diafragma, bazo, páncreas (detrás), colon transverso y riñón izquierdo.',
  c: 'Úlcera péptica (H. pylori, AINE): hemorragia digestiva alta (Glasgow-Blatchford, IBP IV, endoscopia <24 h) o perforación (neumoperitoneo). Cáncer gástrico (ganglio de Virchow). Estenosis hipertrófica del píloro en lactantes (vómitos en proyectil, alcalosis hipoclorémica). Comprobar siempre la posición de la sonda nasogástrica.',
});
I('duodeno', {
  n: 'Duodeno', g: 'Órganos · digestivo',
  d: 'Primera porción del intestino delgado (~25 cm) en forma de C alrededor de la cabeza del páncreas: bulbo, descendente (papila de Vater), horizontal y ascendente hasta el ángulo de Treitz. Mayormente retroperitoneal.',
  f: 'Neutraliza el quimo con bicarbonato, recibe bilis y jugo pancreático; absorbe hierro y calcio; secreta CCK y secretina.',
  irr: 'Pancreaticoduodenales superiores (gastroduodenal) e inferiores (AMS).',
  rel: 'Páncreas, vesícula, hígado, riñón derecho, VCI y aorta.',
  c: 'Úlcera duodenal (dolor que mejora con la comida); la posterior puede erosionar la a. gastroduodenal. El ángulo de Treitz separa hemorragia digestiva alta de baja. Atresia duodenal (doble burbuja; síndrome de Down). Hematoma duodenal por cinturón o manillar.',
});
I('pancreas', {
  n: 'Páncreas', g: 'Órganos · retroperitoneo', syn: 'pancreatitis',
  d: 'Glándula retroperitoneal de ~15 cm detrás del estómago (L1–L2): cabeza (en el marco duodenal, con el proceso uncinado), cuello, cuerpo y cola (hilio esplénico). Conductos de Wirsung y Santorini.',
  f: 'Exocrina: amilasa, lipasa, tripsina y bicarbonato. Endocrina (islotes): insulina, glucagón y somatostatina.',
  irr: 'Pancreaticoduodenales y ramas de la a. esplénica.',
  rel: 'Estómago, duodeno, bazo, riñón izquierdo, aorta, VCI, vasos mesentéricos superiores, porta y colédoco.',
  c: 'Pancreatitis aguda (biliar o alcohólica): dolor epigástrico en cinturón irradiado a la espalda, lipasa >3 veces el normal; fluidos, analgesia; gravedad con BISAP; signos de Grey-Turner y Cullen. Cáncer de cabeza: ictericia indolora. Pancreatitis crónica: esteatorrea, diabetes, calcificaciones.',
});
I('bazo', {
  n: 'Bazo', g: 'Órganos · abdomen', syn: 'esplenico esplenomegalia',
  d: 'Órgano linfoide intraperitoneal en el hipocondrio izquierdo, entre las costillas 9 y 11; ~150 g y ~12 cm. Normalmente no palpable.',
  f: 'Elimina hematíes envejecidos (pulpa roja); defensa frente a bacterias encapsuladas (pulpa blanca); reserva de ~1/3 de las plaquetas.',
  irr: 'A. esplénica (tronco celíaco); drena por la v. esplénica a la porta.',
  rel: 'Diafragma, estómago, riñón izquierdo, cola del páncreas y ángulo esplénico del colon.',
  c: 'El órgano más lesionado en el trauma abdominal cerrado (fracturas costales bajas izquierdas): hemoperitoneo, signo de Kehr; eco FAST; tratamiento conservador si está estable. Esplenomegalia (mononucleosis: evitar deportes de contacto 3–4 semanas). Tras esplenectomía: vacunas contra neumococo, meningococo y Haemophilus; riesgo de sepsis fulminante.',
});
I('rinon', {
  n: 'Riñones', g: 'Órganos · retroperitoneo', syn: 'renal',
  d: 'Órganos retroperitoneales (~12 cm, ~150 g) entre T12 y L3; el derecho algo más bajo. Corteza, médula (pirámides), cálices y pelvis; ~1 millón de nefronas cada uno. Fascia de Gerota. Hilio, de delante atrás: vena, arteria y pelvis.',
  f: 'Filtración (TFG ~120 mL/min) y excreción; equilibrio hidroelectrolítico y ácido-base; regulación de la PA (renina-angiotensina-aldosterona); eritropoyetina; activación de la vitamina D.',
  irr: 'Aa. renales (~20–25% del gasto cardíaco).',
  rel: 'Derecho: hígado, duodeno y ángulo hepático. Izquierdo: bazo, estómago, páncreas y colon descendente. Detrás: diafragma, 12.ª costilla, psoas y cuadrado lumbar.',
  ex: 'Puñopercusión lumbar en el ángulo costovertebral.',
  c: 'Lesión renal aguda (prerrenal, renal, posrenal; KDIGO). ERC (TFG por CKD-EPI + albuminuria). Cólico renal (TC sin contraste). Pielonefritis (fiebre, dolor lumbar). Poliquistosis. Carcinoma renal. Ajustar las dosis de fármacos a la TFG.',
});
I('suprarrenal', {
  n: 'Glándulas suprarrenales', g: 'Órganos · retroperitoneo', syn: 'adrenal',
  d: 'Glándulas sobre el polo superior de cada riñón (derecha piramidal, izquierda semilunar). Corteza (zonas glomerular, fascicular y reticular) y médula.',
  f: 'Corteza: aldosterona, cortisol y andrógenos («sal, azúcar y sexo»). Médula: adrenalina y noradrenalina.',
  irr: 'Aa. suprarrenales superior, media e inferior. Vena derecha → VCI; izquierda → v. renal izquierda.',
  c: 'Crisis suprarrenal (shock refractario, hiponatremia, hiperpotasemia, hipoglucemia) → hidrocortisona 100 mg IV inmediata. Cushing. Hiperaldosteronismo primario (HTA + hipopotasemia). Feocromocitoma (cefalea, sudoración, palpitaciones + HTA). Incidentaloma. Waterhouse-Friderichsen.',
});
I('ureter', {
  n: 'Uréteres', g: 'Órganos · vía urinaria', syn: 'colico renal',
  d: 'Conductos de 25–30 cm de la pelvis renal a la vejiga; descienden sobre el psoas y cruzan los vasos ilíacos. Estrecheces: unión pieloureteral, cruce ilíaco y unión ureterovesical (la más estrecha).',
  f: 'Transportan la orina a la vejiga por peristaltismo.',
  rel: 'En la mujer pasa bajo la a. uterina junto al cuello uterino; en el varón bajo el conducto deferente.',
  c: 'Cólico renal: dolor lumbar intenso irradiado a la ingle y hematuria; cálculos ≤5 mm suelen expulsarse. Obstrucción + fiebre = urgencia urológica (nefrostomía o catéter doble J). Lesión iatrogénica en histerectomía. Reflujo vesicoureteral en niños.',
});
I('vejiga', {
  n: 'Vejiga urinaria', g: 'Órganos · pelvis', syn: 'globo vesical sonda',
  d: 'Reservorio muscular (detrusor) detrás de la sínfisis del pubis; trígono vesical. Capacidad ~400–600 mL. Llena se palpa en el hipogastrio (globo vesical).',
  f: 'Almacena y vacía la orina. Parasimpático (S2–S4) contrae el detrusor; simpático (T10–L2) lo relaja y cierra el cuello; el n. pudendo controla el esfínter externo.',
  irr: 'Aa. vesicales superior e inferior.',
  rel: 'Varón: recto, vesículas seminales y próstata. Mujer: útero y vagina.',
  c: 'Retención urinaria (HBP, anticolinérgicos, posoperatorio): sondaje; ecografía del residuo. Rotura vesical en fractura de pelvis. Cáncer de vejiga: hematuria indolora en fumador → cistoscopia. No sondar si hay sangre en el meato tras trauma pélvico (posible lesión uretral).',
});
I('intestino_delgado', {
  n: 'Intestino delgado', g: 'Órganos · digestivo', syn: 'yeyuno ileon',
  d: 'Unos 6 m desde el ángulo de Treitz hasta la válvula ileocecal: yeyuno (2/5 proximales, más ancho, vasos rectos largos) e íleon (3/5 distales, más arcadas, placas de Peyer). Suspendido por el mesenterio.',
  f: 'Digestión final y absorción de nutrientes (vellosidades); el íleon terminal absorbe B12 y sales biliares.',
  irr: 'A. mesentérica superior (yeyunales e ileales).',
  c: 'Obstrucción intestinal (adherencias, hernias): dolor cólico, vómitos, distensión, ausencia de gases; SNG y dieta absoluta. Isquemia mesentérica. Enfermedad de Crohn (íleon terminal). Divertículo de Meckel (sangrado indoloro en niños). Celiaquía. Íleo paralítico posoperatorio.',
});
I('colon', {
  n: 'Colon', g: 'Órganos · digestivo', syn: 'intestino grueso ciego sigma',
  d: 'Unos 1,5 m: ciego, ascendente, ángulo hepático, transverso, ángulo esplénico, descendente y sigma. Tenias, haustras y apéndices epiploicos.',
  f: 'Absorbe agua y electrolitos, forma y almacena las heces; fermentación bacteriana.',
  irr: 'AMS (hasta 2/3 del transverso) y AMI (resto); arcada marginal de Drummond.',
  c: 'Cáncer colorrectal (cribado desde 45–50 años; derecho → anemia ferropénica; izquierdo → cambio del ritmo y obstrucción). Diverticulitis (fosa ilíaca izquierda). Vólvulo de sigma. Colitis isquémica. Enfermedad inflamatoria. C. difficile. Ciego >12 cm: riesgo de perforación.',
});
I('apendice', {
  n: 'Apéndice vermiforme', g: 'Órganos · digestivo', syn: 'apendicitis mcburney',
  d: 'Divertículo tubular ciego de 6–10 cm en la cara posteromedial del ciego, donde convergen las tenias; posición variable (retrocecal la más frecuente, pélvica…).',
  f: 'Tejido linfoide asociado a mucosa; posible reservorio de flora.',
  irr: 'A. apendicular (rama de la ileocólica).',
  ex: 'Punto de McBurney: unión del tercio lateral con los 2/3 mediales de la línea EIAS–ombligo.',
  c: 'Apendicitis: dolor periumbilical que migra a la fosa ilíaca derecha, anorexia, náuseas, fiebre, leucocitosis. Signos de Blumberg, Rovsing, psoas y obturador. Escala de Alvarado. Ecografía (niños, embarazadas) o TC. En el embarazo el dolor puede ser más alto.',
});
I('recto', {
  n: 'Recto y canal anal', g: 'Órganos · pelvis', syn: 'ano tacto rectal hemorroides',
  d: 'Porción final del intestino (12–15 cm) desde S3 hasta el canal anal. La línea pectínea divide una zona superior visceral (indolora) de una inferior somática (dolorosa).',
  f: 'Almacena las heces y controla la defecación: esfínter interno (involuntario) y externo (voluntario, n. pudendo).',
  irr: 'Aa. rectales superior (AMI), media (ilíaca interna) e inferior (pudenda interna); drenaje venoso portosistémico.',
  rel: 'Varón: vejiga, vesículas seminales, próstata. Mujer: útero y vagina (fondo de saco de Douglas).',
  ex: 'Tacto rectal: tono del esfínter, próstata, masas, sangre y heces.',
  c: 'Hemorroides internas (indoloras, sangrado rojo) vs externas (dolorosas al trombosarse). Fisura anal (dolor intenso, línea media posterior). Absceso y fístula perianal. Cáncer de recto (rectorragia, tenesmo). Pérdida del tono anal en la compresión medular o la cauda equina.',
});
I('globo_ocular', {
  n: 'Globo ocular', g: 'Órganos · órbita', syn: 'ojo retina cornea',
  d: 'Esfera de ~24 mm con tres capas: externa (esclera y córnea), media o úvea (coroides, cuerpo ciliar, iris) e interna (retina). Cámaras anterior y posterior (humor acuoso), cristalino y vítreo.',
  f: 'Visión: córnea y cristalino enfocan la luz sobre la retina (bastones y conos; fóvea para la visión central).',
  inv: 'II (visión). III (rectos superior, inferior y medial, oblicuo inferior, elevador del párpado, esfínter pupilar). IV (oblicuo superior). VI (recto lateral). V1 (sensibilidad corneal). Simpático (dilatador pupilar).',
  irr: 'A. oftálmica (carótida interna) → a. central de la retina.',
  ex: 'Agudeza visual, pupilas, motilidad ocular, fondo de ojo, presión intraocular.',
  c: 'Ojo rojo con signos de alarma (dolor, baja de visión, fotofobia, pupila anómala) → oftalmología: glaucoma agudo (pupila media fija, ojo duro), uveítis, queratitis. Oclusión de la a. central de la retina (pérdida visual súbita indolora, mancha rojo cereza). Desprendimiento de retina (moscas volantes, destellos, cortina). III par: ojo «abajo y afuera» + ptosis ± midriasis. Horner: ptosis, miosis, anhidrosis. Quemadura química: irrigar ya.',
});
