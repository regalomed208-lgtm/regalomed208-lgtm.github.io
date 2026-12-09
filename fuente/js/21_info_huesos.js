/* ===================== FICHAS · HUESOS ===================== */
I('occipital', {
  n: 'Hueso occipital', g: 'Cráneo · neurocráneo',
  d: 'Hueso impar posteroinferior del cráneo. Contiene el foramen magno, los cóndilos occipitales, la protuberancia occipital externa (inión), las líneas nucales y el conducto del hipogloso.',
  f: 'Protege lóbulos occipitales y cerebelo. Por el foramen magno pasan el bulbo raquídeo, las arterias vertebrales y las raíces espinales del XI. Articula el cráneo con la columna.',
  art: 'Atlantooccipital (con C1), parietales (sutura lambdoidea), temporales y esfenoides (sincondrosis esfenooccipital).',
  c: 'Fracturas de base de cráneo (signo de Battle, ojos de mapache, otolicuorrea). Herniación amigdalina por el foramen magno. Malformación de Chiari. Lambda = fontanela posterior (cierra a los 2–3 meses).',
});
I('esfenoides', {
  n: 'Esfenoides', g: 'Cráneo · base', syn: 'silla turca',
  d: 'Hueso impar en forma de mariposa en el centro de la base del cráneo: cuerpo (seno esfenoidal y silla turca), alas mayores, alas menores y apófisis pterigoides.',
  f: 'Aloja la hipófisis. Agujeros: canal óptico (II, a. oftálmica), fisura orbitaria superior (III, IV, V1, VI), agujero redondo (V2), oval (V3) y espinoso (a. meníngea media).',
  art: 'Articula con todos los huesos del neurocráneo y con vómer, palatinos y cigomáticos.',
  c: 'Abordaje transesfenoidal de adenomas hipofisarios. Pterion (unión frontal–parietal–temporal–esfenoides): hueso fino sobre la a. meníngea media → hematoma epidural con intervalo lúcido.',
});
I('temporal', {
  n: 'Hueso temporal', g: 'Cráneo · lateral', syn: 'peñasco mastoides',
  d: 'Hueso par con porciones escamosa, petrosa (peñasco: oído medio e interno), timpánica y mastoidea; apófisis estiloides y cigomática.',
  f: 'Protege el lóbulo temporal y aloja los órganos de la audición y el equilibrio. Conductos: auditivo interno (VII, VIII), carotídeo (carótida interna), agujero yugular (IX, X, XI, v. yugular interna), estilomastoideo (VII).',
  art: 'Temporomandibular (ATM), cigomático, parietal, occipital, esfenoides.',
  c: 'Fractura del peñasco: otorragia, hemotímpano, otolicuorrea, signo de Battle, hipoacusia y parálisis facial. Mastoiditis como complicación de otitis media aguda.',
});
I('frontal', {
  n: 'Hueso frontal', g: 'Cráneo · neurocráneo',
  d: 'Hueso impar que forma la frente, el techo de las órbitas y la fosa craneal anterior; contiene los senos frontales y el agujero/escotadura supraorbitario.',
  f: 'Protege los lóbulos frontales y forma el techo orbitario.',
  art: 'Parietales (sutura coronal), nasales, maxilares, cigomáticos, esfenoides, etmoides y lagrimales.',
  c: 'Sinusitis frontal complicada (tumor inflamatorio de Pott, absceso epidural). Fractura del seno frontal. Bregma = fontanela anterior: cierra hacia los 12–18 meses (abombada en hipertensión intracraneal, deprimida en deshidratación).',
});
I('parietal', {
  n: 'Hueso parietal', g: 'Cráneo · bóveda',
  d: 'Hueso par, cuadrilátero, que forma el techo y las paredes laterales del cráneo. Su cara interna lleva los surcos de la a. meníngea media.',
  f: 'Protege los lóbulos parietales.',
  art: 'Sutura sagital (con el contralateral), coronal (frontal), lambdoidea (occipital) y escamosa (temporal).',
  c: 'Fracturas parietotemporales → hematoma epidural. Craneosinostosis de la sutura sagital → escafocefalia. Cefalohematoma neonatal (no cruza suturas).',
});
I('cigomatico', {
  n: 'Hueso cigomático', g: 'Cara', syn: 'malar pomulo',
  d: 'Hueso par que forma la prominencia de la mejilla y parte de la pared lateral e inferior de la órbita. Su apófisis temporal y la cigomática del temporal forman el arco cigomático.',
  f: 'Contorno facial; origen del masetero.',
  art: 'Frontal, temporal, maxilar y esfenoides.',
  c: 'Fractura del complejo cigomático-maxilar («trípode»): aplanamiento malar, diplopía, hipoestesia infraorbitaria (n. infraorbitario) y trismus.',
});
I('maxilar', {
  n: 'Maxilar', g: 'Cara', syn: 'maxilar superior seno maxilar',
  d: 'Hueso par que forma la arcada dentaria superior, la mayor parte del paladar duro, el suelo de la órbita y paredes de la cavidad nasal. Contiene el seno maxilar, el mayor de los senos paranasales.',
  f: 'Sostiene los dientes superiores y separa la cavidad oral de la nasal.',
  art: 'Con todos los huesos de la cara excepto la mandíbula; frontal y etmoides.',
  c: 'Fracturas Le Fort I, II y III. Sinusitis maxilar (dolor referido a premolares/molares superiores). Fractura «blow-out» del suelo orbitario con atrapamiento del recto inferior (diplopía en la mirada vertical).',
});
I('nasal', {
  n: 'Huesos nasales', g: 'Cara', syn: 'huesos propios nariz',
  d: 'Pequeños huesos pares y oblongos que forman el dorso óseo de la nariz.',
  art: 'Frontal, maxilar, contralateral y etmoides.',
  c: 'El hueso facial que más se fractura. Siempre descartar hematoma septal: drenaje urgente para evitar necrosis del cartílago (nariz en silla de montar) o absceso.',
});
I('orbita', {
  n: 'Órbita', g: 'Cara · cavidad orbitaria',
  d: 'Cavidad piramidal formada por 7 huesos: frontal, cigomático, maxilar, esfenoides, etmoides, lagrimal y palatino. En el vértice: canal óptico y fisura orbitaria superior.',
  f: 'Contiene y protege el globo ocular, los músculos extraoculares, el n. óptico, vasos, nervios y grasa orbitaria.',
  c: 'Lámina papirácea (etmoides) muy fina → celulitis orbitaria por sinusitis etmoidal (proptosis, dolor con los movimientos oculares, oftalmoplejía: urgencia). Fractura blow-out: enoftalmos y diplopía. Síndrome del vértice orbitario.',
});
I('fosas_nasales', {
  n: 'Cavidad nasal', g: 'Cara · vía aérea superior', syn: 'fosas nasales tabique cornetes',
  d: 'Dos cavidades separadas por el tabique (lámina perpendicular del etmoides, vómer y cartílago septal). Paredes laterales con cornetes superior, medio e inferior y sus meatos.',
  f: 'Acondiciona el aire (calienta, humedece, filtra), olfación (techo, lámina cribosa), drenaje de los senos paranasales (meato medio) y del conducto nasolagrimal (meato inferior).',
  c: 'Área de Kiesselbach (tabique anteroinferior): origen del ~90% de las epistaxis (compresión 10–15 min, cabeza hacia delante). Epistaxis posterior (a. esfenopalatina) en ancianos/hipertensos. Rinorrea de LCR en fractura de la lámina cribosa (prueba de β2-transferrina).',
});
I('mandibula', {
  n: 'Mandíbula', g: 'Cara', syn: 'maxilar inferior',
  d: 'Hueso impar y móvil de la cara: cuerpo (arcada dentaria inferior), rama, ángulo, apófisis coronoides (inserción del temporal) y cóndilo. Agujero mentoniano y conducto mandibular (n. alveolar inferior).',
  f: 'Masticación, habla y soporte de los dientes inferiores.',
  art: 'Articulación temporomandibular (ATM) bilateral.',
  c: 'Fracturas frecuentes en cóndilo y ángulo, a menudo dobles (el hueso es un anillo). Luxación de la ATM: reducción presionando hacia abajo y atrás. Maniobra de elevación del mentón/tracción mandibular para abrir la vía aérea.',
});
I('dientes', {
  n: 'Dientes', g: 'Cara · cavidad oral', syn: 'dentadura piezas dentales muelas',
  d: 'Adulto: 32 piezas (por hemiarcada: 2 incisivos, 1 canino, 2 premolares, 3 molares). Niño: 20 dientes temporales. Esmalte, dentina, pulpa y cemento. Notación FDI: cuadrantes 1–4 (11 = incisivo central superior derecho).',
  f: 'Cortar, desgarrar y triturar los alimentos; fonación.',
  inv: 'Superiores: nn. alveolares superiores (V2). Inferiores: n. alveolar inferior (V3).',
  c: 'Infecciones odontogénicas → angina de Ludwig (celulitis del suelo de la boca con riesgo de vía aérea). Dolor dental referido al oído. Avulsión dental: reimplantar o transportar el diente en leche/suero.',
});
I('hioides', {
  n: 'Hueso hioides', g: 'Cuello',
  d: 'Hueso en U a nivel de C3, sin articulación con otros huesos: cuerpo, astas mayores y menores, suspendido por músculos y ligamentos.',
  f: 'Soporte de la lengua y anclaje de músculos supra e infrahioideos; participa en la deglución y la fonación.',
  c: 'Su fractura sugiere estrangulación manual. Quiste del conducto tirogloso (masa de línea media que asciende al sacar la lengua); el procedimiento de Sistrunk reseca el cuerpo del hioides.',
});
I('atlas', {
  n: 'Atlas (C1)', g: 'Columna cervical',
  d: 'Primera vértebra cervical: anillo sin cuerpo ni apófisis espinosa, con arcos anterior y posterior y dos masas laterales.',
  f: 'Sostiene el cráneo; la articulación atlantooccipital permite la flexoextensión de la cabeza (gesto de «sí»).',
  art: 'Cóndilos occipitales (atlantooccipital) y axis (atlantoaxial).',
  c: 'Fractura de Jefferson (estallido por carga axial). La a. vertebral corre sobre el arco posterior. Inestabilidad atlantoaxial en artritis reumatoide y síndrome de Down (precaución al intubar).',
});
I('axis', {
  n: 'Axis (C2)', g: 'Columna cervical', syn: 'odontoides',
  d: 'Segunda vértebra cervical; su apófisis odontoides (diente) se proyecta hacia arriba dentro del anillo del atlas, sujeta por el ligamento transverso.',
  f: 'Pivote de la rotación de la cabeza (gesto de «no»): ~50% de la rotación cervical ocurre en C1–C2.',
  c: 'Fractura de odontoides (tipos I–III de Anderson-D’Alonzo; la II es la más frecuente e inestable, típica del anciano por caída). Fractura del ahorcado (pedículos de C2).',
});
I('vert_cerv', {
  n: 'Vértebras cervicales', g: 'Columna cervical (C3–C7)', syn: 'cervical columna',
  d: 'Cuerpos pequeños, agujeros transversos (paso de la a. vertebral de C6 a C1) y apófisis espinosas bífidas. C7 = vértebra prominente (espinosa larga y palpable).',
  f: 'Soporte y gran movilidad de cabeza y cuello; protegen la médula cervical.',
  art: 'Discos, articulaciones facetarias y uncovertebrales (de Luschka).',
  c: 'Reglas Canadian C-spine/NEXUS para decidir imagen en trauma. Lesión medular C3–C5 compromete el diafragma (n. frénico). Radiculopatías C6 y C7 son las más frecuentes. Collarín + inmovilización en trauma de alta energía.',
});
I('vert_tor', {
  n: 'Vértebras torácicas', g: 'Columna torácica (T1–T12)', syn: 'dorsal columna',
  d: 'Cuerpos en forma de corazón con carillas para las costillas, apófisis espinosas largas e inclinadas hacia abajo y facetas en el plano frontal.',
  f: 'Protegen la médula torácica y forman la pared posterior del tórax; poca movilidad por la caja costal.',
  c: 'Fracturas por compresión osteoporótica (cifosis, pérdida de talla). Metástasis vertebrales: dolor nocturno; la compresión medular es una urgencia (dexametasona + RM de toda la columna). Referencias: T4 ángulo esternal, T7 punta de la escápula.',
});
I('vert_lum', {
  n: 'Vértebras lumbares', g: 'Columna lumbar (L1–L5)', syn: 'lumbar columna',
  d: 'Cuerpos grandes y reniformes, apófisis espinosas cuadradas y horizontales, facetas en el plano sagital. La médula termina en L1–L2 (cono medular).',
  f: 'Soportan la mayor carga axial y permiten la flexoextensión del tronco.',
  c: 'Punción lumbar en L3–L4 o L4–L5 (la línea entre las crestas ilíacas cruza L4). Hernias discales L4–L5 y L5–S1 (~95%). Espondilolistesis. Banderas rojas de lumbalgia: fiebre, pérdida de peso, cáncer previo, déficit neurológico, síndrome de cauda equina.',
});
I('disco', {
  n: 'Discos intervertebrales', g: 'Columna', syn: 'hernia discal nucleo pulposo',
  d: 'Fibrocartílago entre los cuerpos vertebrales (de C2 a S1): anillo fibroso externo y núcleo pulposo gelatinoso central.',
  f: 'Amortiguan las cargas y permiten la movilidad; aportan ~25% de la altura de la columna.',
  c: 'Hernia típicamente posterolateral → comprime la raíz que sale por debajo (hernia L4–L5 → raíz L5; L5–S1 → raíz S1). Lasègue positivo. Alarma: retención urinaria, anestesia en silla de montar, déficit motor progresivo → RM urgente.',
});
I('sacro', {
  n: 'Sacro', g: 'Columna · pelvis',
  d: 'Cinco vértebras fusionadas (S1–S5) en forma de cuña: promontorio, agujeros sacros anteriores y posteriores e hiato sacro.',
  f: 'Transmite el peso del tronco a la pelvis; forma la pared posterior de la pelvis.',
  art: 'L5 (lumbosacra), ilíacos (sacroilíacas) y cóccix.',
  c: 'Sacroileítis (espondiloartritis, HLA-B27: dolor lumbar inflamatorio nocturno). Fracturas por insuficiencia en osteoporosis. Anestesia caudal por el hiato sacro en pediatría. Úlceras por presión sacras: cambios posturales cada 2 h.',
});
I('coccix', {
  n: 'Cóccix', g: 'Columna',
  d: 'Tres a cinco vértebras rudimentarias fusionadas.',
  f: 'Inserción del glúteo mayor, del elevador del ano y del ligamento anococcígeo.',
  c: 'Coccigodinia (tras caídas o el parto). Enfermedad pilonidal en la región sacrococcígea.',
});
I('esternon', {
  n: 'Esternón', g: 'Tórax', syn: 'angulo de louis xifoides manubrio',
  d: 'Hueso plano anterior: manubrio, cuerpo y apófisis xifoides. Ángulo esternal (de Louis) = unión manubrio-cuerpo, a nivel de la 2.ª costilla y del disco T4–T5.',
  f: 'Protege corazón y grandes vasos; anclaje de clavículas y cartílagos costales.',
  art: 'Esternoclaviculares y esternocostales.',
  c: 'El ángulo de Louis sirve para contar espacios intercostales. RCP: compresiones en la mitad inferior del esternón, 5–6 cm, 100–120/min. Esternotomía media en cirugía cardíaca. Fractura esternal en trauma: descartar contusión miocárdica (ECG, troponina).',
});
I('costilla', {
  n: 'Costillas', g: 'Tórax · caja torácica', syn: 'arcos costales',
  d: '12 pares: 1–7 verdaderas (cartílago propio al esternón), 8–10 falsas (al cartílago superior) y 11–12 flotantes. El surco costal del borde inferior aloja vena, arteria y nervio intercostales (VAN, de arriba abajo).',
  f: 'Forman la caja torácica, protegen las vísceras y participan en la ventilación (movimientos en asa de balde y en brazo de bomba).',
  art: 'Costovertebrales, costotransversas y costocondrales.',
  c: 'Toracocentesis y tubo pleural por el borde SUPERIOR de la costilla inferior (5.º EIC, línea axilar media para el tubo). Fractura de 1.ª–2.ª costilla = trauma de alta energía (buscar lesión vascular). Tórax volante (≥3 costillas fracturadas en 2 puntos): movimiento paradójico y contusión pulmonar. Fracturas bajas: buscar lesión de hígado/bazo.',
});
I('cartilago_costal', {
  n: 'Cartílagos costales', g: 'Tórax',
  d: 'Cartílago hialino que prolonga las costillas hacia el esternón; los de la 7.ª a la 10.ª forman el reborde costal.',
  f: 'Dan elasticidad a la caja torácica durante la respiración y la RCP.',
  c: 'Costocondritis / síndrome de Tietze: dolor torácico reproducible a la palpación (diagnóstico de exclusión: descartar causas cardíacas). Se calcifican con la edad.',
});
I('clavicula', {
  n: 'Clavícula', g: 'Cintura escapular',
  d: 'Hueso largo en forma de S horizontal, entre el manubrio y el acromion; el primer hueso en osificar.',
  f: 'Puntal que mantiene el hombro separado del tórax; transmite fuerzas del miembro superior al esqueleto axial y protege los vasos subclavios y el plexo braquial.',
  art: 'Esternoclavicular y acromioclavicular.',
  c: 'Fractura más frecuente en el tercio medio (el fragmento medial sube por el ECM). Fractura neonatal por distocia de hombros. Luxación esternoclavicular posterior: puede comprimir tráquea y grandes vasos (urgencia).',
});
I('escapula', {
  n: 'Escápula', g: 'Cintura escapular', syn: 'omoplato acromion coracoides glenoides',
  d: 'Hueso plano triangular sobre las costillas 2–7: espina, acromion, apófisis coracoides, cavidad glenoidea y fosas supraespinosa, infraespinosa y subescapular.',
  f: 'Base móvil del hombro; inserción de 17 músculos, incluido el manguito rotador. Ritmo escapulohumeral 1:2.',
  art: 'Glenohumeral, acromioclavicular y «articulación» escapulotorácica.',
  c: 'Escápula alada por lesión del n. torácico largo (serrato anterior). Las fracturas de escápula indican alta energía: buscar lesiones torácicas asociadas.',
});
I('humero', {
  n: 'Húmero', g: 'Miembro superior · brazo',
  d: 'Hueso largo del brazo: cabeza, cuellos anatómico y quirúrgico, troquíter y troquín, surco bicipital, surco del n. radial, epicóndilos, tróclea y cóndilo (capítulo).',
  f: 'Palanca del brazo e inserción de los músculos del hombro y el brazo.',
  art: 'Glenohumeral (hombro); humerocubital y humerorradial (codo).',
  c: 'Nervio en riesgo según el nivel: cuello quirúrgico → n. axilar; diáfisis (surco radial) → n. radial (mano caída); supracondílea en niños → a. braquial y n. mediano/interóseo anterior (riesgo de contractura de Volkmann); epicóndilo medial → n. cubital.',
});
I('cubito', {
  n: 'Cúbito', g: 'Miembro superior · antebrazo', syn: 'ulna olecranon',
  d: 'Hueso medial del antebrazo: olécranon, apófisis coronoides, escotadura troclear, cabeza distal y apófisis estiloides.',
  f: 'Forma la bisagra principal del codo; eje fijo de la pronosupinación.',
  art: 'Humerocubital y radiocubitales proximal y distal.',
  c: 'Fractura-luxación de Monteggia (diáfisis cubital + luxación de la cabeza radial). Fractura de olécranon. Fractura aislada de la diáfisis «de defensa» (parada de golpe).',
});
I('radio', {
  n: 'Radio', g: 'Miembro superior · antebrazo',
  d: 'Hueso lateral del antebrazo: cabeza, cuello, tuberosidad bicipital y extremo distal ancho con la estiloides radial.',
  f: 'Rota alrededor del cúbito en la pronosupinación; principal superficie articular con el carpo.',
  art: 'Humerorradial, radiocubitales y radiocarpiana.',
  c: 'Fractura de Colles (distal con desplazamiento dorsal, «dorso de tenedor»): la más frecuente en mayores con osteoporosis. Smith (desplazamiento volar). Galeazzi (diáfisis radial + luxación radiocubital distal). Pronación dolorosa del niño (subluxación de la cabeza radial).',
});
I('escafoides', {
  n: 'Escafoides', g: 'Carpo · fila proximal',
  d: 'Hueso más lateral de la fila proximal del carpo, en forma de barca, en el suelo de la tabaquera anatómica.',
  art: 'Radio, semilunar, grande, trapecio y trapezoide.',
  c: 'El hueso del carpo que más se fractura (caída sobre la mano extendida). Dolor en la tabaquera anatómica → inmovilizar aunque la radiografía sea normal y repetir a los 10–14 días. Irrigación retrógrada → riesgo de necrosis avascular del polo proximal y seudoartrosis.',
});
I('semilunar', {
  n: 'Semilunar', g: 'Carpo · fila proximal',
  d: 'Hueso en forma de media luna entre el escafoides y el piramidal, frente al radio.',
  c: 'Luxación del semilunar/perisemilunar (puede comprimir el n. mediano en el túnel carpiano; signo de la «taza volcada» en la radiografía lateral). Enfermedad de Kienböck (necrosis avascular).',
});
I('piramidal', {
  n: 'Piramidal', g: 'Carpo · fila proximal',
  d: 'Hueso de la fila proximal, medial al semilunar; articula con el pisiforme en su cara palmar.',
  c: 'La fractura dorsal por avulsión es la segunda fractura más frecuente del carpo.',
});
I('pisiforme', {
  n: 'Pisiforme', g: 'Carpo · fila proximal',
  d: 'Hueso sesamoideo dentro del tendón del flexor cubital del carpo, sobre el piramidal; palpable en la base de la eminencia hipotenar.',
  f: 'Límite medial del canal de Guyon (n. y a. cubitales).',
  c: 'Referencia palpable; compresión del n. cubital en el canal de Guyon (ciclistas).',
});
I('trapecio', {
  n: 'Trapecio (hueso)', g: 'Carpo · fila distal',
  d: 'Hueso lateral de la fila distal; articulación en silla de montar con el 1.er metacarpiano.',
  f: 'Permite la oposición del pulgar.',
  c: 'Rizartrosis (artrosis trapeciometacarpiana): muy frecuente en mujeres mayores; dolor en la base del pulgar al hacer pinza.',
});
I('trapezoide', {
  n: 'Trapezoide', g: 'Carpo · fila distal',
  d: 'Pequeño hueso de la fila distal entre el trapecio y el grande; articula con el 2.º metacarpiano.',
  c: 'Fractura poco frecuente.',
});
I('grande', {
  n: 'Hueso grande', g: 'Carpo · fila distal', syn: 'capitato',
  d: 'El mayor hueso del carpo, en el centro de la fila distal; articula con el 3.er metacarpiano.',
  f: 'Centro de rotación de la muñeca.',
  c: 'Primer hueso del carpo en osificar (útil para estimar la edad ósea).',
});
I('ganchoso', {
  n: 'Ganchoso', g: 'Carpo · fila distal', syn: 'hamato',
  d: 'Hueso medial de la fila distal con una apófisis en gancho (unciforme) palpable en la palma.',
  f: 'Límite del canal de Guyon e inserción del retináculo flexor (túnel carpiano).',
  c: 'Fractura del gancho en golfistas y deportes de raqueta; puede lesionar el n. cubital.',
});
I('metacarpianos', {
  n: 'Metacarpianos', g: 'Mano',
  d: 'Cinco huesos largos (I–V) que forman el esqueleto de la palma: base, cuerpo y cabeza (nudillos).',
  art: 'Carpometacarpianas y metacarpofalángicas (MCF).',
  c: 'Fractura del boxeador (cuello del 5.º). Fractura de Bennett (base del 1.º, intraarticular). Herida sobre la MCF tras un puñetazo contra dientes («fight bite»): alto riesgo de artritis séptica → lavado y antibiótico.',
});
I('falanges_mano', {
  n: 'Falanges de la mano', g: 'Mano · dedos',
  d: '14 falanges: proximal, media y distal en los dedos II–V; el pulgar solo tiene proximal y distal.',
  art: 'Interfalángicas proximales (IFP) y distales (IFD).',
  c: 'Dedo en martillo (avulsión del extensor en la falange distal: férula 6–8 semanas). Dedo de jersey (avulsión del flexor profundo). Nódulos de Heberden (IFD, artrosis) y Bouchard (IFP). Panadizo y paroniquia.',
});
I('coxal', {
  n: 'Hueso coxal', g: 'Pelvis', syn: 'iliaco ilion isquion pubis cadera pelvis',
  d: 'Fusión de ilion, isquion y pubis en el acetábulo. Referencias: cresta ilíaca, EIAS, EIAI, EIPS, tuberosidad isquiática, rama isquiopúbica, sínfisis del pubis y agujero obturador.',
  f: 'Une el tronco con el miembro inferior, protege las vísceras pélvicas e inserta músculos del tronco y del muslo.',
  art: 'Sacroilíaca, sínfisis del pubis y coxofemoral (cadera).',
  c: 'Fractura de pelvis inestable → hemorragia potencialmente mortal: faja pélvica centrada en los trocánteres. La EIAS es referencia del punto de McBurney. Biopsia de médula ósea en la cresta ilíaca posterior.',
});
I('femur', {
  n: 'Fémur', g: 'Miembro inferior · muslo',
  d: 'El hueso más largo y fuerte: cabeza, cuello (ángulo ~125°), trocánteres mayor y menor, línea áspera y cóndilos medial y lateral.',
  f: 'Transmite el peso del cuerpo de la pelvis a la tibia; palanca de la marcha.',
  art: 'Coxofemoral, femorotibial y femoropatelar.',
  c: 'Fractura de cadera del anciano: miembro acortado y en rotación externa; cirugía precoz (<48 h). Fractura subcapital desplazada → necrosis avascular (a. circunfleja femoral medial). Fractura diafisaria: pérdida de 1–1,5 L de sangre; riesgo de embolia grasa.',
});
I('rotula', {
  n: 'Rótula', g: 'Rodilla', syn: 'patela',
  d: 'El mayor hueso sesamoideo, dentro del tendón del cuádriceps.',
  f: 'Aumenta el brazo de palanca del cuádriceps y protege la rodilla.',
  art: 'Femoropatelar.',
  c: 'Luxación lateral en jóvenes. Fractura por caída directa: comprobar la extensión activa de la rodilla. Rótula bipartita (variante normal). Reglas de Ottawa de rodilla para pedir radiografía.',
});
I('tibia', {
  n: 'Tibia', g: 'Miembro inferior · pierna',
  d: 'Hueso medial y portador de peso de la pierna: meseta tibial, tuberosidad anterior, cresta subcutánea y maléolo medial.',
  f: 'Soporta el peso corporal y lo transmite al pie.',
  art: 'Rodilla, tibioperoneas proximal y distal, tobillo.',
  c: 'Fractura abierta más frecuente (cara anteromedial subcutánea). Síndrome compartimental (dolor desproporcionado y al estiramiento pasivo). Osgood-Schlatter en adolescentes. Acceso intraóseo: 1–2 cm bajo la tuberosidad, en la cara medial plana.',
});
I('perone', {
  n: 'Peroné', g: 'Miembro inferior · pierna', syn: 'fibula',
  d: 'Hueso lateral y delgado de la pierna: cabeza, cuello, diáfisis y maléolo lateral (más distal que el medial).',
  f: 'Inserción muscular y estabilidad lateral del tobillo; soporta muy poco peso.',
  art: 'Tibioperoneas proximal y distal, tobillo.',
  c: 'Fractura del cuello → lesión del n. peroneo común (pie caído). Fractura de Maisonneuve (peroné proximal + lesión del tobillo). Clasificación de Weber (A, B, C) en fracturas maleolares. Colgajo libre de peroné.',
});
I('astragalo', {
  n: 'Astrágalo', g: 'Pie · tarso', syn: 'talus',
  d: 'Hueso del tarso sin inserciones musculares y cubierto en un ~60% de cartílago: cabeza, cuello y cuerpo (tróclea).',
  f: 'Transmite el peso de la tibia al retropié y al antepié; eje del tobillo.',
  art: 'Talocrural (tobillo), subastragalina (calcáneo) y talonavicular.',
  c: 'Fractura del cuello (accidentes de tráfico) con alto riesgo de necrosis avascular (clasificación de Hawkins). Lesiones osteocondrales tras esguinces.',
});
I('calcaneo', {
  n: 'Calcáneo', g: 'Pie · tarso', syn: 'talon',
  d: 'El mayor hueso del tarso; forma el talón. Tuberosidad posterior (inserción del tendón de Aquiles) y sustentáculo del astrágalo.',
  f: 'Primer punto de apoyo en la marcha; palanca del tríceps sural.',
  art: 'Subastragalina y calcaneocuboidea.',
  c: 'Fractura por caída de altura sobre los talones → buscar fractura vertebral lumbar asociada (~10%); ángulo de Böhler. Fascitis plantar (dolor matutino en el talón). Enfermedad de Sever en niños.',
});
I('navicular', {
  n: 'Navicular', g: 'Pie · tarso', syn: 'escafoides del pie',
  d: 'Hueso medial del tarso entre la cabeza del astrágalo y las cuñas; tuberosidad medial donde se inserta el tibial posterior.',
  f: 'Clave del arco longitudinal medial.',
  c: 'Fractura por estrés en deportistas. Navicular accesorio. Las reglas de Ottawa de pie incluyen palpar el navicular.',
});
I('cuboides', {
  n: 'Cuboides', g: 'Pie · tarso',
  d: 'Hueso lateral del tarso entre el calcáneo y los metatarsianos IV–V; surco para el tendón del peroneo largo.',
  f: 'Soporte del arco lateral.',
  c: 'Síndrome del cuboides (subluxación); fractura «en cascanueces».',
});
I('cuneiformes', {
  n: 'Cuneiformes', g: 'Pie · tarso', syn: 'cuñas',
  d: 'Tres huesos (medial, intermedio y lateral) entre el navicular y los metatarsianos I–III.',
  f: 'Forman el arco transverso del pie.',
  c: 'Lesión de Lisfranc (tarsometatarsiana): se pasa por alto con frecuencia; sospecharla ante dolor en el mediopié y equimosis plantar.',
});
I('metatarsianos', {
  n: 'Metatarsianos', g: 'Pie · antepié',
  d: 'Cinco huesos largos (I–V). El I es corto y grueso, con dos sesamoideos; el V tiene una tuberosidad donde se inserta el peroneo corto.',
  f: 'Apoyo anterior del pie y despegue en la marcha.',
  c: 'Fractura por estrés (de marcha) del 2.º–3.º. Fractura de Jones (diáfisis proximal del 5.º: mala consolidación) vs avulsión de la tuberosidad (esguince en inversión). Hallux valgus. Neuroma de Morton (3.er espacio).',
});
I('falanges_pie', {
  n: 'Falanges del pie', g: 'Pie · dedos',
  d: '14 falanges: el hallux tiene 2 y los demás dedos 3.',
  f: 'Estabilidad y despegue en la marcha.',
  c: 'Podagra (gota en la 1.ª MTF). Uña encarnada. Dedos en martillo y en garra. Fracturas por golpe directo (sindactilia con esparadrapo).',
});
