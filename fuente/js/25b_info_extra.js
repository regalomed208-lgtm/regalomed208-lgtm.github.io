/* =====================================================================
   FICHAS DE LAS ESTRUCTURAS AÑADIDAS CON EL MODELO REAL
   ===================================================================== */
// ---------------- huesos ----------------
I('etmoides', {
  n: 'Etmoides', g: 'Cráneo · base y fosas nasales', syn: 'lamina cribosa papiracea crista galli celdillas',
  d: 'Hueso impar y ligero: lámina cribosa, crista galli, lámina perpendicular (tabique) y laberintos laterales con las celdillas y los cornetes superior y medio.',
  f: 'Techo de las fosas nasales y pared medial de la órbita; por la lámina cribosa pasan los filetes olfatorios.',
  c: 'Fractura de la lámina cribosa: rinolicuorrea, anosmia y riesgo de meningitis → NO colocar sonda nasogástrica. Etmoiditis → celulitis orbitaria a través de la lámina papirácea.',
});
I('vomer', {
  n: 'Vómer', g: 'Cara · tabique nasal',
  d: 'Lámina ósea impar en forma de reja de arado; forma la parte posteroinferior del tabique nasal.',
  art: 'Esfenoides, etmoides, maxilares, palatinos y cartílago septal.', f: 'Separa las dos coanas.',
  c: 'Las desviaciones septales suelen localizarse en su unión con el cartílago. Vía de abordaje transesfenoidal de la hipófisis.',
});
I('cornete_inferior', {
  n: 'Cornete nasal inferior', g: 'Cara · fosas nasales', syn: 'concha nasal turbinado',
  d: 'Hueso propio (los cornetes superior y medio son del etmoides). Bajo él, en el meato inferior, desemboca el conducto nasolagrimal.',
  f: 'Calienta, humedece y filtra el aire.',
  c: 'Hipertrofia en la rinitis alérgica o vasomotora → obstrucción nasal. No confundirlo con un pólipo (el cornete es rosado y doloroso al tacto).',
});
I('palatino', {
  n: 'Hueso palatino', g: 'Cara · paladar',
  d: 'Hueso par en L: la lámina horizontal forma el tercio posterior del paladar duro y la perpendicular, la pared lateral de la fosa nasal.',
  f: 'Paladar duro, suelo de la órbita y fosa pterigopalatina.',
  c: 'Agujero palatino mayor: punto del bloqueo del nervio palatino mayor. Paladar hendido.',
});
I('huesecillos', {
  n: 'Huesecillos del oído', g: 'Oído medio', syn: 'martillo yunque estribo cadena osicular',
  d: 'Martillo (unido al tímpano), yunque y estribo (en la ventana oval), dentro del hueso temporal. Oculta el temporal para verlos.',
  f: 'Transmiten y amplifican la vibración del tímpano a la perilinfa.', inv: 'M. del martillo (V3) y m. del estribo (VII).',
  c: 'Otosclerosis: fijación del estribo → hipoacusia de conducción (Rinne negativo, Weber hacia el oído enfermo). Parálisis facial con hiperacusia (m. del estribo). Colesteatoma: erosión osicular.',
});
// ---------------- ligamentos y articulaciones ----------------
I('meniscos', {
  n: 'Meniscos', g: 'Rodilla', syn: 'menisco medial lateral interno externo',
  d: 'Fibrocartílagos semilunares sobre los platillos tibiales. El medial (en C) está fijo al ligamento colateral tibial; el lateral (casi circular) es más móvil.',
  f: 'Amortiguan, dan congruencia y reparten la carga.', irr: 'Solo el tercio periférico («zona roja») está vascularizado y puede cicatrizar.',
  ex: 'Dolor en la interlínea, McMurray, Thessaly y Apley.',
  c: 'El medial se lesiona más (por ser menos móvil): giro con la rodilla flexionada y el pie apoyado → derrame tardío, bloqueo. RM si hay duda. Tríada desgraciada: LCA + colateral medial + menisco.',
});
I('ligamentos_cruzados', {
  n: 'Ligamentos cruzados', g: 'Rodilla', syn: 'LCA LCP cruzado anterior posterior',
  d: 'LCA: de la espina tibial anterior al cóndilo femoral lateral. LCP: de la cara posterior de la tibia al cóndilo femoral medial (más grueso).',
  f: 'El LCA impide el desplazamiento anterior de la tibia; el LCP, el posterior.',
  ex: 'LCA: Lachman (la más sensible), cajón anterior, pivot-shift. LCP: cajón posterior y signo del hundimiento.',
  c: 'Rotura del LCA: «chasquido» + hemartrosis inmediata tras un giro. LCP: golpe del salpicadero sobre la tibia. Descartar lesión de la a. poplítea si hubo luxación.',
});
I('ligamentos_colaterales', {
  n: 'Ligamentos colaterales de la rodilla', g: 'Rodilla', syn: 'LCM LLI LLE LCL',
  d: 'Tibial (medial): banda ancha unida al menisco medial. Peroneo (lateral): cordón libre hasta la cabeza del peroné.',
  f: 'Estabilidad frente a valgo (medial) y varo (lateral).', ex: 'Estrés en valgo/varo a 0° y a 30°.',
  c: 'El medial se rompe por un golpe lateral (valgo) y suele tratarse sin cirugía. La lesión lateral puede acompañarse de daño del nervio peroneo común.',
});
I('ligamentos_tobillo', {
  n: 'Ligamentos del tobillo', g: 'Tobillo', syn: 'esguince peroneoastragalino deltoideo',
  d: 'Lateral: peroneoastragalino anterior (PAA), peroneocalcáneo y peroneoastragalino posterior. Medial: ligamento deltoideo, muy resistente.',
  f: 'Estabilizan la mortaja frente a la inversión (laterales) y la eversión (deltoideo).',
  ex: 'Cajón anterior (PAA) e inversión forzada (peroneocalcáneo).',
  c: 'Esguince por inversión: el PAA es el que más se lesiona. Reglas de Ottawa: radiografía si duele el borde posterior o la punta de un maléolo, o si no puede dar 4 pasos. Eversión: suele fracturar el maléolo antes de romper el deltoideo.',
});
I('sindesmosis', {
  n: 'Sindesmosis tibioperonea', g: 'Pierna · tobillo', syn: 'membrana interosea ligamentos tibioperoneos',
  d: 'Unión fibrosa de tibia y peroné: membrana interósea y ligamentos tibioperoneos distales anterior, posterior y transverso.',
  f: 'Mantiene cerrada la mortaja del tobillo y da inserción a músculos.', ex: 'Compresión (squeeze test) y rotación externa forzada.',
  c: 'Esguince «alto» de tobillo. Fractura de Maisonneuve: lesión de la sindesmosis + fractura proximal del peroné (palpar siempre toda la pierna). Inestable → tornillo transindesmal.',
});
I('ligamentos_pie', {
  n: 'Ligamentos de la planta del pie', g: 'Pie', syn: 'spring plantar largo arco',
  d: 'Ligamento plantar largo (calcáneo a cuboides y metatarsianos) y calcaneonavicular plantar o «spring» (bajo la cabeza del astrágalo).',
  f: 'Sostienen los arcos longitudinales junto con la aponeurosis plantar y el tibial posterior.',
  c: 'El fallo del ligamento spring y del tibial posterior produce el pie plano adquirido del adulto.',
});
I('ligamentos_cadera', {
  n: 'Ligamentos de la cadera', g: 'Cadera', syn: 'iliofemoral Bigelow pubofemoral isquiofemoral rodete labrum ligamento redondo',
  d: 'Iliofemoral (Y de Bigelow, el más fuerte del cuerpo), pubofemoral e isquiofemoral refuerzan la cápsula; el rodete acetabular profundiza la cavidad. El ligamento de la cabeza lleva una rama de la a. obturatriz.',
  f: 'El iliofemoral impide la hiperextensión y permite estar de pie con poco gasto muscular.',
  c: 'Luxación posterior (90%): acortamiento, aducción y rotación interna, riesgo del n. ciático y de necrosis avascular → reducir en <6 h. Desgarro del rodete: dolor inguinal con chasquido (FADIR +).',
});
I('ligamentos_pelvis', {
  n: 'Ligamentos de la pelvis', g: 'Pelvis', syn: 'sacroiliaco sacroespinoso sacrotuberoso iliolumbar membrana obturatriz',
  d: 'Sacroilíacos (los posteriores son muy potentes), sacroespinoso y sacrotuberoso —que convierten las escotaduras en agujeros ciáticos mayor y menor—, iliolumbar y membrana obturatriz.',
  f: 'Dan estabilidad vertical y rotacional al anillo pélvico.',
  c: 'El ligamento sacroespinoso (espina ciática) guía el bloqueo del n. pudendo. Fractura inestable de pelvis: faja pélvica a nivel trocantéreo. Sacroileítis: espondiloartritis (FABER +).',
});
I('sinfisis_pubica', {
  n: 'Sínfisis del pubis', g: 'Pelvis', syn: 'pubis disco interpubico',
  d: 'Articulación fibrocartilaginosa entre ambos pubis, con disco interpúbico y ligamentos superior e inferior (arqueado).',
  f: 'Cierra por delante el anillo pélvico; se relaja en el embarazo (relaxina).',
  c: 'Diástasis >2,5 cm en el trauma: pelvis en «libro abierto», con hemorragia grave y lesión uretral. Altura uterina: se mide desde su borde superior.',
});
I('ligamentos_columna', {
  n: 'Ligamentos de la columna', g: 'Columna vertebral', syn: 'longitudinal anterior posterior amarillo flavum interespinoso supraespinoso',
  d: 'Longitudinal anterior (limita la extensión) y posterior (limita la flexión), amarillos (unen láminas, elásticos), interespinosos y supraespinoso (nucal en el cuello).',
  f: 'Estabilizan la columna y protegen la médula.',
  c: 'Punción lumbar (L3–L4/L4–L5): piel → supraespinoso → interespinoso → amarillo («pérdida de resistencia») → duramadre. El longitudinal posterior es estrecho en la zona lumbar: por eso las hernias son posterolaterales. Amarillo hipertrófico: estenosis de canal.',
});
I('aponeurosis_plantar', {
  n: 'Aponeurosis plantar', g: 'Pie · planta', syn: 'fascia plantar fascitis',
  d: 'Banda fibrosa desde la tuberosidad medial del calcáneo hasta los dedos.',
  f: 'Sostiene el arco longitudinal; al extender los dedos se tensa (mecanismo de «molinete»).',
  c: 'Fascitis plantar: dolor en el talón con los primeros pasos de la mañana → estiramientos, calzado, AINE; el espolón calcáneo no suele ser la causa.',
});
I('retinaculo_flexor', {
  n: 'Retináculo flexor (túnel carpiano)', g: 'Muñeca', syn: 'ligamento transverso del carpo tunel carpiano',
  d: 'Banda desde el escafoides y el trapecio hasta el pisiforme y el ganchoso; cierra el túnel carpiano, por donde pasan el n. mediano y 9 tendones flexores.',
  f: 'Evita que los tendones flexores se despeguen al flexionar la muñeca.', ex: 'Tinel, Phalen y compresión carpiana (Durkan).',
  c: 'Síndrome del túnel carpiano: parestesias nocturnas en los 3½ dedos laterales, atrofia tenar tardía; se asocia a embarazo, diabetes e hipotiroidismo. La sensibilidad de la palma se conserva (rama palmar por fuera del túnel).',
});
I('retinaculos', {
  n: 'Retináculos', g: 'Muñeca y tobillo', syn: 'retinaculo extensor peroneo tunel tarsiano de Quervain',
  d: 'Engrosamientos de la fascia que sujetan los tendones: extensor de la muñeca (6 compartimentos) y extensores, flexor y peroneos del tobillo.',
  f: 'Actúan como poleas.',
  c: 'Primer compartimento de la muñeca: tenosinovitis de De Quervain (Finkelstein +). Retináculo flexor del tobillo: síndrome del túnel tarsiano (n. tibial).',
});
// ---------------- músculos ----------------
I('pterigoideos', {
  n: 'Pterigoideos', g: 'Cabeza · masticación', syn: 'pterigoideo medial lateral',
  o: 'Lámina lateral de la apófisis pterigoides (el lateral, también del ala mayor del esfenoides).', i: 'Medial: ángulo de la mandíbula. Lateral: cuello del cóndilo y disco de la ATM.',
  inv: 'N. mandibular (V3).', a: 'Medial: cierra la boca. Lateral: la abre y protruye la mandíbula; ambos hacen el movimiento de molienda.',
  c: 'Lesión de V3: al abrir la boca, la mandíbula se desvía hacia el lado enfermo. Implicados en el bruxismo y la disfunción de la ATM.',
});
I('aponeurosis_epicraneal', {
  n: 'Aponeurosis epicraneal (galea)', g: 'Cabeza · cuero cabelludo', syn: 'galea aponeurotica scalp',
  d: 'Lámina tendinosa que une los vientres frontal y occipital. Tercera capa del cuero cabelludo (SCALP: piel, conectivo denso, aponeurosis, laxo y pericráneo).',
  f: 'Transmite la tracción del músculo occipitofrontal.',
  c: 'Las heridas que seccionan la galea se abren y sangran mucho (suturarla). El tejido laxo subgaleal es la «zona peligrosa»: hematoma subgaleal y paso de infección por las venas emisarias.',
});
I('bucinador', {
  n: 'Buccinador', g: 'Cabeza · mímica', syn: 'buccinador mejilla',
  o: 'Apófisis alveolares y rafe pterigomandibular.', i: 'Comisura labial.', inv: 'N. facial (VII), ramos bucales.',
  a: 'Comprime la mejilla contra los dientes (soplar, succionar, mantener el bolo).',
  c: 'Lo perfora el conducto parotídeo (de Stenon), frente al 2.º molar superior. Parálisis facial: se acumula comida en el vestíbulo. La sensibilidad de la mejilla es de V3, no del facial.',
});
I('mimica', {
  n: 'Músculos de la mímica', g: 'Cabeza · cara', syn: 'expresion facial cigomatico menor corrugador risorio mentoniano nasal depresor elevador',
  d: 'Músculos cutáneos que van de los huesos de la cara a la piel; se nombran por su acción (elevadores y depresores del labio y de la comisura, corrugador, prócer, nasal, mentoniano, risorio).',
  inv: 'N. facial (VII).', a: 'Expresión facial, movimientos de los labios y de la nariz.',
  c: 'Parálisis facial periférica (Bell): media cara completa, no cierra el ojo. Central (ictus): respeta la frente. Toxina botulínica: corrugador, prócer y frontal.',
});
I('extraoculares', {
  n: 'Músculos extraoculares', g: 'Órbita', syn: 'recto superior inferior medial lateral oblicuo elevador del parpado',
  o: 'Anillo tendinoso común (vértice de la órbita), excepto el oblicuo inferior.', i: 'Esclerótica; el elevador, en el párpado superior.',
  inv: 'III (todos los demás), IV oblicuo superior y VI recto lateral: «RL6 OS4, el resto 3».',
  a: 'Recto medial: aducción. Lateral: abducción. Recto superior/inferior: elevación/depresión. Oblicuo superior: baja en aducción e intorsión. Oblicuo inferior: sube en aducción y extorsión.',
  ex: 'Seguimiento de la mirada en H.',
  c: 'III: ptosis, ojo «abajo y afuera», ± midriasis (compresión: aneurisma de la comunicante posterior). IV: diplopía al bajar escaleras. VI: no abduce (hipertensión intracraneal). Enfermedad de Graves: afecta primero el recto inferior y el medial.',
});
I('platisma', {
  n: 'Platisma', g: 'Cuello · superficial', syn: 'cutaneo del cuello',
  o: 'Fascia del pectoral mayor y del deltoides.', i: 'Borde de la mandíbula y piel de la cara inferior.', inv: 'N. facial (VII), ramo cervical.',
  a: 'Tensa la piel del cuello y baja la comisura.',
  c: 'Herida penetrante de cuello = la que atraviesa el platisma (zonas I, II y III): signos duros → quirófano; el resto → angio-TC.',
});
I('suprahioideos', {
  n: 'Músculos suprahioideos', g: 'Cuello · suelo de la boca', syn: 'digastrico milohioideo genihioideo estilohioideo',
  o: 'Mandíbula (vientre anterior del digástrico, milohioideo, genihioideo), mastoides y apófisis estiloides.', i: 'Hueso hioides.',
  inv: 'V3: milohioideo y vientre anterior del digástrico. VII: estilohioideo y vientre posterior. C1: genihioideo.',
  a: 'Elevan el hioides y la laringe al tragar; bajan la mandíbula.',
  c: 'Angina de Ludwig: celulitis del espacio submandibular (bilateral, de origen dental) → la lengua se eleva y hay riesgo de obstrucción de la vía aérea.',
});
I('prevertebrales', {
  n: 'Músculos prevertebrales', g: 'Cuello · plano profundo', syn: 'largo del cuello longus colli capitis recto anterior',
  o: 'Cara anterior de las vértebras C3–T3.', i: 'Cuerpos cervicales superiores, atlas y occipital.', inv: 'Ramos anteriores C1–C6.', a: 'Flexionan la cabeza y el cuello y estabilizan la columna cervical.',
  c: 'Aumento de partes blandas prevertebrales en la radiografía lateral (>6 mm en C2, >22 mm en C6): fractura o absceso retrofaríngeo.',
});
I('suboccipitales', {
  n: 'Músculos suboccipitales', g: 'Nuca · plano profundo', syn: 'recto posterior mayor menor oblicuo',
  o: 'Atlas y axis.', i: 'Línea nucal inferior y apófisis transversa del atlas.', inv: 'N. suboccipital (C1, ramo posterior).', a: 'Extensión y rotación finas de la cabeza; control postural.',
  d: 'Limitan el triángulo suboccipital, que contiene la a. vertebral y el n. suboccipital.',
  c: 'Cefalea tensional y cervicogénica. La a. vertebral puede lesionarse aquí por manipulación cervical o trauma.',
});
I('faringe', {
  n: 'Faringe', g: 'Cuello · vía aerodigestiva', syn: 'nasofaringe orofaringe laringofaringe constrictores',
  d: 'Tubo musculomembranoso de la base del cráneo a C6: nasofaringe, orofaringe y laringofaringe. Tres constrictores superpuestos.',
  f: 'Paso común de aire y alimento; deglución.', inv: 'Plexo faríngeo: motor X; sensitivo IX.',
  ex: 'Reflejo nauseoso (aferente IX, eferente X).',
  c: 'Triángulo de Killian (entre las dos partes del constrictor inferior): divertículo de Zenker. Absceso periamigdalino: trismo y voz engolada. Receso piriforme: cuerpos extraños.',
});
I('lengua', {
  n: 'Lengua', g: 'Boca', syn: 'geniogloso hiogloso',
  d: 'Órgano muscular con 2/3 anteriores (boca) y 1/3 posterior (orofaringe), separados por la V lingual.',
  f: 'Habla, gusto, masticación y deglución.',
  inv: 'Motor: XII (salvo el palatogloso, X). Sensibilidad 2/3 anteriores: lingual (V3); gusto: cuerda del tímpano (VII). Tercio posterior: IX.',
  ex: 'Sacar la lengua: se desvía hacia el lado lesionado (geniogloso).',
  c: 'La caída hacia atrás obstruye la vía aérea en el inconsciente → tracción mandibular y cánula de Guedel. Cáncer: borde lateral, tabaco y alcohol. Absorción sublingual (nitroglicerina).',
});
I('transversoespinosos', {
  n: 'Músculos transversoespinosos', g: 'Dorso · plano profundo', syn: 'multifidos semiespinoso multifidus',
  o: 'Apófisis transversas, sacro.', i: 'Apófisis espinosas 2–6 niveles más arriba.', inv: 'Ramos posteriores segmentarios.', a: 'Extienden y rotan la columna; el multífido es el gran estabilizador lumbar.',
  c: 'La atrofia grasa del multífido se asocia a lumbalgia crónica; su entrenamiento forma parte de la rehabilitación.',
});
I('serratos_posteriores', {
  n: 'Serratos posteriores', g: 'Dorso · plano intermedio', syn: 'serrato posterior superior inferior',
  o: 'Superior: C7–T3. Inferior: T11–L2.', i: 'Superior: costillas 2–5. Inferior: costillas 9–12.', inv: 'Nervios intercostales.', a: 'El superior eleva las costillas (inspiración); el inferior las baja (espiración).',
  c: 'Posible origen de dolor miofascial dorsal; su papel respiratorio es pequeño.',
});
I('subclavio', {
  n: 'Subclavio', g: 'Hombro · pared torácica',
  o: 'Primera costilla.', i: 'Cara inferior de la clavícula.', inv: 'N. del subclavio (C5–C6).', a: 'Baja y estabiliza la clavícula.',
  c: 'Protege los vasos subclavios en las fracturas de clavícula. Referencia del acceso venoso subclavio.',
});
I('intercostales_m', {
  n: 'Músculos intercostales', g: 'Tórax · pared', syn: 'intercostal externo interno transverso del torax',
  o: 'Borde inferior de la costilla superior.', i: 'Borde superior de la costilla inferior.', inv: 'Nervios intercostales.',
  a: 'Externos: elevan las costillas (inspiración). Internos: las bajan (espiración forzada).',
  c: 'El paquete va en el surco inferior de cada costilla (Vena-Arteria-Nervio): puncionar y drenar SIEMPRE por el borde superior de la costilla inferior. Tiraje intercostal = dificultad respiratoria.',
});
I('elevador_ano', {
  n: 'Suelo pélvico (elevador del ano)', g: 'Pelvis · periné', syn: 'puborrectal pubococcigeo iliococcigeo coccigeo esfinter anal externo diafragma pelvico',
  o: 'Pubis, arco tendinoso y espina ciática.', i: 'Rafe anococcígeo, cóccix y paredes del canal anal.', inv: 'S3–S4 y n. pudendo (esfínter externo).',
  a: 'Sostiene las vísceras pélvicas y mantiene la continencia (el puborrectal forma el ángulo anorrectal).',
  ex: 'Tono del esfínter en el tacto rectal.',
  c: 'Debilidad posparto: prolapso e incontinencia → ejercicios de Kegel. Pérdida del tono + anestesia en silla de montar = cauda equina (urgencia).',
});
I('anconeo', {
  n: 'Ancóneo', g: 'Codo', o: 'Epicóndilo lateral.', i: 'Olécranon.', inv: 'N. radial (C7–C8).', a: 'Ayuda a extender el codo y lo estabiliza.',
  c: 'En el triángulo ancóneo (olécranon, epicóndilo y cabeza del radio) se palpa el derrame del codo y se hace la artrocentesis.',
});
I('flexor_largo_pulgar', {
  n: 'Flexor largo del pulgar', g: 'Antebrazo · anterior profundo', syn: 'FPL',
  o: 'Cara anterior del radio y membrana interósea.', i: 'Falange distal del pulgar.', inv: 'N. interóseo anterior (mediano).', a: 'Flexiona la falange distal del pulgar.',
  ex: 'Signo del «OK» (pinza con las puntas).',
  c: 'Síndrome del interóseo anterior: no puede hacer el «OK»; sin pérdida sensitiva. Pulgar en gatillo.',
});
I('pronador_cuadrado', {
  n: 'Pronador cuadrado', g: 'Antebrazo · anterior profundo', o: 'Cuarto distal del cúbito.', i: 'Cuarto distal del radio.', inv: 'N. interóseo anterior (mediano).', a: 'Principal pronador del antebrazo.',
  c: 'El borramiento o abombamiento de su línea grasa en la radiografía lateral sugiere fractura oculta del radio distal.',
});
I('extensor_menique', {
  n: 'Extensor del meñique', g: 'Antebrazo · posterior', o: 'Epicóndilo lateral.', i: 'Expansión extensora del 5.º dedo.', inv: 'N. interóseo posterior (radial).', a: 'Extiende el meñique.',
  c: 'Permite extender el meñique de forma aislada. Pasa por el 5.º compartimento dorsal; se rompe en la artritis reumatoide (síndrome de Vaughan-Jackson).',
});
I('supinador', {
  n: 'Supinador', g: 'Antebrazo · posterior profundo', o: 'Epicóndilo lateral y cresta del cúbito.', i: 'Tercio proximal del radio.', inv: 'N. radial (rama profunda).', a: 'Supina el antebrazo (con el bíceps cuando el codo está flexionado).',
  c: 'Arcada de Frohse: atrapamiento del interóseo posterior → debilidad para extender los dedos sin pérdida sensitiva.',
});
I('extensores_pulgar', {
  n: 'Extensores del pulgar', g: 'Antebrazo · posterior profundo', syn: 'extensor largo corto del pulgar EPL EPB',
  o: 'Largo: cúbito. Corto: radio y membrana interósea.', i: 'Largo: falange distal. Corto: falange proximal.', inv: 'N. interóseo posterior (radial).', a: 'Extienden el pulgar.',
  ex: 'Limitan la tabaquera anatómica (con el abductor largo).',
  c: 'Dolor en la tabaquera = sospecha de fractura de escafoides, aunque la radiografía sea normal. De Quervain: corto + abductor largo. El largo puede romperse tras una fractura de Colles.',
});
I('extensor_indice', {
  n: 'Extensor del índice', g: 'Antebrazo · posterior profundo', o: 'Cúbito y membrana interósea.', i: 'Expansión extensora del 2.º dedo.', inv: 'N. interóseo posterior (radial).', a: 'Extiende el índice de forma independiente (señalar).',
  c: 'Último músculo inervado por el radial: útil para seguir su recuperación. Se usa para transferencias tendinosas.',
});
I('interoseos_mano', {
  n: 'Interóseos y lumbricales de la mano', g: 'Mano · intrínsecos', syn: 'interoseos dorsales palmares lumbricales',
  o: 'Interóseos: metacarpianos. Lumbricales: tendones del flexor profundo.', i: 'Expansión extensora de los dedos.',
  inv: 'Cubital (rama profunda); lumbricales 1.º y 2.º, mediano.',
  a: 'Dorsales: separan (abducen). Palmares: juntan (aducen). Todos flexionan las metacarpofalángicas y extienden las interfalángicas.',
  ex: 'Separar los dedos contra resistencia; sujetar un papel entre los dedos.',
  c: 'Lesión cubital: garra de 4.º y 5.º dedos, atrofia del primer espacio y signo de Froment.',
});
I('gluteo_menor', {
  n: 'Glúteo menor', g: 'Cadera · región glútea', o: 'Cara externa del ilion, bajo el glúteo medio.', i: 'Cara anterior del trocánter mayor.', inv: 'N. glúteo superior (L4–S1).', a: 'Abducción y rotación interna; estabiliza la pelvis.',
  c: 'Su fallo contribuye al signo de Trendelenburg. Tendinopatía: dolor lateral de cadera que se confunde con bursitis trocantérea.',
});
I('rotadores_cadera', {
  n: 'Rotadores externos cortos de la cadera', g: 'Cadera · plano profundo', syn: 'obturador interno externo gemelos cuadrado femoral pelvitrocantereos',
  o: 'Membrana obturatriz, espina y tuberosidad isquiáticas.', i: 'Trocánter mayor, fosa trocantérea y cresta intertrocantérea.', inv: 'Plexo sacro; el obturador externo, n. obturador.', a: 'Rotan el muslo hacia fuera y estabilizan la cabeza del fémur.',
  ex: 'Signo del obturador: dolor hipogástrico al rotar internamente la cadera flexionada (apendicitis pélvica).',
  c: 'Se seccionan en el abordaje posterior de la prótesis de cadera. El n. ciático pasa por detrás de ellos.',
});
I('aductor_corto', {
  n: 'Aductor corto', g: 'Muslo · medial', o: 'Cuerpo y rama inferior del pubis.', i: 'Línea áspera (parte proximal).', inv: 'N. obturador.', a: 'Aduce y flexiona el muslo.',
  c: 'Separa las ramas anterior (por delante) y posterior (por detrás) del n. obturador. Pubalgia del deportista.',
});
I('popliteo', {
  n: 'Poplíteo', g: 'Rodilla · posterior', o: 'Cóndilo femoral lateral.', i: 'Cara posterior de la tibia proximal.', inv: 'N. tibial.', a: '«Desbloquea» la rodilla extendida rotando la tibia hacia dentro.',
  c: 'Parte de la esquina posterolateral. Forma el suelo de la fosa poplítea.',
});
I('plantar', {
  n: 'Plantar delgado', g: 'Pierna · posterior', syn: 'plantaris plantar delgado', o: 'Línea supracondílea lateral del fémur.', i: 'Calcáneo, junto al tendón de Aquiles.', inv: 'N. tibial.', a: 'Flexor plantar débil.',
  c: 'Su largo tendón se usa como injerto (falta en el 7–10%). Su rotura («pierna del tenista») imita una trombosis venosa profunda.',
});
I('tercer_peroneo', {
  n: 'Tercer peroneo', g: 'Pierna · anterior', syn: 'peroneo anterior fibularis tertius', o: 'Tercio distal del peroné.', i: 'Base del 5.º metatarsiano.', inv: 'N. peroneo profundo.', a: 'Dorsiflexión y eversión.',
  c: 'Variante muscular: ausente en ~5–10%. Está en el compartimento anterior, no en el lateral.',
});
I('flexor_largo_hallux', {
  n: 'Flexor largo del hallux', g: 'Pierna · posterior profundo', o: 'Dos tercios distales del peroné.', i: 'Falange distal del hallux.', inv: 'N. tibial.', a: 'Flexiona el dedo gordo e impulsa el paso.',
  c: 'Tendinopatía del bailarín (pinzamiento posterior del tobillo). Es el más lateral de los tendones retromaleolares mediales.',
});
I('musculos_planta', {
  n: 'Músculos de la planta del pie', g: 'Pie · intrínsecos', syn: 'cuadrado plantar lumbricales interoseos aductor del hallux flexor corto',
  d: 'Cuatro capas por debajo de la aponeurosis plantar; incluyen el cuadrado plantar, los lumbricales, el flexor corto y el aductor del hallux, los del meñique y los interóseos.',
  inv: 'Nn. plantares medial y lateral (tibial).', a: 'Mueven los dedos, mantienen los arcos y estabilizan la marcha.',
  c: 'Su atrofia en la neuropatía diabética produce dedos en garra y úlceras plantares. Síndrome compartimental del pie en el trauma por aplastamiento.',
});
// ---------------- encéfalo y nervios ----------------
I('cuerpo_calloso', {
  n: 'Cuerpo calloso y comisura anterior', g: 'Encéfalo · comisuras', syn: 'rodilla esplenio',
  d: 'Mayor haz de fibras entre ambos hemisferios: pico, rodilla, cuerpo y esplenio.', f: 'Comunica los dos hemisferios.', irr: 'A. cerebral anterior (esplenio: posterior).',
  c: 'Lesiones perpendiculares («dedos de Dawson») en la esclerosis múltiple. Glioblastoma «en mariposa». Callosotomía en epilepsia refractaria (desconexión interhemisférica).',
});
I('talamo', {
  n: 'Tálamo e hipotálamo', g: 'Encéfalo · diencéfalo', syn: 'hipotalamo cuerpos mamilares geniculados',
  d: 'Tálamo: estación de relevo de casi toda la sensibilidad (VPL cuerpo, VPM cara, geniculados lateral-visión y medial-audición). Hipotálamo: control autónomo y endocrino.',
  f: 'Relevo sensitivo y motor, conciencia; temperatura, hambre, sed, sueño y eje hipofisario.', irr: 'Aa. talamoperforantes (cerebral posterior).',
  c: 'Síndrome talámico (Dejerine-Roussy): hemianestesia y dolor posterior. Cuerpos mamilares: encefalopatía de Wernicke (tiamina ANTES de la glucosa).',
});
I('ganglios_basales', {
  n: 'Ganglios basales', g: 'Encéfalo · núcleos profundos', syn: 'caudado putamen globo palido estriado lenticular',
  d: 'Caudado + putamen = estriado; putamen + globo pálido = núcleo lenticular. Entre ellos pasa la cápsula interna.',
  f: 'Inician y modulan el movimiento.', irr: 'Aa. lenticuloestriadas (cerebral media).',
  c: 'Lugar más frecuente de la hemorragia hipertensiva (putamen). Parkinson: pérdida dopaminérgica nigroestriatal. Huntington: atrofia del caudado. Infarto lacunar.',
});
I('hipocampo', {
  n: 'Hipocampo, amígdala y fórnix', g: 'Encéfalo · sistema límbico', syn: 'memoria limbico amigdala fornix',
  d: 'Hipocampo y amígdala, en el lóbulo temporal medial; el fórnix lleva las fibras del hipocampo a los cuerpos mamilares.',
  f: 'Hipocampo: memoria reciente. Amígdala: miedo y emoción.', irr: 'Aa. cerebral posterior y coroidea anterior.',
  c: 'Atrofia temprana en el Alzheimer. Esclerosis mesial temporal: epilepsia focal. Encefalitis herpética: lóbulo temporal → aciclovir IV precoz. El CA1 es muy sensible a la anoxia.',
});
I('ventriculos', {
  n: 'Ventrículos cerebrales', g: 'Encéfalo · líquido cefalorraquídeo', syn: 'LCR acueducto Silvio cuarto tercer lateral',
  d: 'Laterales → agujeros de Monro → tercero → acueducto de Silvio → cuarto → agujeros de Luschka y Magendie → espacio subaracnoideo.',
  f: 'Producen (plexos coroideos, ~500 ml/día) y hacen circular el LCR.',
  c: 'Hidrocefalia obstructiva (estenosis del acueducto, tumor del cuarto ventrículo) o comunicante. Hidrocefalia normotensiva: marcha, demencia e incontinencia. Hemorragia intraventricular del prematuro.',
});
I('raices_espinales', {
  n: 'Raíces y ganglios espinales', g: 'Médula espinal', syn: 'raiz anterior posterior dorsal ventral ganglio',
  d: 'Raíz anterior (motora) y posterior (sensitiva, con el ganglio espinal); se unen en el agujero intervertebral para formar el nervio espinal.',
  f: 'Entrada sensitiva y salida motora de cada segmento (dermatomas y miotomas).',
  c: 'Radiculopatía por hernia: C6, C7, L5 y S1. Herpes zóster: virus latente en el ganglio → vesículas en un dermatoma. En la región lumbar, la hernia posterolateral comprime la raíz que sale un nivel más abajo (L4–L5 → L5).',
});
I('olfatorio', {
  n: 'Nervio olfatorio (I)', g: 'Pares craneales', syn: 'par I bulbo olfatorio anosmia',
  or: 'Mucosa olfatoria del techo nasal.', rec: 'Filetes a través de la lámina cribosa → bulbo y cintilla olfatorios → corteza temporal.', s: 'Olfato.',
  ex: 'Olores conocidos por cada narina (no irritantes).',
  c: 'Anosmia: infección viral (COVID-19), trauma frontal, Parkinson precoz, meningioma del surco olfatorio (Foster-Kennedy).',
});
I('oculomotores', {
  n: 'Nervios oculomotores (III, IV y VI)', g: 'Pares craneales', syn: 'motor ocular comun troclear patetico abducens motor ocular externo',
  or: 'III y IV: mesencéfalo (el IV, por su cara posterior). VI: surco bulboprotuberancial.', rec: 'Atraviesan el seno cavernoso y entran en la órbita por la fisura orbitaria superior.',
  m: 'III: rectos superior, inferior y medial, oblicuo inferior, elevador del párpado y pupila (parasimpático). IV: oblicuo superior. VI: recto lateral.',
  ex: 'Motilidad ocular en H, pupilas y párpados.',
  c: 'III con midriasis = compresión (aneurisma de la comunicante posterior, herniación del uncus): urgencia. III sin midriasis = isquémica (diabetes). VI: «falso localizador» de hipertensión intracraneal. Seno cavernoso: III + IV + VI + V1–V2.',
});
I('vestibulococlear', {
  n: 'Nervio vestibulococlear (VIII)', g: 'Pares craneales', syn: 'par VIII auditivo audicion equilibrio',
  or: 'Oído interno (cóclea y vestíbulo).', rec: 'Conducto auditivo interno, junto al facial → ángulo pontocerebeloso → tronco.', s: 'Audición y equilibrio.',
  ex: 'Rinne, Weber, HINTS en el vértigo agudo.',
  c: 'Schwannoma vestibular: hipoacusia neurosensorial unilateral + acúfeno. Neuritis vestibular. Ototóxicos: aminoglucósidos, cisplatino, furosemida. HINTS central (impulso cefálico normal) → ictus.',
});
I('glosofaringeo', {
  n: 'Nervio glosofaríngeo (IX)', g: 'Pares craneales', syn: 'par IX',
  or: 'Bulbo raquídeo.', rec: 'Sale por el agujero yugular (con X y XI).', m: 'Estilofaríngeo; parasimpático a la parótida.',
  s: 'Faringe, amígdala, oído medio, gusto del tercio posterior de la lengua; seno y cuerpo carotídeos.',
  ex: 'Reflejo nauseoso (rama aferente).', c: 'Neuralgia del glosofaríngeo: dolor lancinante al tragar, a veces con síncope. Otalgia referida en cáncer de orofaringe.',
});
I('simpatico', {
  n: 'Tronco simpático', g: 'Sistema nervioso autónomo', syn: 'cadena simpatica ganglio estrellado cervical',
  d: 'Cadena de ganglios paravertebrales de la base del cráneo al cóccix.', or: 'Asta lateral T1–L2.', f: 'Respuesta de «lucha o huida»: midriasis, taquicardia, broncodilatación, vasoconstricción y sudoración.',
  c: 'Síndrome de Horner (ptosis, miosis, anhidrosis): tumor de Pancoast, disección carotídea, ictus bulbar lateral. Lesión medular alta: shock neurogénico (hipotensión + bradicardia).',
});
I('ramas_plexo_braquial', {
  n: 'Ramas colaterales del plexo braquial', g: 'Plexo braquial', syn: 'toracico largo supraescapular toracodorsal dorsal de la escapula pectoral subescapular cutaneo antebraquial medial',
  d: 'Torácico largo (C5–C7): serrato anterior. Supraescapular: supra e infraespinoso. Dorsal de la escápula: romboides. Toracodorsal: dorsal ancho. Pectorales. Subescapulares: subescapular y redondo mayor. Cutáneos mediales: piel medial del brazo y del antebrazo.',
  ex: 'Empujar una pared: escápula alada si falla el torácico largo.',
  c: 'Torácico largo: se lesiona en la mastectomía y al poner un tubo torácico → escápula alada. Toracodorsal: en riesgo en la linfadenectomía axilar. Supraescapular: atrapado en la escotadura → debilidad al abducir y rotar externamente.',
});
I('plexo_lumbar', {
  n: 'Ramas del plexo lumbar', g: 'Plexo lumbar', syn: 'iliohipogastrico ilioinguinal genitofemoral inguinal',
  or: 'L1–L2, a través del psoas.', rec: 'Iliohipogástrico e ilioinguinal rodean la pared abdominal; el genitofemoral desciende sobre el psoas.',
  m: 'Oblicuo interno y transverso; cremáster (ramo genital).', s: 'Hipogastrio, ingle, raíz del muslo y genitales.',
  ex: 'Reflejo cremastérico (aferente ilioinguinal y ramo femoral, eferente ramo genital): ausente en la torsión testicular.',
  c: 'Dolor crónico tras herniorrafia inguinal (ilioinguinal). El cólico renal irradia a la ingle por estos nervios.',
});
I('cutaneo_femoral_posterior', {
  n: 'Nervio cutáneo femoral posterior', g: 'Plexo sacro', or: 'S1–S3.', rec: 'Sale bajo el piriforme, medial al ciático, y baja por detrás del muslo.', s: 'Glúteo inferior, periné y cara posterior del muslo hasta la fosa poplítea.',
  c: 'Sus dermatomas (S2) se incluyen en la anestesia en silla de montar. Lesión por inyección intramuscular mal colocada.',
});
// ---------------- arterias ----------------
I('maxilar_a', {
  n: 'Arteria maxilar', g: 'Arterias · cara profunda', or: 'Rama terminal de la carótida externa.', rec: 'Cruza detrás del cuello de la mandíbula hasta la fosa pterigopalatina.', r: 'Meníngea media, alveolar inferior, temporales profundas, bucal, infraorbitaria, palatina y esfenopalatina.', t: 'Dientes, músculos masticadores, paladar y fosas nasales.',
  c: 'La rama esfenopalatina causa la epistaxis posterior (taponamiento posterior, ligadura o embolización).',
});
I('meningea_media', {
  n: 'Arteria meníngea media', g: 'Arterias · cráneo', syn: 'hematoma epidural pterion', or: 'A. maxilar.', rec: 'Entra por el agujero espinoso y asciende por dentro del pterion.', t: 'Duramadre y huesos del cráneo.',
  c: 'Fractura temporal (pterion) → hematoma EPIDURAL: intervalo lúcido, lente biconvexa en el TC que no cruza suturas, midriasis ipsilateral → craneotomía urgente.',
});
I('occipital_a', {
  n: 'Arteria occipital', g: 'Arterias · cuero cabelludo', or: 'Carótida externa.', rec: 'Se dirige hacia atrás hasta la nuca junto al n. occipital mayor.', t: 'Cuero cabelludo posterior y músculos de la nuca.',
  c: 'Referencia del bloqueo del n. occipital mayor (neuralgia occipital). Sangra mucho en las heridas del cuero cabelludo.',
});
I('oftalmica_a', {
  n: 'Arteria oftálmica', g: 'Arterias · órbita', or: 'Primera rama de la carótida interna intracraneal.', rec: 'Entra por el conducto óptico.', r: 'Central de la retina, ciliares, lagrimal, supraorbitaria y supratroclear.', t: 'Ojo, órbita y frente.',
  c: 'Oclusión de la arteria central de la retina: pérdida visual brusca e indolora, mancha «rojo cereza» = ictus ocular. Amaurosis fugaz. Arteritis de células gigantes → corticoides ya.',
});
I('cerebelosas', {
  n: 'Arterias cerebelosas', g: 'Arterias · sistema vertebrobasilar', syn: 'PICA AICA cerebelosa superior', or: 'PICA: vertebral. AICA y cerebelosa superior: basilar.', t: 'Cerebelo y porción lateral del tronco.',
  c: 'PICA o vertebral: síndrome bulbar lateral (Wallenberg): vértigo, disfagia, Horner y anestesia cruzada. AICA: además hipoacusia y parálisis facial. Infarto cerebeloso con edema: hidrocefalia → neurocirugía.',
});
I('cerebral_anterior', {
  n: 'Arteria cerebral anterior', g: 'Arterias · encéfalo', syn: 'ACA pericallosa', or: 'Carótida interna.', rec: 'Por la cisura interhemisférica, rodea el cuerpo calloso.', t: 'Cara medial de los lóbulos frontal y parietal.',
  c: 'Ictus: hemiparesia contralateral de predominio CRURAL, abulia e incontinencia. Comunicante anterior: aneurisma cerebral más frecuente.',
});
I('cerebral_posterior', {
  n: 'Arteria cerebral posterior', g: 'Arterias · encéfalo', syn: 'ACP', or: 'Terminal de la basilar.', rec: 'Rodea el mesencéfalo hacia el lóbulo occipital.', t: 'Lóbulo occipital, temporal inferomedial y tálamo.',
  c: 'Ictus: hemianopsia homónima contralateral que respeta la mácula; alexia sin agrafia (dominante). Ramas paramedianas: Weber (III + hemiplejía contralateral).',
});
I('tronco_tirocervical', {
  n: 'Tronco tirocervical', g: 'Arterias · cuello', syn: 'tiroidea inferior supraescapular cervical transversa', or: 'A. subclavia.', r: 'Tiroidea inferior, supraescapular y cervical transversa.', t: 'Tiroides, paratiroides, hombro y nuca.',
  c: 'En la tiroidectomía, la a. tiroidea inferior cruza el n. laríngeo recurrente: ligarla con cuidado para no dañar el nervio ni las paratiroides.',
});
I('ramas_axilar', {
  n: 'Ramas de la arteria axilar', g: 'Arterias · hombro', syn: 'toracoacromial toracica lateral subescapular circunfleja humeral', or: 'A. axilar (tres porciones respecto al pectoral menor).', r: 'Toracoacromial, torácica lateral, subescapular (circunfleja escapular y toracodorsal) y circunflejas humerales.', t: 'Hombro, pared torácica, mama y cabeza del húmero.',
  c: 'Circunfleja humeral posterior + n. axilar rodean el cuello quirúrgico: se lesionan en su fractura. Riesgo de necrosis de la cabeza humeral. La red escapular es vía colateral.',
});
I('braquial_profunda', {
  n: 'Arteria braquial profunda', g: 'Arterias · brazo', syn: 'humeral profunda', or: 'A. braquial.', rec: 'Por el surco radial, con el n. radial.', t: 'Tríceps y red del codo.',
  c: 'Se lesiona junto al n. radial en las fracturas de la diáfisis humeral.',
});
I('arcos_palmares', {
  n: 'Arcos palmares', g: 'Arterias · mano', syn: 'arco palmar superficial profundo digitales', or: 'Superficial: sobre todo la cubital. Profundo: sobre todo la radial.', r: 'Aa. digitales palmares y metacarpianas.', t: 'Mano y dedos.',
  ex: 'Prueba de Allen modificada (antes de la gasometría o la línea radial).',
  c: 'Doble circulación: permite canular la radial. Herida de dedo: explorar el paquete digital lateral (sensibilidad y relleno capilar).',
});
I('intercostales_a', {
  n: 'Arterias intercostales posteriores', g: 'Arterias · tórax', or: 'Aorta torácica (las dos primeras, del tronco costocervical).', rec: 'Por el surco inferior de la costilla, entre la vena y el nervio.', t: 'Pared torácica, pleura y médula (por las radiculares).',
  c: 'Toracocentesis y tubo torácico por el borde SUPERIOR de la costilla. Coartación de aorta: colaterales que erosionan las costillas (signo de Rösler). A. de Adamkiewicz (T9–L1): paraplejía en la cirugía de aorta.',
});
I('gonadal_a', {
  n: 'Arteria testicular (gonadal)', g: 'Arterias · abdomen', syn: 'testicular ovarica espermatica', or: 'Aorta abdominal, bajo las renales (L2).', rec: 'Retroperitoneal, cruza el uréter por delante y entra en el cordón espermático.', t: 'Testículo (ovario en la mujer).',
  c: 'Torsión testicular: isquemia → detorsión en <6 h. El dolor testicular se refiere al abdomen (origen lumbar).',
});
I('lumbares_a', {
  n: 'Arterias lumbares', g: 'Arterias · abdomen', or: 'Cara posterior de la aorta abdominal (4 pares).', t: 'Pared posterior, músculos lumbares y médula.',
  c: 'Fuente de hematoma retroperitoneal y de endofuga tipo II tras la reparación endovascular de aneurisma.',
});
I('epigastrica_inferior', {
  n: 'Arteria epigástrica inferior', g: 'Arterias · pared abdominal', or: 'Ilíaca externa, sobre el ligamento inguinal.', rec: 'Asciende por detrás del recto abdominal.', t: 'Recto abdominal y pared anterior.',
  c: 'Referencia de las hernias: la inguinal DIRECTA es medial a ella (triángulo de Hesselbach) y la INDIRECTA, lateral. Se lesiona con los trócares o la paracentesis: puncionar lateral al recto.',
});
// ---------------- venas ----------------
I('facial_v', {
  n: 'Vena facial', g: 'Venas · cara', syn: 'angular triangulo peligroso', dr: 'Cara anterior.', des: 'V. yugular interna.', rec: 'Del ángulo del ojo (v. angular) al borde de la mandíbula, sin válvulas.',
  c: 'Triángulo peligroso de la cara (nariz y labio superior): una infección puede llegar por las venas oftálmicas al seno cavernoso → trombosis séptica. No exprimir forúnculos.',
});
I('senos_venosos', {
  n: 'Senos venosos de la duramadre', g: 'Venas · encéfalo', syn: 'sagital superior transverso sigmoide cavernoso recto petroso', dr: 'Venas cerebrales, LCR (granulaciones aracnoideas) y venas emisarias.', des: 'V. yugular interna.',
  rec: 'Sagital superior y recto → confluencia → transversos → sigmoides → yugular interna. El cavernoso está a los lados de la silla turca.',
  c: 'Trombosis venosa cerebral: cefalea, crisis y focalidad en mujer joven con anticonceptivos, puerperio o trombofilia (signo del delta vacío) → heparina. Seno cavernoso: oftalmoplejía, exoftalmos y dolor. Venas puente rotas: hematoma subdural.',
});
I('venas_brazo', {
  n: 'Venas profundas del miembro superior', g: 'Venas · miembro superior', syn: 'braquiales radiales cubitales', dr: 'Mano, antebrazo y brazo.', des: 'V. axilar.', rec: 'Venas pares que acompañan a las arterias (satélites).',
  c: 'La vena braquial o la basílica, con ecografía, son las de elección para el PICC. Trombosis venosa profunda del brazo: catéter o esfuerzo (Paget-Schroetter).',
});
I('red_dorsal_mano', {
  n: 'Red venosa dorsal de la mano', g: 'Venas · miembro superior', syn: 'venoclisis cateter periferico', dr: 'Dedos y dorso de la mano.', des: 'Cefálica (lado radial) y basílica (lado cubital).',
  c: 'Sitio habitual de venopunción y catéter periférico: empezar distal y subir. Evitar el lado de una mastectomía con vaciamiento o de una fístula de diálisis.',
});
I('venas_cardiacas', {
  n: 'Venas cardíacas y seno coronario', g: 'Venas · corazón', syn: 'cardiaca magna media seno coronario', dr: 'Miocardio.', des: 'Seno coronario → aurícula derecha.', rec: 'La cardíaca magna acompaña a la descendente anterior; la media, a la descendente posterior.',
  c: 'El seno coronario se cateteriza para el electrodo izquierdo en la resincronización y para la cardioplejía retrógrada. Dilatado: cava superior izquierda persistente.',
});
I('tributarias_porta', {
  n: 'Venas tributarias de la porta', g: 'Venas · abdomen', syn: 'esplenica mesenterica superior inferior', dr: 'Intestino, bazo, páncreas y estómago.', des: 'V. porta (esplénica + mesentérica superior, detrás del cuello del páncreas).', rec: 'La mesentérica inferior suele desembocar en la esplénica.',
  c: 'Trombosis mesentérica: dolor desproporcionado a la exploración. Trombosis esplénica (pancreatitis): várices gástricas aisladas. Hipertensión portal: várices, ascitis, esplenomegalia.',
});
I('gonadal_v', {
  n: 'Vena testicular (gonadal)', g: 'Venas · abdomen', syn: 'varicocele pampiniforme ovarica', dr: 'Testículo (plexo pampiniforme) u ovario.', des: 'Izquierda → v. renal izquierda; derecha → cava inferior.',
  c: 'Varicocele: casi siempre IZQUIERDO («bolsa de gusanos», mejora al acostarse). Uno derecho aislado o que no cede obliga a descartar masa retroperitoneal o renal.',
});
I('iliaca_interna_v', {
  n: 'Vena ilíaca interna', g: 'Venas · pelvis', syn: 'hipogastrica glutea pudenda', dr: 'Vísceras pélvicas, periné y glúteos.', des: 'V. ilíaca común.',
  c: 'Sangrado masivo en fracturas de pelvis (venoso en el 80–90%). El plexo prostático y el vertebral (Batson) explican las metástasis óseas del cáncer de próstata.',
});
I('venas_pierna', {
  n: 'Venas profundas de la pierna', g: 'Venas · miembro inferior', syn: 'tibiales anteriores posteriores peroneas TVP', dr: 'Pierna y pie.', des: 'V. poplítea.', rec: 'Pares, junto a las arterias; las impulsa la bomba muscular de la pantorrilla.',
  ex: 'Asimetría >3 cm de la pantorrilla, dolor y edema: escala de Wells.',
  c: 'Trombosis venosa profunda distal: puede progresar a la poplítea y causar embolia pulmonar. Eco-doppler con compresión ± dímero D.',
});
I('arco_venoso_pie', {
  n: 'Arco venoso dorsal del pie', g: 'Venas · miembro inferior', dr: 'Dedos y dorso del pie.', des: 'Safena mayor (medial) y menor (lateral).',
  c: 'Alternativa de acceso venoso; evitarlo en diabéticos y en la insuficiencia arterial.',
});
// ---------------- órganos ----------------
I('bronquios', {
  n: 'Bronquios', g: 'Órganos · tórax', syn: 'bronquio principal lobar segmentario carina',
  d: 'La tráquea se divide en la carina (T4–T5). El derecho es más ancho, corto y vertical; el izquierdo, más largo y horizontal. Lobares: 3 derechos y 2 izquierdos; después, segmentarios.',
  f: 'Conducen el aire y limpian el moco (epitelio ciliado).', irr: 'Aa. bronquiales.',
  c: 'Cuerpos extraños y aspiración → bronquio DERECHO. Intubación demasiado profunda: ventila solo el derecho. Asma (espasmo), bronquiectasias, cáncer.',
});
I('paratiroides', {
  n: 'Glándulas paratiroides', g: 'Órganos · cuello', syn: 'PTH hiperparatiroidismo', d: 'Cuatro glándulas pequeñas en la cara posterior de la tiroides.', f: 'PTH: sube el calcio y baja el fósforo.', irr: 'Aa. tiroideas inferiores.',
  c: 'Hipocalcemia tras tiroidectomía: parestesias peribucales, Chvostek y Trousseau, QT largo → gluconato cálcico IV. Hiperparatiroidismo primario (adenoma): causa más común de hipercalcemia ambulatoria.',
});
I('timo', {
  n: 'Timo', g: 'Órganos · mediastino anterior', d: 'Órgano linfoide bilobulado detrás del esternón; involuciona tras la pubertad.', f: 'Maduración de los linfocitos T.',
  c: 'Timoma: se asocia a miastenia gravis (hacer TC de tórax). Síndrome de DiGeorge: ausencia de timo + hipocalcemia + cardiopatía. En lactantes, el timo normal en «vela de barco».',
});
I('paladar_blando', {
  n: 'Paladar blando, úvula y amígdalas', g: 'Boca · orofaringe', syn: 'uvula amigdala palatina tonsila', d: 'Velo muscular que cierra la nasofaringe al tragar; a los lados, entre los pilares, las amígdalas palatinas.', inv: 'X (motor); el tensor del velo, V3.',
  ex: 'Decir «aaa»: la úvula se desvía hacia el lado SANO en la lesión del X. Mallampati.',
  c: 'Amigdalitis estreptocócica (Centor/McIsaac). Absceso periamigdalino: úvula desplazada. Apnea del sueño.',
});
I('glandulas_salivales', {
  n: 'Glándulas salivales', g: 'Cabeza y cuello', syn: 'parotida submandibular sublingual saliva', d: 'Parótida (serosa; conducto de Stenon, frente al 2.º molar superior), submandibular (mixta; conducto de Wharton) y sublingual (mucosa).',
  inv: 'Parótida: IX. Submandibular y sublingual: VII (cuerda del tímpano).', f: 'Producen saliva.',
  c: 'El n. facial atraviesa la parótida: riesgo en su cirugía. Adenoma pleomorfo: tumor más común. Parotiditis (paperas). Cálculos: 80% en la submandibular.',
});
I('hipofisis', {
  n: 'Hipófisis', g: 'Encéfalo · endocrino', syn: 'pituitaria silla turca adenohipofisis neurohipofisis', d: 'Glándula en la silla turca. Adenohipófisis: GH, PRL, ACTH, TSH, LH y FSH. Neurohipófisis: ADH y oxitocina.', rel: 'Quiasma óptico por encima; senos cavernosos a los lados.', f: 'Dirige el sistema endocrino.',
  c: 'Macroadenoma: hemianopsia bitemporal. Prolactinoma: el más frecuente (cabergolina). Apoplejía hipofisaria y síndrome de Sheehan → hidrocortisona. Diabetes insípida y SIADH.',
});
I('aparato_lagrimal', {
  n: 'Aparato lagrimal', g: 'Órbita', syn: 'glandula lagrimal saco conducto nasolagrimal', d: 'Glándula (superoexterna) → puntos y canalículos → saco lagrimal → conducto nasolagrimal → meato inferior.', inv: 'Secreción: VII (parasimpático).', f: 'Lubrica y protege la córnea.',
  c: 'Dacriocistitis: tumefacción dolorosa en el canto interno. Obstrucción congénita del conducto: epífora (masaje de Crigler). Ojo seco: Sjögren.',
});
I('oido_interno', {
  n: 'Oído interno y tímpano', g: 'Oído', syn: 'coclea caracol conductos semicirculares vestibulo timpano laberinto', d: 'Cóclea (audición), vestíbulo (aceleración lineal) y conductos semicirculares (rotación), dentro del temporal. Oculta el temporal para verlos.', inv: 'N. vestibulococlear (VIII).', f: 'Audición y equilibrio.',
  ex: 'Otoscopia (cono luminoso), Rinne, Weber y Dix-Hallpike.',
  c: 'VPPB: otolitos en el conducto posterior → Dix-Hallpike + y maniobra de Epley. Ménière: vértigo, hipoacusia y acúfenos. Otitis media aguda: tímpano abombado. Sordera súbita → corticoides.',
});
I('prostata', {
  n: 'Próstata y vesículas seminales', g: 'Órganos · pelvis', syn: 'HBP PSA seminal', d: 'Glándula bajo la vejiga, atravesada por la uretra. Zona periférica (cáncer) y de transición (hiperplasia).', f: 'Secreta parte del semen.',
  ex: 'Tacto rectal: tamaño, consistencia y nódulos.',
  c: 'Hiperplasia benigna: tamsulosina ± finasterida; retención aguda → sonda. Cáncer: nódulo pétreo, PSA, metástasis óseas blásticas. Prostatitis aguda: fiebre + próstata dolorosa (no masajear).',
});
I('testiculo', {
  n: 'Testículo, epidídimo y conducto deferente', g: 'Órganos · genitales', syn: 'escroto torsion epididimitis vasectomia', d: 'Gónadas en el escroto; el epidídimo, en su borde posterior, continúa con el conducto deferente por el cordón espermático.', f: 'Espermatozoides y testosterona.', irr: 'A. testicular (aorta). Linfa: ganglios retroperitoneales.',
  ex: 'Reflejo cremastérico, signo de Prehn, transiluminación.',
  c: 'TORSIÓN: dolor súbito, teste alto y horizontal, sin reflejo cremastérico → quirófano en <6 h. Epididimitis: dolor gradual, Prehn +. Masa dura indolora en joven = tumor (β-hCG, AFP, LDH).',
});
I('pene', {
  n: 'Pene y uretra', g: 'Órganos · genitales', syn: 'uretra cuerpos cavernosos esponjoso sonda', d: 'Dos cuerpos cavernosos y uno esponjoso que rodea la uretra. Uretra masculina: prostática, membranosa (la más estrecha y frágil) y esponjosa.', inv: 'N. pudendo (sensibilidad); S2–S4 parasimpático (erección); simpático (eyaculación).', f: 'Micción y cópula.',
  c: 'Trauma pélvico con sangre en el meato, próstata alta o hematoma perineal: NO sondar → uretrografía. Priapismo >4 h: urgencia. Parafimosis: reducir.',
});
