/* ===================== FICHAS · MÚSCULOS ===================== */
// Cabeza y cuello
I('temporal_m', {
  n: 'Músculo temporal', g: 'Cabeza · masticación',
  o: 'Fosa temporal y fascia temporal.', i: 'Apófisis coronoides y borde anterior de la rama mandibular.',
  inv: 'Nn. temporales profundos (V3, trigémino).', a: 'Eleva la mandíbula (cierra la boca); las fibras posteriores la retraen.',
  c: 'Se palpa al apretar los dientes (explora el V3 motor). Bruxismo y cefalea tensional. Su atrofia es signo de desnutrición/sarcopenia.',
});
I('masetero', {
  n: 'Masetero', g: 'Cabeza · masticación',
  o: 'Arco cigomático y borde inferior del cigomático.', i: 'Cara lateral de la rama y ángulo de la mandíbula.',
  inv: 'N. maseterino (V3).', a: 'Eleva la mandíbula con gran potencia (cierre de la boca).',
  c: 'Trismus: tétanos, absceso periamigdalino, infección odontogénica. Hipertrofia por bruxismo.',
});
I('frontal_m', {
  n: 'Músculo frontal', g: 'Cabeza · expresión facial', syn: 'occipitofrontal',
  o: 'Galea aponeurótica.', i: 'Piel de las cejas y de la frente.',
  inv: 'Rama temporal del n. facial (VII).', a: 'Eleva las cejas y arruga la frente horizontalmente.',
  c: 'Clave para diferenciar parálisis facial periférica (frente afectada) de central (frente respetada, por inervación cortical bilateral).',
});
I('orbicular_ojo', {
  n: 'Orbicular de los ojos', g: 'Cabeza · expresión facial', syn: 'orbicular de los parpados',
  o: 'Borde orbitario medial, ligamento palpebral medial y saco lagrimal.', i: 'Piel periorbitaria y ligamento palpebral lateral.',
  inv: 'Ramas temporal y cigomática del n. facial (VII).', a: 'Cierre palpebral (suave: porción palpebral; forzado: porción orbitaria); bombeo de la lágrima.',
  c: 'En la parálisis facial: lagoftalmos y riesgo de queratitis por exposición (lágrimas artificiales y oclusión nocturna). Reflejo corneal: aferente V1, eferente VII. Blefaroespasmo (toxina botulínica).',
});
I('orbicular_boca', {
  n: 'Orbicular de la boca', g: 'Cabeza · expresión facial', syn: 'orbicular de los labios',
  o: 'Fibras de los músculos vecinos, maxilar y mandíbula.', i: 'Piel y mucosa de los labios.',
  inv: 'Ramas bucal y marginal mandibular del n. facial.', a: 'Cierra y protruye los labios (silbar, besar, succionar).',
  c: 'Parálisis facial: dificultad para retener líquidos y desviación de la comisura hacia el lado sano.',
});
I('cigomatico_mayor', {
  n: 'Cigomático mayor', g: 'Cabeza · expresión facial',
  o: 'Cara lateral del hueso cigomático.', i: 'Comisura labial (modiolo).',
  inv: 'Ramas cigomática y bucal del n. facial.', a: 'Eleva y lleva hacia atrás la comisura: sonrisa.',
  c: 'Pedir que muestre los dientes/sonría al explorar el VII: asimetría en la parálisis facial.',
});
I('ecm', {
  n: 'Esternocleidomastoideo', g: 'Cuello', syn: 'ecm esternocleidomastoideo',
  o: 'Manubrio esternal (cabeza esternal) y tercio medial de la clavícula (cabeza clavicular).', i: 'Apófisis mastoides y línea nucal superior.',
  inv: 'N. accesorio (XI); C2–C3 propioceptivo.', a: 'Unilateral: inclina la cabeza a su lado y gira la cara al lado contrario. Bilateral: flexiona el cuello; músculo respiratorio accesorio.',
  c: 'Divide el cuello en triángulos anterior y posterior. Tortícolis congénita. El triángulo entre sus dos cabezas guía la punción de la yugular interna. Uso del ECM al respirar = aumento del trabajo respiratorio.',
});
I('esplenio', {
  n: 'Esplenio', g: 'Cuello · posterior',
  o: 'Ligamento nucal y apófisis espinosas C7–T6.', i: 'Mastoides, línea nucal superior y apófisis transversas C1–C3.',
  inv: 'Ramos dorsales de los nervios cervicales medios.', a: 'Bilateral: extiende cabeza y cuello. Unilateral: inclina y rota la cabeza hacia su lado.',
  c: 'Contractura dolorosa en el esguince cervical (latigazo) y la cervicalgia mecánica.',
});
I('elevador_escapula', {
  n: 'Elevador de la escápula', g: 'Cuello · cintura escapular', syn: 'angular del omoplato',
  o: 'Apófisis transversas C1–C4.', i: 'Ángulo superior y borde medial de la escápula.',
  inv: 'N. dorsal de la escápula (C5) y ramos C3–C4.', a: 'Eleva la escápula y rota hacia abajo la glenoides; inclina el cuello.',
  c: 'Punto gatillo frecuente en la cervicalgia y la «tortícolis» del adulto.',
});
I('escalenos', {
  n: 'Escalenos', g: 'Cuello · lateral',
  o: 'Apófisis transversas C2–C7.', i: 'Anterior y medio: 1.ª costilla. Posterior: 2.ª costilla.',
  inv: 'Ramos ventrales cervicales (C3–C8).', a: 'Elevan la 1.ª y 2.ª costillas (inspiración accesoria); inclinan el cuello.',
  c: 'El plexo braquial y la a. subclavia pasan entre el escaleno anterior y el medio; la v. subclavia por delante del anterior; el n. frénico baja sobre el anterior. Síndrome del desfiladero torácico. Bloqueo interescalénico.',
});
I('infrahioideos', {
  n: 'Músculos infrahioideos', g: 'Cuello · anterior', syn: 'esternohioideo omohioideo esternotiroideo tirohioideo musculos en cinta',
  o: 'Manubrio esternal, escápula (omohioideo) y cartílago tiroides.', i: 'Hioides y cartílago tiroides.',
  inv: 'Asa cervical (C1–C3); el tirohioideo por C1 a través del XII.', a: 'Descienden y fijan el hioides y la laringe durante la deglución y la fonación.',
  c: '«Músculos en cinta» que se separan en la línea media en la tiroidectomía y la traqueostomía.',
});
// Dorso
I('trapecio_m', {
  n: 'Trapecio', g: 'Dorso · cintura escapular',
  o: 'Protuberancia occipital externa, línea nucal superior, ligamento nucal y espinosas C7–T12.', i: 'Tercio lateral de la clavícula, acromion y espina de la escápula.',
  inv: 'N. accesorio (XI); C3–C4 propioceptivo.', a: 'Superior: eleva la escápula (encoger hombros). Medio: retrae. Inferior: desciende. En conjunto rota hacia arriba la escápula para abducir el brazo >90°.',
  c: 'Lesión del XI en biopsias del triángulo posterior o vaciamiento cervical → hombro caído y debilidad para abducir. Se explora pidiendo encoger los hombros contra resistencia.',
});
I('dorsal_ancho', {
  n: 'Dorsal ancho', g: 'Dorso', syn: 'latissimus',
  o: 'Espinosas T7–L5 vía fascia toracolumbar, sacro, cresta ilíaca, últimas costillas y ángulo inferior de la escápula.', i: 'Fondo del surco intertubercular del húmero.',
  inv: 'N. toracodorsal (C6–C8).', a: 'Extensión, aducción y rotación interna del húmero (trepar, nadar); ayuda en la espiración forzada y la tos.',
  c: 'Colgajo de dorsal ancho en reconstrucción mamaria; su nervio se preserva en el vaciamiento axilar.',
});
I('romboide_menor', {
  n: 'Romboides menor', g: 'Dorso · cintura escapular',
  o: 'Ligamento nucal y espinosas C7–T1.', i: 'Borde medial de la escápula a la altura de la espina.',
  inv: 'N. dorsal de la escápula (C5).', a: 'Retrae, eleva y rota hacia abajo la escápula; la fija al tórax.',
  c: 'Dolor interescapular por posturas mantenidas.',
});
I('romboide_mayor', {
  n: 'Romboides mayor', g: 'Dorso · cintura escapular',
  o: 'Espinosas T2–T5.', i: 'Borde medial de la escápula, de la espina al ángulo inferior.',
  inv: 'N. dorsal de la escápula (C5).', a: 'Retracción (junta las escápulas), elevación y rotación inferior de la escápula.',
  c: 'Se explora con la mano en la cintura empujando el codo hacia atrás contra resistencia.',
});
I('erector_columna', {
  n: 'Erector de la columna', g: 'Dorso · profundo', syn: 'iliocostal longisimo espinoso paravertebrales',
  o: 'Cresta ilíaca, sacro, espinosas lumbares y fascia toracolumbar.', i: 'Costillas, apófisis transversas y espinosas superiores, mastoides.',
  inv: 'Ramos dorsales de los nervios espinales.', a: 'Extiende la columna y la mantiene erguida; inclinación lateral; frena la flexión del tronco.',
  c: 'Contractura paravertebral en la lumbalgia mecánica (la causa más frecuente de dolor lumbar). Fortalecer el «core» en la rehabilitación.',
});
I('cuadrado_lumbar', {
  n: 'Cuadrado lumbar', g: 'Pared abdominal posterior',
  o: 'Cresta ilíaca posterior y ligamento iliolumbar.', i: '12.ª costilla y apófisis transversas L1–L4.',
  inv: 'Ramos ventrales T12–L4.', a: 'Inclinación lateral del tronco; fija la 12.ª costilla en la inspiración; eleva la hemipelvis.',
  c: 'Fuente frecuente de lumbalgia miofascial. Bloqueo del cuadrado lumbar para analgesia abdominal.',
});
// Hombro
I('deltoides', {
  n: 'Deltoides', g: 'Hombro',
  o: 'Tercio lateral de la clavícula, acromion y espina de la escápula.', i: 'Tuberosidad deltoidea del húmero.',
  inv: 'N. axilar (C5–C6).', a: 'Anterior: flexión y rotación interna. Medio: abducción de 15° a 90°. Posterior: extensión y rotación externa.',
  c: 'Lesión del n. axilar (luxación anterior, fractura del cuello quirúrgico): debilidad para abducir y anestesia en «parche de sargento». Inyección IM 2–3 traveses de dedo bajo el acromion.',
});
I('supraespinoso', {
  n: 'Supraespinoso', g: 'Hombro · manguito rotador',
  o: 'Fosa supraespinosa.', i: 'Carilla superior del troquíter.',
  inv: 'N. supraescapular (C5–C6).', a: 'Inicia la abducción (0–15°) y centra la cabeza humeral en la glenoides.',
  c: 'El tendón más lesionado del manguito: pinzamiento subacromial, arco doloroso 60–120°, rotura (prueba de Jobe/«lata vacía», signo del brazo caído).',
});
I('infraespinoso', {
  n: 'Infraespinoso', g: 'Hombro · manguito rotador',
  o: 'Fosa infraespinosa.', i: 'Carilla media del troquíter.',
  inv: 'N. supraescapular (C5–C6).', a: 'Rotación externa del húmero; estabiliza la glenohumeral.',
  c: 'Rotación externa contra resistencia con el codo a 90°. Atrofia por atrapamiento del n. supraescapular (escotadura espinoglenoidea, voleibol).',
});
I('redondo_menor', {
  n: 'Redondo menor', g: 'Hombro · manguito rotador',
  o: '2/3 superiores del borde lateral de la escápula.', i: 'Carilla inferior del troquíter.',
  inv: 'N. axilar (C5–C6).', a: 'Rotación externa y aducción del húmero.',
  c: 'Manguito rotador = SITS: Supraespinoso, Infraespinoso, redondo menor (Teres minor) y Subescapular. Signo de Hornblower.',
});
I('redondo_mayor', {
  n: 'Redondo mayor', g: 'Hombro',
  o: 'Cara posterior del ángulo inferior de la escápula.', i: 'Labio medial del surco intertubercular.',
  inv: 'N. subescapular inferior (C5–C7).', a: 'Aducción, extensión y rotación interna del húmero.',
  c: 'NO es del manguito rotador. Delimita los espacios cuadrangular (n. axilar y a. circunfleja humeral posterior) y triangular.',
});
I('subescapular', {
  n: 'Subescapular', g: 'Hombro · manguito rotador',
  o: 'Fosa subescapular.', i: 'Troquín del húmero.',
  inv: 'Nn. subescapulares superior e inferior (C5–C7).', a: 'Rotación interna y aducción; estabilizador anterior del hombro.',
  c: 'Lesionado en luxaciones anteriores. Pruebas: lift-off de Gerber y belly-press.',
});
// Tórax y abdomen
I('pectoral_mayor', {
  n: 'Pectoral mayor', g: 'Tórax · pared anterior',
  o: 'Mitad medial de la clavícula, esternón, cartílagos costales 1–6 y aponeurosis del oblicuo externo.', i: 'Labio lateral del surco intertubercular del húmero.',
  inv: 'Nn. pectorales lateral (C5–C7) y medial (C8–T1).', a: 'Aducción y rotación interna del húmero; la porción clavicular flexiona el brazo; respiratorio accesorio.',
  c: 'Pared anterior de la axila. Síndrome de Poland (agenesia). Rotura en levantamiento de pesas (press de banca).',
});
I('pectoral_menor', {
  n: 'Pectoral menor', g: 'Tórax · pared anterior',
  o: 'Costillas 3–5.', i: 'Apófisis coracoides.',
  inv: 'N. pectoral medial (C8–T1).', a: 'Desciende y protrae la escápula; eleva las costillas en la inspiración forzada.',
  c: 'Divide la a. axilar en 3 porciones y define los niveles ganglionares axilares I, II y III en el cáncer de mama.',
});
I('serrato_anterior', {
  n: 'Serrato anterior', g: 'Tórax · pared lateral', syn: 'serrato mayor',
  o: 'Caras externas de las costillas 1–8/9 (digitaciones).', i: 'Cara anterior del borde medial de la escápula.',
  inv: 'N. torácico largo (C5–C7).', a: 'Protracción de la escápula (empujar, dar un puñetazo) y rotación superior para abducir >90°; mantiene la escápula pegada al tórax.',
  c: 'Lesión del n. torácico largo (mastectomía/vaciamiento axilar, tubo pleural, mochilas pesadas) → escápula alada, visible al empujar contra una pared.',
});
I('diafragma', {
  n: 'Diafragma', g: 'Tórax / abdomen',
  o: 'Apófisis xifoides, cartílagos costales 7–12, ligamentos arqueados y pilares sobre L1–L3.', i: 'Centro tendinoso.',
  inv: 'N. frénico (C3–C5) motor; periferia sensitiva por los nn. intercostales.', a: 'Principal músculo inspiratorio: al contraerse desciende y aumenta el diámetro vertical del tórax; prensa abdominal.',
  c: 'Orificios: VCI en T8, esófago y vagos en T10, aorta, conducto torácico y ácigos en T12. Hernias de hiato, de Bochdalek (posterolateral, neonatos) y de Morgagni. Irritación diafragmática → dolor referido al hombro (C4; signo de Kehr). Parálisis por lesión del frénico (hemidiafragma elevado).',
});
I('recto_abdominal', {
  n: 'Recto del abdomen', g: 'Abdomen · pared anterior', syn: 'rectos abdominales',
  o: 'Sínfisis y cresta del pubis.', i: 'Apófisis xifoides y cartílagos costales 5–7.',
  inv: 'Nn. toracoabdominales T7–T11 y subcostal (T12).', a: 'Flexión del tronco; tensa la pared y aumenta la presión intraabdominal.',
  c: 'Intersecciones tendinosas. Vaina de los rectos y línea arqueada. Hematoma de la vaina (anticoagulados, a. epigástrica inferior): masa dolorosa que no cruza la línea media (signo de Fothergill). Diástasis de rectos posparto.',
});
I('linea_alba', {
  n: 'Línea alba', g: 'Abdomen · aponeurosis',
  d: 'Rafe fibroso medial formado por el entrecruzamiento de las aponeurosis de los músculos anchos del abdomen, desde la xifoides hasta la sínfisis del pubis; contiene el ombligo.',
  f: 'Anclaje central de la pared abdominal.',
  c: 'Vía de la laparotomía media (poco vascularizada). Hernias epigástricas y umbilicales. Diástasis de rectos.',
});
I('oblicuo_externo', {
  n: 'Oblicuo externo', g: 'Abdomen · pared anterolateral', syn: 'oblicuo mayor',
  o: 'Caras externas de las costillas 5–12.', i: 'Línea alba, tubérculo púbico y mitad anterior de la cresta ilíaca; su borde inferior forma el ligamento inguinal.',
  inv: 'Nn. toracoabdominales T7–T11 y subcostal T12.', a: 'Bilateral: flexión del tronco y compresión abdominal (tos, defecación, parto). Unilateral: inclinación homolateral y rotación contralateral.',
  c: 'Fibras en dirección «manos en los bolsillos». Su aponeurosis forma el anillo inguinal superficial. La incisión de McBurney separa sus fibras.',
});
I('oblicuo_interno', {
  n: 'Oblicuo interno', g: 'Abdomen · pared anterolateral', syn: 'oblicuo menor',
  o: 'Fascia toracolumbar, cresta ilíaca y 2/3 laterales del ligamento inguinal.', i: 'Costillas 10–12, línea alba y pubis (tendón conjunto).',
  inv: 'Nn. T7–T12, iliohipogástrico e ilioinguinal (L1).', a: 'Flexión y compresión abdominal; rotación homolateral del tronco.',
  c: 'Origina el músculo cremáster (reflejo cremastérico L1–L2). Con el transverso forma el tendón conjunto.',
});
I('transverso_abdomen', {
  n: 'Transverso del abdomen', g: 'Abdomen · pared anterolateral',
  o: 'Cartílagos costales 7–12, fascia toracolumbar, cresta ilíaca y tercio lateral del ligamento inguinal.', i: 'Línea alba y cresta del pubis (tendón conjunto).',
  inv: 'Nn. T7–T12, iliohipogástrico e ilioinguinal.', a: 'Comprime el contenido abdominal («faja natural») y estabiliza la columna lumbar.',
  c: 'Bloqueo TAP (plano transverso del abdomen) para analgesia. Por dentro, la fascia transversalis: su debilidad origina la hernia inguinal directa.',
});
I('ligamento_inguinal', {
  n: 'Ligamento inguinal', g: 'Abdomen · región inguinal', syn: 'poupart',
  d: 'Borde inferior engrosado de la aponeurosis del oblicuo externo, de la EIAS al tubérculo púbico.',
  f: 'Suelo del conducto inguinal. Por debajo pasan, de lateral a medial: nervio, arteria y vena femorales y linfáticos (NAVeL).',
  c: 'Hernia inguinal: por encima del ligamento, y la indirecta lateral a los vasos epigástricos. Hernia femoral: por debajo, lateral al tubérculo púbico; más en mujeres y con alto riesgo de estrangulación. Pulso femoral en el punto medio inguinal.',
});
// Brazo
I('biceps', {
  n: 'Bíceps braquial', g: 'Brazo · compartimento anterior',
  o: 'Cabeza larga: tubérculo supraglenoideo. Cabeza corta: apófisis coracoides.', i: 'Tuberosidad del radio y aponeurosis bicipital.',
  inv: 'N. musculocutáneo (C5–C6).', a: 'Supinación potente del antebrazo y flexión del codo; flexión débil del hombro.',
  c: 'Reflejo bicipital (C5–C6). Rotura de la cabeza larga («signo de Popeye»). La aponeurosis bicipital protege la a. braquial y el n. mediano bajo la vena mediana cubital.',
});
I('braquial', {
  n: 'Braquial', g: 'Brazo · compartimento anterior', syn: 'braquial anterior',
  o: 'Mitad distal de la cara anterior del húmero.', i: 'Apófisis coronoides y tuberosidad del cúbito.',
  inv: 'N. musculocutáneo (C5–C6); pequeña parte por el n. radial.', a: 'Flexor principal del codo en cualquier posición del antebrazo.',
  c: 'Miositis osificante tras fracturas o luxaciones del codo (evitar masajes agresivos).',
});
I('coracobraquial', {
  n: 'Coracobraquial', g: 'Brazo · compartimento anterior',
  o: 'Apófisis coracoides.', i: 'Cara medial de la diáfisis humeral.',
  inv: 'N. musculocutáneo (C5–C7), que lo atraviesa.', a: 'Flexión y aducción del brazo.',
  c: 'Referencia del n. musculocutáneo en el bloqueo axilar del plexo braquial.',
});
I('triceps', {
  n: 'Tríceps braquial', g: 'Brazo · compartimento posterior',
  o: 'Cabeza larga: tubérculo infraglenoideo. Lateral y medial: cara posterior del húmero, por encima y por debajo del surco radial.', i: 'Olécranon.',
  inv: 'N. radial (C6–C8).', a: 'Extensor principal del codo; la cabeza larga extiende y aduce el hombro.',
  c: 'Reflejo tricipital (C7). La lesión del radial en el surco suele respetar el tríceps (sus ramas salen antes) pero produce mano caída.',
});
// Antebrazo
I('pronador_redondo', {
  n: 'Pronador redondo', g: 'Antebrazo · flexores superficiales',
  o: 'Epicóndilo medial (cabeza humeral) y apófisis coronoides (cabeza cubital).', i: 'Cara lateral de la diáfisis del radio.',
  inv: 'N. mediano (C6–C7).', a: 'Pronación del antebrazo y flexión del codo.',
  c: 'El n. mediano pasa entre sus dos cabezas: síndrome del pronador. Límite medial de la fosa del codo.',
});
I('flexor_radial_carpo', {
  n: 'Flexor radial del carpo', g: 'Antebrazo · flexores superficiales', syn: 'palmar mayor',
  o: 'Epicóndilo medial (tendón flexor común).', i: 'Base de los metacarpianos II–III.',
  inv: 'N. mediano (C6–C7).', a: 'Flexión y desviación radial de la muñeca.',
  c: 'Referencia del pulso radial: la a. radial se palpa lateral a su tendón (gasometría, línea arterial).',
});
I('palmar_largo', {
  n: 'Palmar largo', g: 'Antebrazo · flexores superficiales', syn: 'palmar menor',
  o: 'Epicóndilo medial.', i: 'Retináculo flexor y aponeurosis palmar.',
  inv: 'N. mediano (C7–C8).', a: 'Flexión débil de la muñeca; tensa la aponeurosis palmar.',
  c: 'Ausente en ~15% de las personas; injerto tendinoso de elección. El n. mediano está justo profundo a su tendón en la muñeca.',
});
I('flexor_cubital_carpo', {
  n: 'Flexor cubital del carpo', g: 'Antebrazo · flexores superficiales', syn: 'cubital anterior',
  o: 'Epicóndilo medial y olécranon/borde posterior del cúbito.', i: 'Pisiforme, gancho del ganchoso y base del 5.º metacarpiano.',
  inv: 'N. cubital (C7–T1).', a: 'Flexión y desviación cubital de la muñeca.',
  c: 'El n. cubital entra al antebrazo entre sus dos cabezas (túnel cubital). La a. y el n. cubitales corren laterales a su tendón en la muñeca.',
});
I('flexor_superficial_dedos', {
  n: 'Flexor superficial de los dedos', g: 'Antebrazo · flexores', syn: 'flexor comun superficial',
  o: 'Epicóndilo medial, apófisis coronoides y radio.', i: 'Falanges medias de los dedos II–V.',
  inv: 'N. mediano (C7–T1).', a: 'Flexión de las IFP (y MCF y muñeca).',
  c: 'Prueba: sujetar los demás dedos en extensión y pedir flexionar la IFP. Lesiones de flexores en «zona II» (tierra de nadie): reparación por especialista.',
});
I('flexor_profundo_dedos', {
  n: 'Flexor profundo de los dedos', g: 'Antebrazo · flexores profundos', syn: 'flexor comun profundo',
  o: 'Cara anterior y medial del cúbito y membrana interósea.', i: 'Bases de las falanges distales de los dedos II–V.',
  inv: 'Dedos II–III: n. interóseo anterior (mediano). Dedos IV–V: n. cubital.', a: 'Único flexor de las IFD; ayuda a flexionar IFP, MCF y muñeca.',
  c: 'Prueba: bloquear la IFP y pedir flexionar la IFD. Dedo de jersey (avulsión, sobre todo del anular). Origen de los lumbricales.',
});
I('braquiorradial', {
  n: 'Braquiorradial', g: 'Antebrazo · lateral', syn: 'supinador largo',
  o: 'Cresta supracondílea lateral del húmero.', i: 'Base de la apófisis estiloides del radio.',
  inv: 'N. radial (C5–C6).', a: 'Flexión del codo, sobre todo con el antebrazo en posición neutra (agarre de martillo).',
  c: 'Reflejo estilorradial (C5–C6). Flexor del codo inervado por el radial. Límite lateral de la fosa del codo.',
});
I('extensor_radial_largo', {
  n: 'Extensor radial largo del carpo', g: 'Antebrazo · extensores', syn: 'primer radial externo',
  o: 'Cresta supracondílea lateral del húmero.', i: 'Base dorsal del 2.º metacarpiano.',
  inv: 'N. radial (C6–C7).', a: 'Extensión y desviación radial de la muñeca.',
  c: 'Sinergista imprescindible para cerrar el puño con fuerza; afectado en la mano caída.',
});
I('extensor_radial_corto', {
  n: 'Extensor radial corto del carpo', g: 'Antebrazo · extensores', syn: 'segundo radial externo epicondilitis codo de tenista',
  o: 'Epicóndilo lateral (tendón extensor común).', i: 'Base dorsal del 3.er metacarpiano.',
  inv: 'Rama profunda del n. radial (C7–C8).', a: 'Extensión y desviación radial de la muñeca.',
  c: 'Principal estructura de la epicondilitis lateral («codo de tenista»): dolor a la extensión resistida de la muñeca (prueba de Cozen).',
});
I('extensor_dedos', {
  n: 'Extensor de los dedos', g: 'Antebrazo · extensores', syn: 'extensor comun de los dedos',
  o: 'Epicóndilo lateral.', i: 'Aparato extensor de los dedos II–V.',
  inv: 'N. interóseo posterior (radial, C7–C8).', a: 'Extensión de las MCF (y con interóseos y lumbricales, de las IF); extensión de la muñeca.',
  c: 'Lesión del interóseo posterior → dedos caídos sin muñeca caída. Deformidades en ojal (boutonnière) y cuello de cisne.',
});
I('extensor_cubital_carpo', {
  n: 'Extensor cubital del carpo', g: 'Antebrazo · extensores', syn: 'cubital posterior',
  o: 'Epicóndilo lateral y borde posterior del cúbito.', i: 'Base del 5.º metacarpiano.',
  inv: 'N. interóseo posterior (C7–C8).', a: 'Extensión y desviación cubital de la muñeca.',
  c: 'Tendinitis o subluxación en el 6.º compartimento extensor (tenistas).',
});
I('abductor_largo_pulgar', {
  n: 'Abductor largo del pulgar', g: 'Antebrazo · extensores profundos',
  o: 'Cara posterior de cúbito, radio y membrana interósea.', i: 'Base del 1.er metacarpiano.',
  inv: 'N. interóseo posterior (C7–C8).', a: 'Abducción y extensión del pulgar en la articulación carpometacarpiana.',
  c: 'Con el extensor corto del pulgar forma el 1.er compartimento: tenosinovitis de De Quervain (prueba de Finkelstein). Límite lateral de la tabaquera anatómica.',
});
// Mano
I('tenar', {
  n: 'Eminencia tenar', g: 'Mano', syn: 'abductor corto flexor corto oponente del pulgar',
  o: 'Retináculo flexor, escafoides y trapecio.', i: 'Falange proximal del pulgar y 1.er metacarpiano (oponente).',
  inv: 'Rama recurrente (motora) del n. mediano; cabeza profunda del flexor corto por el n. cubital.', a: 'Oposición, abducción y flexión del pulgar (pinza fina).',
  c: 'Atrofia tenar en el túnel carpiano avanzado (Phalen, Tinel; electromiograma). Rama motora del mediano en riesgo en heridas de la base del pulgar.',
});
I('hipotenar', {
  n: 'Eminencia hipotenar', g: 'Mano', syn: 'abductor flexor oponente del menique',
  o: 'Pisiforme, gancho del ganchoso y retináculo flexor.', i: 'Falange proximal y 5.º metacarpiano.',
  inv: 'Rama profunda del n. cubital (C8–T1).', a: 'Abducción, flexión y oposición del meñique.',
  c: 'Atrofia en lesiones del n. cubital (codo o canal de Guyon). Signo de Wartenberg (meñique abducido).',
});
I('aductor_pulgar', {
  n: 'Aductor del pulgar', g: 'Mano',
  o: 'Cabeza oblicua: grande y bases de los metacarpianos II–III. Cabeza transversa: 3.er metacarpiano.', i: 'Base de la falange proximal del pulgar.',
  inv: 'Rama profunda del n. cubital (C8–T1).', a: 'Aducción del pulgar (pinza lateral de «llave»).',
  c: 'Signo de Froment: al sujetar un papel entre pulgar e índice, flexión compensadora de la IF del pulgar → parálisis cubital.',
});
// Cadera y muslo
I('gluteo_mayor', {
  n: 'Glúteo mayor', g: 'Cadera · región glútea',
  o: 'Ilion posterior, sacro, cóccix y ligamento sacrotuberoso.', i: 'Tracto iliotibial y tuberosidad glútea del fémur.',
  inv: 'N. glúteo inferior (L5–S2).', a: 'Extensor potente de la cadera (levantarse, subir escaleras, correr) y rotador externo.',
  c: 'Inyección IM en el cuadrante superoexterno (o zona ventroglútea) para evitar el n. ciático.',
});
I('gluteo_medio', {
  n: 'Glúteo medio', g: 'Cadera · región glútea',
  o: 'Cara externa del ilion.', i: 'Cara lateral del trocánter mayor.',
  inv: 'N. glúteo superior (L4–S1).', a: 'Abducción y rotación interna de la cadera; estabiliza la pelvis en el apoyo monopodal.',
  c: 'Debilidad → signo y marcha de Trendelenburg (cae la pelvis del lado contrario). Síndrome doloroso del trocánter mayor. Zona ventroglútea (Hochstetter) para inyecciones IM.',
});
I('piriforme', {
  n: 'Piriforme', g: 'Cadera · rotadores externos', syn: 'piramidal de la pelvis',
  o: 'Cara anterior del sacro (S2–S4).', i: 'Borde superior del trocánter mayor.',
  inv: 'N. del piriforme (S1–S2).', a: 'Rotación externa de la cadera extendida; abducción con la cadera flexionada.',
  c: 'Referencia clave: por encima salen los vasos y el n. glúteo superior; por debajo el n. ciático, glúteos inferiores y pudendo. Síndrome del piriforme (dolor glúteo con ciatalgia).',
});
I('tensor_fascia_lata', {
  n: 'Tensor de la fascia lata', g: 'Cadera',
  o: 'EIAS y parte anterior de la cresta ilíaca.', i: 'Tracto iliotibial (tubérculo de Gerdy de la tibia).',
  inv: 'N. glúteo superior (L4–S1).', a: 'Flexión, abducción y rotación interna de la cadera; estabiliza la rodilla en extensión.',
  c: 'Síndrome de la banda iliotibial (corredores).',
});
I('tracto_iliotibial', {
  n: 'Tracto iliotibial', g: 'Muslo · fascia', syn: 'cintilla iliotibial banda',
  d: 'Engrosamiento lateral de la fascia lata, desde la cresta ilíaca hasta el tubérculo de Gerdy (tibia lateral).',
  f: 'Recibe al tensor de la fascia lata y al glúteo mayor; estabiliza lateralmente cadera y rodilla.',
  c: 'Síndrome de fricción de la banda iliotibial (dolor sobre el epicóndilo femoral lateral en corredores y ciclistas). Cadera en resorte externa.',
});
I('psoas', {
  n: 'Psoas mayor', g: 'Cadera · iliopsoas',
  o: 'Cuerpos vertebrales, discos y apófisis transversas T12–L5.', i: 'Trocánter menor (como iliopsoas).',
  inv: 'Ramos ventrales L1–L3.', a: 'Flexor principal de la cadera; flexiona el tronco.',
  c: 'Signo del psoas (dolor al extender la cadera derecha) en la apendicitis retrocecal. Absceso del psoas (TBC vertebral, Crohn, S. aureus): cadera en flexión antiálgica. El plexo lumbar transcurre en su espesor.',
});
I('iliaco', {
  n: 'Ilíaco', g: 'Cadera · iliopsoas',
  o: 'Fosa ilíaca y ala del sacro.', i: 'Trocánter menor (con el psoas).',
  inv: 'N. femoral (L2–L3).', a: 'Flexión de la cadera.',
  c: 'Hematoma del ilíaco (anticoagulación, hemofilia) puede comprimir el n. femoral.',
});
I('sartorio', {
  n: 'Sartorio', g: 'Muslo · compartimento anterior',
  o: 'EIAS.', i: 'Cara medial de la tibia proximal (pata de ganso).',
  inv: 'N. femoral (L2–L3).', a: 'Flexión, abducción y rotación externa de la cadera; flexión de la rodilla (posición de sastre).',
  c: 'El músculo más largo del cuerpo. Límite lateral del triángulo femoral y techo del conducto aductor. Bursitis anserina.',
});
I('recto_femoral', {
  n: 'Recto femoral', g: 'Muslo · cuádriceps', syn: 'recto anterior cuadriceps',
  o: 'EIAI y techo del acetábulo.', i: 'Rótula → tendón rotuliano → tuberosidad tibial.',
  inv: 'N. femoral (L2–L4).', a: 'Extensión de la rodilla y flexión de la cadera (único del cuádriceps que cruza la cadera).',
  c: 'Avulsión de la EIAI en adolescentes (patada). Distensión en futbolistas.',
});
I('vasto_lateral', {
  n: 'Vasto lateral', g: 'Muslo · cuádriceps', syn: 'vasto externo cuadriceps',
  o: 'Trocánter mayor y labio lateral de la línea áspera.', i: 'Rótula y tendón del cuádriceps.',
  inv: 'N. femoral (L2–L4).', a: 'Extensión de la rodilla.',
  c: 'El mayor del cuádriceps. Sitio de inyección IM en lactantes (cara anterolateral del muslo) y de biopsia muscular.',
});
I('vasto_medial', {
  n: 'Vasto medial', g: 'Muslo · cuádriceps', syn: 'vasto interno cuadriceps',
  o: 'Línea intertrocantérea y labio medial de la línea áspera.', i: 'Borde medial de la rótula y tendón del cuádriceps.',
  inv: 'N. femoral (L2–L4).', a: 'Extensión de la rodilla; las fibras oblicuas distales estabilizan la rótula.',
  c: 'Se atrofia precozmente tras una lesión o derrame de rodilla. Refuerzo en el síndrome femoropatelar.',
});
I('vasto_intermedio', {
  n: 'Vasto intermedio', g: 'Muslo · cuádriceps', syn: 'crural cuadriceps',
  o: 'Caras anterior y lateral de la diáfisis femoral.', i: 'Tendón del cuádriceps.',
  inv: 'N. femoral (L2–L4).', a: 'Extensión de la rodilla.',
  c: 'Profundo al recto femoral. Contusión («bocadillo») con riesgo de miositis osificante.',
});
I('ligamento_rotuliano', {
  n: 'Ligamento rotuliano', g: 'Rodilla', syn: 'tendon rotuliano patelar',
  d: 'Continuación del tendón del cuádriceps desde el vértice de la rótula hasta la tuberosidad anterior de la tibia.',
  f: 'Transmite la fuerza del cuádriceps para extender la rodilla.',
  c: 'Reflejo rotuliano (L3–L4). Tendinopatía («rodilla del saltador»). Injerto hueso-tendón-hueso para el LCA. Rotura: no puede extender la rodilla, rótula alta.',
});
I('aductor_largo', {
  n: 'Aductor largo', g: 'Muslo · aductores', syn: 'aductor mediano',
  o: 'Cuerpo del pubis.', i: 'Tercio medio de la línea áspera.',
  inv: 'N. obturador (L2–L4).', a: 'Aducción y flexión de la cadera.',
  c: 'Distensión inguinal en deportistas. Límite medial del triángulo femoral.',
});
I('aductor_mayor', {
  n: 'Aductor mayor', g: 'Muslo · aductores',
  o: 'Rama isquiopúbica y tuberosidad isquiática.', i: 'Línea áspera y tubérculo del aductor del fémur.',
  inv: 'Porción aductora: n. obturador. Porción isquiotibial: n. tibial.', a: 'Aducción de la cadera; su porción isquiotibial la extiende.',
  c: 'Hiato aductor: los vasos femorales pasan por él a la fosa poplítea.',
});
I('pectineo', {
  n: 'Pectíneo', g: 'Muslo · aductores',
  o: 'Línea pectínea del pubis.', i: 'Línea pectínea del fémur.',
  inv: 'N. femoral (L2–L3), a veces obturador.', a: 'Aducción y flexión de la cadera.',
  c: 'Suelo del triángulo femoral; relación con las hernias femorales.',
});
I('gracil', {
  n: 'Grácil', g: 'Muslo · aductores', syn: 'recto interno',
  o: 'Cuerpo y rama inferior del pubis.', i: 'Cara medial de la tibia proximal (pata de ganso).',
  inv: 'N. obturador (L2–L3).', a: 'Aducción de la cadera; flexión y rotación interna de la rodilla.',
  c: 'Injerto para el LCA junto al semitendinoso. Colgajo libre en cirugía reconstructiva.',
});
I('biceps_femoral', {
  n: 'Bíceps femoral', g: 'Muslo · isquiotibiales', syn: 'isquiotibiales',
  o: 'Cabeza larga: tuberosidad isquiática. Cabeza corta: línea áspera.', i: 'Cabeza del peroné.',
  inv: 'Cabeza larga: n. tibial. Cabeza corta: n. peroneo común.', a: 'Flexión de la rodilla y rotación externa de la pierna; la cabeza larga extiende la cadera.',
  c: 'Desgarro de isquiotibiales en velocistas. El n. peroneo común corre junto a su tendón (riesgo quirúrgico).',
});
I('semitendinoso', {
  n: 'Semitendinoso', g: 'Muslo · isquiotibiales', syn: 'isquiotibiales',
  o: 'Tuberosidad isquiática.', i: 'Cara medial de la tibia proximal (pata de ganso).',
  inv: 'N. tibial (L5–S2).', a: 'Flexión y rotación interna de la rodilla; extensión de la cadera.',
  c: 'Injerto para el LCA. Pata de ganso: Sartorio, Grácil, semiTendinoso.',
});
I('semimembranoso', {
  n: 'Semimembranoso', g: 'Muslo · isquiotibiales', syn: 'isquiotibiales',
  o: 'Tuberosidad isquiática.', i: 'Cara posterior del cóndilo medial de la tibia.',
  inv: 'N. tibial (L5–S2).', a: 'Flexión y rotación interna de la rodilla; extensión de la cadera.',
  c: 'Quiste de Baker entre semimembranoso y gemelo medial; su rotura simula una TVP (confirmar con ecografía).',
});
// Pierna y pie
I('gastrocnemio', {
  n: 'Gastrocnemio', g: 'Pierna · compartimento posterior', syn: 'gemelos triceps sural pantorrilla',
  o: 'Cóndilos medial y lateral del fémur.', i: 'Calcáneo, vía tendón de Aquiles.',
  inv: 'N. tibial (S1–S2).', a: 'Flexión plantar del tobillo (con la rodilla extendida) y flexión de la rodilla; impulso en la marcha y el salto.',
  c: '«Pierna de tenista» (desgarro de la cabeza medial). Dolor e hinchazón de pantorrilla: descartar TVP (Wells + dímero D / ecografía).',
});
I('tendon_calcaneo', {
  n: 'Tendón calcáneo (de Aquiles)', g: 'Pierna · tobillo', syn: 'aquiles',
  d: 'El tendón más grueso y fuerte del cuerpo; une gastrocnemio y sóleo (tríceps sural) a la tuberosidad del calcáneo.',
  f: 'Transmite la flexión plantar del tobillo.',
  c: 'Reflejo aquíleo (S1). Rotura (deportista de fin de semana, fluoroquinolonas, corticoides): «pedrada» en el talón y prueba de Thompson positiva. Xantomas en la hipercolesterolemia familiar.',
});
I('soleo', {
  n: 'Sóleo', g: 'Pierna · compartimento posterior', syn: 'triceps sural',
  o: 'Cabeza y cara posterior del peroné y línea del sóleo de la tibia.', i: 'Calcáneo, vía tendón de Aquiles.',
  inv: 'N. tibial (S1–S2).', a: 'Flexión plantar del tobillo con cualquier posición de la rodilla; músculo postural.',
  c: '«Corazón periférico»: su bomba muscular impulsa el retorno venoso; los senos venosos del sóleo son un sitio frecuente de inicio de la TVP.',
});
I('tibial_anterior', {
  n: 'Tibial anterior', g: 'Pierna · compartimento anterior',
  o: 'Cóndilo lateral y mitad proximal de la cara lateral de la tibia; membrana interósea.', i: 'Cuneiforme medial y base del 1.er metatarsiano.',
  inv: 'N. peroneo profundo (L4–L5).', a: 'Dorsiflexión e inversión del pie.',
  c: 'Pie caído (lesión del n. peroneo o radiculopatía L5) → marcha en estepaje. Síndrome compartimental anterior. Periostitis tibial (shin splints).',
});
I('extensor_largo_dedos', {
  n: 'Extensor largo de los dedos', g: 'Pierna · compartimento anterior',
  o: 'Cóndilo lateral de la tibia, peroné y membrana interósea.', i: 'Falanges media y distal de los dedos 2–5.',
  inv: 'N. peroneo profundo (L5–S1).', a: 'Extensión de los dedos 2–5; dorsiflexión y eversión del pie.',
  c: 'Débil en el pie caído. Ayuda a localizar el pulso pedio.',
});
I('extensor_largo_hallux', {
  n: 'Extensor largo del dedo gordo', g: 'Pierna · compartimento anterior', syn: 'extensor propio del hallux',
  o: 'Cara medial del peroné y membrana interósea.', i: 'Base de la falange distal del hallux.',
  inv: 'N. peroneo profundo (L5).', a: 'Extensión del dedo gordo y dorsiflexión del tobillo.',
  c: 'Su fuerza explora la raíz L5 (hernia L4–L5). La a. pedia se palpa lateral a su tendón.',
});
I('peroneo_largo', {
  n: 'Peroneo largo', g: 'Pierna · compartimento lateral', syn: 'fibular largo lateral largo',
  o: 'Cabeza y 2/3 proximales del peroné.', i: 'Cuneiforme medial y base del 1.er metatarsiano (cruza la planta).',
  inv: 'N. peroneo superficial (L5–S1).', a: 'Eversión y flexión plantar del pie; sostiene el arco transverso.',
  c: 'Eversión débil en la lesión del n. peroneo. Luxación retromaleolar de los tendones peroneos tras un esguince.',
});
I('peroneo_corto', {
  n: 'Peroneo corto', g: 'Pierna · compartimento lateral', syn: 'fibular corto lateral corto',
  o: '2/3 distales del peroné.', i: 'Tuberosidad de la base del 5.º metatarsiano.',
  inv: 'N. peroneo superficial (L5–S1).', a: 'Eversión del pie.',
  c: 'Fractura-avulsión de la base del 5.º metatarsiano en el esguince por inversión (distinguir de la fractura de Jones).',
});
I('tibial_posterior', {
  n: 'Tibial posterior', g: 'Pierna · compartimento posterior profundo',
  o: 'Membrana interósea y caras posteriores de tibia y peroné.', i: 'Tuberosidad del navicular, cuñas, cuboides y metatarsianos II–IV.',
  inv: 'N. tibial (L4–L5).', a: 'Inversión y flexión plantar; principal soporte dinámico del arco longitudinal medial.',
  c: 'Su disfunción es la causa más frecuente de pie plano adquirido del adulto (no logra ponerse de puntillas sobre un pie). Detrás del maléolo medial, de delante atrás: tibial posterior, flexor de los dedos, arteria, vena, nervio y flexor del hallux.',
});
I('flexor_largo_dedos', {
  n: 'Flexor largo de los dedos', g: 'Pierna · compartimento posterior profundo',
  o: 'Cara posterior de la tibia.', i: 'Falanges distales de los dedos 2–5.',
  inv: 'N. tibial (S2–S3).', a: 'Flexión de los dedos 2–5; flexión plantar e inversión.',
  c: 'Pasa por el túnel tarsiano. Transferencia tendinosa en la disfunción del tibial posterior.',
});
I('extensor_corto_dedos', {
  n: 'Extensor corto de los dedos', g: 'Pie · dorso', syn: 'pedio',
  o: 'Cara dorsolateral del calcáneo.', i: 'Tendones extensores de los dedos 1–4.',
  inv: 'N. peroneo profundo (L5–S1).', a: 'Extensión de los dedos 1–4.',
  c: 'Único músculo del dorso del pie: abultamiento delante del maléolo lateral (no confundir con edema).',
});
I('flexor_corto_dedos', {
  n: 'Flexor corto de los dedos', g: 'Pie · planta',
  o: 'Tuberosidad medial del calcáneo y aponeurosis plantar.', i: 'Falanges medias de los dedos 2–5.',
  inv: 'N. plantar medial (S2–S3).', a: 'Flexión de los dedos 2–5; sostén del arco longitudinal.',
  c: 'Profundo a la aponeurosis plantar: dolor en su origen en la fascitis plantar.',
});
I('abductor_hallux', {
  n: 'Abductor del dedo gordo', g: 'Pie · planta',
  o: 'Tuberosidad medial del calcáneo, retináculo flexor y aponeurosis plantar.', i: 'Base de la falange proximal del hallux.',
  inv: 'N. plantar medial (S2–S3).', a: 'Abducción y flexión del hallux; sostiene el arco medial.',
  c: 'Los nervios plantares pasan profundos a él (atrapamiento distal del túnel tarsiano). Debilitado en el hallux valgus.',
});
