/* ===================== FICHAS · SISTEMA NERVIOSO ===================== */
I('cerebro', {
  n: 'Cerebro', g: 'Sistema nervioso central · encéfalo', syn: 'encefalo hemisferios corteza',
  d: 'Dos hemisferios unidos por el cuerpo calloso. Corteza con lóbulos frontal, parietal, temporal, occipital e ínsula; núcleos basales, tálamo e hipotálamo.',
  f: 'Frontal: motor (giro precentral), planificación, conducta, área de Broca (expresión del lenguaje). Parietal: sensibilidad (giro poscentral), integración visuoespacial. Temporal: audición, memoria (hipocampo), área de Wernicke (comprensión). Occipital: visión.',
  irr: 'Aa. cerebrales anterior y media (carótida interna) y posterior (basilar), unidas por el polígono de Willis.',
  c: 'Ictus de la cerebral media: hemiparesia e hipoestesia faciobraquial contralateral, afasia (hemisferio dominante) o negligencia. Cerebral anterior: déficit crural contralateral. Código ictus: hora de inicio, glucemia, NIHSS, TC; trombólisis hasta 4,5 h. Hipertensión intracraneal: cefalea, vómitos, papiledema, tríada de Cushing (HTA, bradicardia, respiración irregular).',
});
I('cerebelo', {
  n: 'Cerebelo', g: 'Sistema nervioso central · fosa posterior',
  d: 'En la fosa craneal posterior, bajo la tienda del cerebelo: vermis central y dos hemisferios, unidos al tronco por los pedúnculos cerebelosos.',
  f: 'Coordinación del movimiento, equilibrio, tono y aprendizaje motor. Sus lesiones dan síntomas HOMOLATERALES.',
  irr: 'Aa. cerebelosas superior, anteroinferior (AICA) y posteroinferior (PICA).',
  ex: 'Dedo-nariz, talón-rodilla, movimientos alternantes, marcha en tándem, nistagmo.',
  c: 'Síndrome cerebeloso: ataxia, dismetría, disdiadococinesia, nistagmo, disartria escándida, marcha de base amplia. Vermis → ataxia de tronco (alcoholismo). Hemorragia o infarto cerebeloso >3 cm → compresión del tronco e hidrocefalia (cirugía urgente).',
});
I('tronco_encefalico', {
  n: 'Tronco encefálico', g: 'Sistema nervioso central', syn: 'mesencefalo protuberancia puente bulbo',
  d: 'Mesencéfalo, protuberancia y bulbo raquídeo; conecta cerebro, cerebelo y médula y contiene los núcleos de los pares craneales III–XII.',
  f: 'Vías motoras y sensitivas, centros respiratorio y cardiovascular, sistema reticular activador (vigilia), reflejos pupilar, corneal, nauseoso y tusígeno.',
  irr: 'Sistema vertebrobasilar.',
  c: 'Síndromes alternos (par craneal homolateral + vía larga contralateral): Wallenberg (bulbar lateral; PICA/vertebral), Weber (III + hemiparesia contralateral). Herniación uncal: midriasis homolateral y coma. Muerte encefálica: coma, ausencia de reflejos de tronco y test de apnea positivo.',
});
I('medula_espinal', {
  n: 'Médula espinal', g: 'Sistema nervioso central',
  d: 'Del foramen magno a L1–L2 (cono medular) en el adulto; 31 pares de nervios espinales (8 C, 12 T, 5 L, 5 S, 1 Co). Engrosamientos cervical y lumbar. Sustancia gris en H y sustancia blanca periférica.',
  f: 'Conduce los impulsos motores (corticoespinal) y sensitivos (espinotalámico: dolor y temperatura; cordones posteriores: propiocepción y vibración) y es centro de reflejos.',
  irr: 'A. espinal anterior (2/3 anteriores) y dos espinales posteriores; a. de Adamkiewicz (T9–T12).',
  c: 'Síndrome medular anterior (motor + dolor/temperatura, respeta la propiocepción). Centromedular (brazos > piernas; hiperextensión cervical en ancianos). Brown-Séquard (motor y propiocepción homolaterales, dolor y temperatura contralaterales). Shock neurogénico: hipotensión + bradicardia.',
});
I('cola_caballo', {
  n: 'Cola de caballo', g: 'Sistema nervioso periférico · raíces', syn: 'cauda equina',
  d: 'Raíces lumbares, sacras y coccígeas que descienden dentro del saco dural por debajo del cono medular (L2–S2), junto al filum terminal.',
  f: 'Inervación motora y sensitiva de los miembros inferiores, el periné, la vejiga y el recto.',
  c: 'Síndrome de cauda equina (hernia discal masiva, tumor, absceso): anestesia en silla de montar, retención o incontinencia urinaria, pérdida de tono anal, debilidad flácida de las piernas → RM urgente y descompresión. La punción lumbar se hace aquí: las raíces flotan y se apartan de la aguja.',
});
I('intercostales', {
  n: 'Nervios intercostales', g: 'Nervios del tronco',
  or: 'Ramos ventrales de T1–T11 (T12 = n. subcostal).',
  rec: 'Bajo cada costilla, en el surco costal con la vena y la arteria (V-A-N de arriba abajo), entre los intercostales interno e íntimo.',
  m: 'Músculos intercostales; T7–T12 inervan también la pared abdominal.',
  s: 'Piel del tórax y del abdomen en bandas: T4 pezón, T6 xifoides, T10 ombligo, T12 región suprapúbica. Pleura parietal y peritoneo periférico.',
  c: 'Herpes zóster: erupción en un dermatoma que no cruza la línea media. Neuralgia postoracotomía. Bloqueos intercostales en fracturas costales. Los procedimientos se hacen por encima de la costilla inferior.',
});
I('optico', {
  n: 'Nervio óptico (II)', g: 'Pares craneales', syn: 'par craneal ii vision',
  or: 'Axones de las células ganglionares de la retina (disco óptico).',
  rec: 'Órbita → canal óptico → quiasma (cruzan las fibras nasales) → tracto óptico → cuerpo geniculado lateral → radiaciones ópticas → corteza occipital.',
  s: 'Visión (sensibilidad especial).',
  ex: 'Agudeza visual, campos visuales por confrontación, reflejos pupilares, fondo de ojo.',
  c: 'Nervio → ceguera monocular. Quiasma (adenoma hipofisario) → hemianopsia bitemporal. Tracto/radiaciones → hemianopsia homónima contralateral. Defecto pupilar aferente (Marcus Gunn). Papiledema (hipertensión intracraneal). Neuritis óptica (esclerosis múltiple). Reflejo fotomotor: aferente II, eferente III.',
});
I('trigemino', {
  n: 'Nervio trigémino (V)', g: 'Pares craneales', syn: 'par craneal v',
  or: 'Cara lateral de la protuberancia; ganglio de Gasser en la fosa media.',
  r: 'V1 oftálmico (fisura orbitaria superior), V2 maxilar (agujero redondo) y V3 mandibular (agujero oval; la única rama con fibras motoras).',
  m: 'Músculos masticadores (masetero, temporal, pterigoideos), milohioideo, vientre anterior del digástrico, tensores del tímpano y del velo del paladar.',
  s: 'Piel de la cara, córnea, mucosas nasal y oral, 2/3 anteriores de la lengua (sensibilidad general), duramadre.',
  ex: 'Sensibilidad en las 3 ramas, reflejo corneal, apretar los dientes; al abrir la boca la mandíbula se desvía hacia el lado lesionado.',
  c: 'Neuralgia del trigémino (dolor lancinante en V2/V3; carbamazepina). Herpes zóster oftálmico: lesión en la punta de la nariz (signo de Hutchinson) → riesgo ocular, derivar a oftalmología.',
});
I('facial', {
  n: 'Nervio facial (VII)', g: 'Pares craneales', syn: 'par craneal vii paralisis de bell',
  or: 'Surco bulboprotuberancial (ángulo pontocerebeloso).',
  rec: 'Conducto auditivo interno → canal facial del temporal (ganglio geniculado) → agujero estilomastoideo → parótida, donde da 5 ramas: temporal, cigomática, bucal, marginal mandibular y cervical.',
  m: 'Músculos de la expresión facial, estapedio, estilohioideo y vientre posterior del digástrico.',
  s: 'Gusto de los 2/3 anteriores de la lengua (cuerda del tímpano). Parasimpático: glándulas lagrimal, submandibular y sublingual.',
  ex: 'Levantar cejas, cerrar los ojos con fuerza, mostrar dientes, inflar mejillas.',
  c: 'Parálisis periférica (Bell): toda la hemicara, incluida la frente → prednisona en <72 h y protección ocular. Central (ictus): respeta la frente. Otras causas: Ramsay Hunt (vesículas en el oído), Lyme, tumor parotídeo, fractura del temporal. Hiperacusia por parálisis del estapedio.',
});
I('vago', {
  n: 'Nervio vago (X)', g: 'Pares craneales', syn: 'par craneal x neumogastrico',
  or: 'Bulbo raquídeo (surco retroolivar).',
  rec: 'Sale por el agujero yugular; baja en la vaina carotídea entre la carótida y la yugular interna; en el tórax pasa detrás del hilio pulmonar, forma el plexo esofágico y cruza el diafragma con el esófago (T10) como troncos vagales anterior y posterior.',
  r: 'Faríngeos, laríngeo superior, laríngeo recurrente, cardíacos, pulmonares, esofágicos, gástricos, hepáticos y celíacos.',
  m: 'Músculos del paladar, la faringe y la laringe. Parasimpático del corazón, los pulmones y el tubo digestivo hasta el ángulo esplénico del colon.',
  s: 'Faringe, laringe, vísceras torácicas y abdominales; parte del conducto auditivo externo.',
  c: 'Lesión: úvula desviada al lado sano, disfonía, disfagia, reflejo nauseoso abolido. Maniobras vagales (Valsalva modificada, masaje del seno carotídeo) en la TSV. Síncope vasovagal.',
});
I('laringeo_recurrente', {
  n: 'Nervio laríngeo recurrente', g: 'Pares craneales · rama del vago', syn: 'recurrente',
  or: 'Rama del n. vago.',
  rec: 'El derecho rodea la a. subclavia derecha; el izquierdo, el arco aórtico junto al ligamento arterioso. Ambos ascienden por el surco traqueoesofágico hasta la laringe.',
  m: 'Todos los músculos intrínsecos de la laringe excepto el cricotiroideo; incluye el cricoaritenoideo posterior, único abductor de las cuerdas vocales.',
  s: 'Mucosa laríngea por debajo de las cuerdas vocales.',
  c: 'Riesgo en la tiroidectomía: lesión unilateral → disfonía; bilateral → estridor y obstrucción de la vía aérea. Disfonía por compresión del izquierdo: cáncer de pulmón, aneurisma aórtico, aurícula izquierda dilatada (síndrome de Ortner).',
});
I('accesorio', {
  n: 'Nervio accesorio (XI)', g: 'Pares craneales', syn: 'par craneal xi espinal',
  or: 'Raíces de los segmentos C1–C5 que ascienden por el foramen magno.',
  rec: 'Sale por el agujero yugular, inerva el ECM y cruza superficialmente el triángulo posterior del cuello hasta el trapecio.',
  m: 'Esternocleidomastoideo y trapecio.',
  ex: 'Girar la cabeza contra resistencia (ECM contralateral) y encoger los hombros (trapecio).',
  c: 'Lesión iatrogénica en biopsias ganglionares del triángulo posterior → hombro caído, dolor y debilidad para abducir.',
});
I('hipogloso', {
  n: 'Nervio hipogloso (XII)', g: 'Pares craneales', syn: 'par craneal xii lengua',
  or: 'Bulbo raquídeo (surco preolivar).',
  rec: 'Sale por el conducto del hipogloso, baja entre la carótida interna y la yugular interna y cruza las carótidas sobre el hioides para entrar en la lengua.',
  m: 'Todos los músculos de la lengua excepto el palatogloso (X).',
  ex: 'Sacar la lengua y moverla a los lados.',
  c: 'Lesión periférica: la lengua se desvía HACIA el lado lesionado, con atrofia y fasciculaciones (ELA). Riesgo en la endarterectomía carotídea.',
});
I('frenico', {
  n: 'Nervio frénico', g: 'Plexo cervical',
  or: 'Plexo cervical, C3–C5 (sobre todo C4).',
  rec: 'Baja sobre el escaleno anterior, pasa entre la a. y la v. subclavias y recorre el mediastino por delante del hilio pulmonar, sobre el pericardio, hasta el diafragma.',
  m: 'Único nervio motor del diafragma.',
  s: 'Pericardio, pleura mediastínica y diafragmática, peritoneo subdiafragmático.',
  c: 'Dolor referido al hombro (C4) por irritación diafragmática: absceso subfrénico, rotura esplénica, colecistitis. Parálisis diafragmática (hemidiafragma elevado) por tumor o cirugía cardíaca; el bloqueo interescalénico casi siempre lo bloquea. Hipo persistente.',
});
I('plexo_braquial', {
  n: 'Plexo braquial', g: 'Plexos nerviosos',
  or: 'Ramos ventrales C5–T1.',
  rec: 'Raíces (entre los escalenos) → troncos superior (C5–C6), medio (C7) e inferior (C8–T1) → divisiones (tras la clavícula) → fascículos lateral, posterior y medial alrededor de la a. axilar → ramos terminales.',
  r: 'Musculocutáneo, axilar, radial, mediano y cubital; además torácico largo, dorsal de la escápula, supraescapular, pectorales, toracodorsal y subescapulares.',
  m: 'Toda la musculatura del miembro superior y de la cintura escapular.',
  s: 'Piel del miembro superior.',
  c: 'Erb-Duchenne (C5–C6; distocia de hombros, caídas en moto): brazo en «propina de camarero». Klumpke (C8–T1; tracción del brazo en abducción): mano en garra ± síndrome de Horner. Tumor de Pancoast. Bloqueos interescalénico, supraclavicular, infraclavicular y axilar.',
});
I('musculocutaneo', {
  n: 'Nervio musculocutáneo', g: 'Plexo braquial · ramo terminal',
  or: 'Fascículo lateral (C5–C7).',
  rec: 'Perfora el coracobraquial y baja entre el bíceps y el braquial; en el codo se continúa como n. cutáneo antebraquial lateral.',
  m: 'Coracobraquial, bíceps y braquial.',
  s: 'Cara lateral del antebrazo.',
  c: 'Lesión aislada rara: debilidad para flexionar el codo y supinar, reflejo bicipital abolido, hipoestesia lateral del antebrazo.',
});
I('axilar', {
  n: 'Nervio axilar', g: 'Plexo braquial · ramo terminal', syn: 'circunflejo',
  or: 'Fascículo posterior (C5–C6).',
  rec: 'Pasa con la a. circunfleja humeral posterior por el espacio cuadrangular y rodea por detrás el cuello quirúrgico del húmero.',
  m: 'Deltoides y redondo menor.',
  s: 'Cara lateral del hombro («parche de sargento»).',
  c: 'Lesión en la luxación anterior de hombro y la fractura del cuello quirúrgico → no puede abducir el brazo, atrofia deltoidea y anestesia del parche de sargento. Explorar la sensibilidad antes y después de reducir una luxación.',
});
I('radial', {
  n: 'Nervio radial', g: 'Plexo braquial · ramo terminal',
  or: 'Fascículo posterior (C5–T1).',
  rec: 'Recorre el surco radial del húmero con la a. braquial profunda; delante del epicóndilo lateral se divide en rama superficial (sensitiva) y profunda (n. interóseo posterior, que atraviesa el supinador).',
  m: 'Extensores: tríceps, ancóneo, braquiorradial, extensores de la muñeca y los dedos, supinador y abductor largo del pulgar.',
  s: 'Cara posterior del brazo y el antebrazo; dorso lateral de la mano (1.er espacio interóseo dorsal).',
  ex: 'Extensión de la muñeca y los dedos; sensibilidad del dorso del 1.er espacio.',
  c: 'Fractura diafisaria del húmero o «parálisis del sábado noche» → mano caída con tríceps conservado. Muletas axilares → también afectan al tríceps. Lesión del interóseo posterior → dedos caídos sin muñeca caída ni déficit sensitivo.',
});
I('mediano', {
  n: 'Nervio mediano', g: 'Plexo braquial · ramo terminal', syn: 'tunel carpiano',
  or: 'Fascículos lateral y medial (C6–T1).',
  rec: 'Acompaña a la a. braquial; en el codo queda medial a ella, bajo la aponeurosis bicipital; pasa entre las cabezas del pronador redondo y entre los flexores superficial y profundo; entra en la mano por el túnel carpiano.',
  m: 'Casi todos los flexores del antebrazo (excepto flexor cubital del carpo y mitad medial del flexor profundo), pronadores, músculos tenares y lumbricales 1–2.',
  s: 'Palma lateral y cara palmar del pulgar, índice, medio y mitad del anular.',
  ex: 'Sensibilidad del pulpejo del índice; abducción del pulgar contra resistencia.',
  c: 'Túnel carpiano (la neuropatía por atrapamiento más frecuente): parestesias nocturnas, Tinel y Phalen positivos, atrofia tenar. Lesión proximal → «mano de bendición» al cerrar el puño. Lesión del interóseo anterior → no puede hacer el signo de «OK».',
});
I('cubital', {
  n: 'Nervio cubital', g: 'Plexo braquial · ramo terminal', syn: 'ulnar',
  or: 'Fascículo medial (C8–T1).',
  rec: 'Medial a la a. braquial; pasa detrás del epicóndilo medial (túnel cubital, «hueso de la risa»), entre las cabezas del flexor cubital del carpo, y entra en la mano por el canal de Guyon.',
  m: 'Flexor cubital del carpo, mitad medial del flexor profundo, hipotenares, interóseos, lumbricales 3–4 y aductor del pulgar: el nervio de la musculatura intrínseca de la mano.',
  s: 'Borde medial de la mano, meñique y mitad medial del anular.',
  ex: 'Separar los dedos contra resistencia; sensibilidad del pulpejo del meñique.',
  c: 'Túnel cubital (2.ª neuropatía por atrapamiento): parestesias en 4.º–5.º dedos. Mano en garra cubital; paradoja cubital (la lesión distal da más garra). Signos de Froment y Wartenberg.',
});
I('femoral_n', {
  n: 'Nervio femoral', g: 'Plexo lumbar', syn: 'crural',
  or: 'Plexo lumbar, L2–L4.',
  rec: 'Baja entre el psoas y el ilíaco y pasa bajo el ligamento inguinal LATERAL a la a. femoral (fuera de la vaina femoral).',
  m: 'Ilíaco, pectíneo, sartorio y cuádriceps.',
  s: 'Cara anterior del muslo; cara medial de la pierna y el pie (n. safeno).',
  c: 'Lesión (hematoma retroperitoneal o del ilíaco, cateterismo femoral, litotomía) → no extiende la rodilla, reflejo rotuliano abolido. Bloqueo femoral o de la fascia ilíaca en la fractura de cadera. En la ingle, de lateral a medial: Nervio, Arteria, Vena, Linfáticos (NAVeL).',
});
I('safeno', {
  n: 'Nervio safeno', g: 'Plexo lumbar · rama del femoral',
  or: 'Rama sensitiva terminal del n. femoral (L3–L4).',
  rec: 'Acompaña a la a. femoral por el conducto aductor, sale medial a la rodilla y baja junto a la v. safena mayor hasta el borde medial del pie.',
  s: 'Cara medial de la rodilla, la pierna y el pie.',
  c: 'Lesión en la cirugía de várices y de rodilla (hipoestesia medial de la pierna). Bloqueo del canal aductor para la analgesia de rodilla.',
});
I('obturador', {
  n: 'Nervio obturador', g: 'Plexo lumbar',
  or: 'Plexo lumbar, L2–L4.',
  rec: 'Baja por el borde medial del psoas, recorre la pared lateral de la pelvis y sale al muslo por el conducto obturador.',
  m: 'Aductores (largo, corto y mayor), grácil y obturador externo.',
  s: 'Cara medial del muslo.',
  c: 'Lesión en cirugía pélvica o parto → debilidad para aducir. Hernia obturatriz: dolor medial del muslo (signo de Howship-Romberg). El dolor de cadera puede referirse a la rodilla por este nervio.',
});
I('cutaneo_femoral_lateral', {
  n: 'Nervio cutáneo femoral lateral', g: 'Plexo lumbar', syn: 'femorocutaneo meralgia parestesica',
  or: 'Plexo lumbar, L2–L3.',
  rec: 'Cruza el ilíaco y sale al muslo bajo el ligamento inguinal, 1–2 cm medial a la EIAS.',
  s: 'Cara anterolateral del muslo (nervio puramente sensitivo).',
  c: 'Meralgia parestésica: ardor y parestesias en la cara lateral del muslo por compresión (obesidad, embarazo, cinturones o ropa ajustada, diabetes). Sin déficit motor ni de reflejos.',
});
I('ciatico', {
  n: 'Nervio ciático', g: 'Plexo sacro', syn: 'ciatica isquiatico',
  or: 'Plexo sacro, L4–S3. El nervio más grueso y largo del cuerpo.',
  rec: 'Sale de la pelvis por el agujero ciático mayor bajo el piriforme, baja entre el trocánter mayor y la tuberosidad isquiática y por detrás del muslo; se divide (en general en la fosa poplítea) en n. tibial y n. peroneo común.',
  m: 'Isquiotibiales y, por sus ramas, todos los músculos de la pierna y el pie.',
  s: 'Casi toda la pierna y el pie, salvo la cara medial (n. safeno).',
  c: 'Ciática (radiculopatía L5/S1 por hernia discal): dolor irradiado por debajo de la rodilla, Lasègue positivo entre 30° y 70°. Lesión por inyección glútea mal situada, luxación posterior de cadera o fractura acetabular.',
});
I('tibial_n', {
  n: 'Nervio tibial', g: 'Plexo sacro · rama del ciático',
  or: 'Rama terminal del n. ciático (L4–S3).',
  rec: 'Cruza la fosa poplítea en la línea media (el plano más superficial), baja bajo el sóleo con la a. tibial posterior y pasa detrás del maléolo medial (túnel tarsiano), donde da los nn. plantares.',
  m: 'Compartimento posterior de la pierna y músculos de la planta del pie.',
  s: 'Planta del pie y talón.',
  c: 'Lesión → no puede ponerse de puntillas ni flexionar los dedos; reflejo aquíleo abolido. Síndrome del túnel tarsiano (parestesias plantares).',
});
I('peroneo_comun', {
  n: 'Nervio peroneo común', g: 'Plexo sacro · rama del ciático', syn: 'fibular comun cpe',
  or: 'Rama terminal del n. ciático (L4–S2).',
  rec: 'Sigue al tendón del bíceps femoral, rodea el cuello del peroné (muy superficial) y se divide en peroneo superficial y profundo.',
  m: 'Por sus ramas: compartimentos anterior y lateral de la pierna y dorso del pie.',
  s: 'Cara lateral de la pierna y dorso del pie.',
  c: 'El nervio más lesionado del miembro inferior: fractura del cuello del peroné, yeso o vendaje apretado, cruzar las piernas, encamamiento → PIE CAÍDO, marcha en estepaje e hipoestesia dorsal. En la radiculopatía L5 también está débil la inversión (tibial posterior); en la lesión del peroneo no.',
});
I('peroneo_superficial', {
  n: 'Nervio peroneo superficial', g: 'Plexo sacro', syn: 'fibular superficial musculocutaneo de la pierna',
  or: 'Rama del peroneo común.',
  rec: 'Baja en el compartimento lateral y perfora la fascia en el tercio distal anterolateral de la pierna.',
  m: 'Peroneos largo y corto (eversión).',
  s: 'Tercio distal anterolateral de la pierna y casi todo el dorso del pie (salvo el 1.er espacio).',
  c: 'Lesión → pérdida de eversión e hipoestesia del dorso del pie; atrapamiento al perforar la fascia.',
});
I('peroneo_profundo', {
  n: 'Nervio peroneo profundo', g: 'Plexo sacro', syn: 'fibular profundo tibial anterior',
  or: 'Rama del peroneo común.',
  rec: 'Baja con la a. tibial anterior sobre la membrana interósea y pasa bajo el retináculo extensor al dorso del pie.',
  m: 'Tibial anterior, extensores largos de los dedos y del hallux, peroneo tercero y extensor corto de los dedos.',
  s: 'Solo el 1.er espacio interdigital dorsal.',
  c: 'Lesión → pie caído con eversión conservada e hipoestesia del 1.er espacio. En el síndrome compartimental anterior, la hipoestesia del 1.er espacio es un signo precoz.',
});
I('sural', {
  n: 'Nervio sural', g: 'Plexo sacro · cutáneo',
  or: 'Ramas cutáneas de los nn. tibial y peroneo común.',
  rec: 'Baja por la línea media de la pantorrilla con la v. safena menor y pasa detrás del maléolo lateral hasta el borde lateral del pie.',
  s: 'Cara posterolateral distal de la pierna y borde lateral del pie (puramente sensitivo).',
  c: 'Nervio de elección para biopsia (vasculitis, neuropatías) y como injerto. Afectado precozmente en la polineuropatía distal.',
});
I('pudendo', {
  n: 'Nervio pudendo', g: 'Plexo sacro',
  or: 'Plexo sacro, S2–S4.',
  rec: 'Sale por el agujero ciático mayor, rodea la espina isquiática y entra por el agujero ciático menor al canal de Alcock.',
  r: 'Rectal inferior, perineal y dorsal del pene/clítoris.',
  m: 'Esfínteres anal y uretral externos y músculos del periné.',
  s: 'Periné, genitales externos y región perianal.',
  c: 'Bloqueo pudendo en el parto (referencia: espina isquiática). Lesión obstétrica → incontinencia. Neuralgia del pudendo (ciclistas). Reflejos anal y bulbocavernoso (S2–S4).',
});
I('gluteo_superior', {
  n: 'Nervio glúteo superior', g: 'Plexo sacro',
  or: 'Plexo sacro, L4–S1.',
  rec: 'Sale de la pelvis por el agujero ciático mayor POR ENCIMA del piriforme, con los vasos glúteos superiores, entre glúteo medio y menor.',
  m: 'Glúteo medio, glúteo menor y tensor de la fascia lata.',
  c: 'Lesión (inyección IM mal situada, artroplastia de cadera) → signo de Trendelenburg: al apoyar la pierna afectada cae la pelvis del lado contrario.',
});
