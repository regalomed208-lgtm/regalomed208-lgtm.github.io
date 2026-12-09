/* ===================== FICHAS · ARTERIAS Y VENAS ===================== */
// ---------- Arterias ----------
I('aorta_ascendente', {
  n: 'Aorta ascendente', g: 'Arterias · tórax',
  or: 'Ventrículo izquierdo (válvula aórtica).',
  rec: 'Unos 5 cm hacia arriba, adelante y a la derecha, dentro del pericardio, hasta el ángulo esternal.',
  r: 'Coronarias derecha e izquierda (senos de Valsalva).',
  t: 'Corazón y toda la circulación sistémica.',
  c: 'Disección tipo A de Stanford = emergencia quirúrgica: dolor desgarrante irradiado a la espalda, asimetría de pulsos o de PA >20 mmHg entre brazos, mediastino ensanchado; riesgo de taponamiento e insuficiencia aórtica aguda. Aneurisma (Marfan, válvula bicúspide, HTA).',
});
I('arco_aortico', {
  n: 'Arco aórtico', g: 'Arterias · tórax', syn: 'cayado aortico',
  or: 'Continuación de la aorta ascendente a nivel del ángulo esternal.',
  rec: 'Se arquea hacia atrás y a la izquierda sobre el bronquio principal izquierdo y la a. pulmonar; continúa como aorta descendente a nivel de T4.',
  r: 'Tronco braquiocefálico, carótida común izquierda y subclavia izquierda.',
  t: 'Cabeza, cuello y miembros superiores.',
  c: 'El ligamento arterioso lo une a la a. pulmonar y el n. laríngeo recurrente izquierdo lo rodea. Coartación aórtica: HTA en brazos con pulsos femorales débiles y retrasados. Rotura traumática en el istmo por desaceleración.',
});
I('aorta_toracica', {
  n: 'Aorta torácica descendente', g: 'Arterias · tórax',
  or: 'Continuación del arco a nivel de T4.',
  rec: 'Baja por el mediastino posterior, a la izquierda de la columna y detrás del esófago, hasta el hiato aórtico (T12).',
  r: 'Intercostales posteriores, subcostales, bronquiales, esofágicas y frénicas superiores.',
  t: 'Pared torácica, médula espinal (a. de Adamkiewicz), bronquios y esófago.',
  c: 'Disección tipo B: manejo médico inicial (FC <60 lpm y PAS 100–120 mmHg con betabloqueante IV). Paraplejia tras la reparación de aneurismas toracoabdominales.',
});
I('aorta_abdominal', {
  n: 'Aorta abdominal', g: 'Arterias · abdomen',
  or: 'Continuación de la aorta torácica tras el hiato aórtico (T12).',
  rec: 'Baja retroperitoneal a la izquierda de la VCI sobre las vértebras lumbares y se bifurca en las ilíacas comunes en L4 (≈ ombligo).',
  r: 'Impares: tronco celíaco (T12), mesentérica superior (L1), mesentérica inferior (L3). Pares: frénicas inferiores, suprarrenales, renales (L1–L2), gonadales. Lumbares y sacra media.',
  t: 'Vísceras abdominales, pared abdominal, pelvis y miembros inferiores.',
  c: 'Aneurisma de aorta abdominal (>3 cm, casi siempre infrarrenal): cribado ecográfico en varones fumadores de 65–75 años; reparar si ≥5,5 cm o crece rápido. Rotura: dolor abdominal o lumbar + hipotensión + masa pulsátil → quirófano. Síndrome de Leriche: claudicación glútea, impotencia y ausencia de pulsos femorales.',
});
I('tronco_braquiocefalico', {
  n: 'Tronco braquiocefálico', g: 'Arterias · tórax', syn: 'arteria innominada',
  or: 'Primera rama del arco aórtico.',
  rec: 'Sube a la derecha detrás del manubrio y se divide detrás de la articulación esternoclavicular derecha.',
  r: 'Carótida común derecha y subclavia derecha.',
  t: 'Lado derecho de la cabeza y el cuello y miembro superior derecho.',
  c: 'Solo existe en el lado derecho. Fístula traqueoinnominada: hemorragia masiva tardía tras una traqueostomía (suele haber un sangrado «centinela» previo).',
});
I('carotida_comun', {
  n: 'Arteria carótida común', g: 'Arterias · cuello', syn: 'carotida primitiva pulso carotideo',
  or: 'Derecha: tronco braquiocefálico. Izquierda: arco aórtico.',
  rec: 'Sube por el cuello en la vaina carotídea (yugular interna lateral, vago posterior), medial al ECM; se bifurca a nivel del borde superior del cartílago tiroides (C3–C4).',
  r: 'Carótidas interna y externa (no da ramas en el cuello).',
  t: 'Cabeza y cuello.',
  c: 'Pulso carotídeo en el paro (entre la tráquea y el ECM; palpar un solo lado). En la bifurcación, seno carotídeo (barorreceptor: el masaje provoca bradicardia) y cuerpo carotídeo (quimiorreceptor). La aterosclerosis de la bifurcación causa ictus y AIT; soplo carotídeo.',
});
I('subclavia', {
  n: 'Arteria subclavia', g: 'Arterias · cuello / tórax',
  or: 'Derecha: tronco braquiocefálico. Izquierda: arco aórtico.',
  rec: 'Se arquea sobre la cúpula pleural, pasa entre los escalenos anterior y medio con el plexo braquial y, en el borde lateral de la 1.ª costilla, pasa a ser a. axilar.',
  r: 'Vertebral, torácica interna, tronco tirocervical, tronco costocervical y dorsal de la escápula.',
  t: 'Miembro superior, circulación cerebral posterior, pared torácica anterior y tiroides.',
  c: 'Síndrome del robo de la subclavia: estenosis proximal → flujo invertido en la vertebral al usar el brazo (vértigo, síncope) y PA asimétrica entre brazos. Desfiladero torácico. Punción arterial (no compresible) al canalizar la v. subclavia.',
});
I('carotida_interna', {
  n: 'Arteria carótida interna', g: 'Arterias · cuello / encéfalo',
  or: 'Bifurcación de la carótida común.',
  rec: 'Sube sin ramas en el cuello, entra en el cráneo por el conducto carotídeo, atraviesa el seno cavernoso (sifón) y se divide en cerebral anterior y media.',
  r: 'Oftálmica, comunicante posterior, coroidea anterior, cerebral anterior y cerebral media.',
  t: 'Dos tercios anteriores del hemisferio cerebral y ojo.',
  c: 'Estenosis sintomática ≥70% (y casos seleccionados ≥50%): endarterectomía o stent. Amaurosis fugaz (ceguera monocular transitoria «en cortina») = AIT. Disección: dolor cervical + Horner + déficit neurológico. Fístula carotidocavernosa: exoftalmos pulsátil.',
});
I('carotida_externa', {
  n: 'Arteria carótida externa', g: 'Arterias · cuello / cara',
  or: 'Bifurcación de la carótida común.',
  rec: 'Sube anteromedial a la interna, entra en la parótida y termina detrás del cuello de la mandíbula en temporal superficial y maxilar.',
  r: 'Tiroidea superior, faríngea ascendente, lingual, facial, occipital, auricular posterior, maxilar y temporal superficial.',
  t: 'Cara, cuero cabelludo, cuello, tiroides, lengua y duramadre (a. meníngea media, rama de la maxilar).',
  c: 'Se distingue de la interna porque tiene ramas en el cuello. Puede ligarse en hemorragias faciales graves (gran colateralidad). La a. meníngea media origina el hematoma epidural.',
});
I('temporal_superficial', {
  n: 'Arteria temporal superficial', g: 'Arterias · cabeza', syn: 'arteritis temporal',
  or: 'Rama terminal de la carótida externa.',
  rec: 'Sube por delante del trago sobre el arco cigomático (pulso palpable) y se divide en ramas frontal y parietal.',
  t: 'Cuero cabelludo, músculo temporal y región temporal.',
  c: 'Arteritis de células gigantes (>50 años): cefalea nueva, claudicación mandibular, arteria engrosada, dolorosa y sin pulso, VSG/PCR altas; riesgo de ceguera → corticoides inmediatos sin esperar la biopsia.',
});
I('facial_a', {
  n: 'Arteria facial', g: 'Arterias · cara',
  or: 'Carótida externa.',
  rec: 'Pasa profunda a la glándula submandibular, cruza el borde de la mandíbula delante del masetero (pulso palpable) y sube tortuosa junto a la comisura y la nariz hasta el ángulo del ojo (a. angular).',
  r: 'Palatina ascendente, amigdalina, submentoniana, labiales, nasal lateral y angular.',
  t: 'Cara, labios, nariz, amígdala y glándula submandibular.',
  c: 'Las heridas faciales sangran mucho (anastomosis entre ambos lados). Sangrado tras amigdalectomía (rama amigdalina).',
});
I('vertebral', {
  n: 'Arteria vertebral', g: 'Arterias · cuello / encéfalo',
  or: 'Primera rama de la a. subclavia.',
  rec: 'Sube por los agujeros transversos de C6 a C1, rodea el atlas, entra por el foramen magno y se une a la contralateral para formar la basilar.',
  r: 'Espinales anterior y posteriores, cerebelosa posteroinferior (PICA) y meníngeas.',
  t: 'Médula cervical, bulbo, cerebelo y, vía basilar, la circulación posterior.',
  c: 'Disección (manipulación cervical, trauma): dolor cervical u occipital + síntomas de fosa posterior (vértigo, ataxia, diplopía, Wallenberg).',
});
I('basilar', {
  n: 'Arteria basilar', g: 'Arterias · encéfalo',
  or: 'Unión de ambas vertebrales en el borde inferior de la protuberancia.',
  rec: 'Sube por la cara anterior de la protuberancia y se divide en las dos cerebrales posteriores.',
  r: 'Cerebelosa anteroinferior (AICA), pontinas, cerebelosa superior y cerebrales posteriores.',
  t: 'Protuberancia, cerebelo, oído interno, mesencéfalo, tálamo y lóbulos occipitales.',
  c: 'Trombosis basilar: coma, tetraparesia, alteración de pares craneales, pupilas puntiformes; síndrome de enclaustramiento (solo mueve los ojos verticalmente). Mortalidad muy alta sin reperfusión urgente.',
});
I('poligono_willis', {
  n: 'Polígono de Willis', g: 'Arterias · encéfalo', syn: 'circulo arterial cerebral aneurisma',
  d: 'Anillo anastomótico en la base del encéfalo alrededor del quiasma óptico: cerebrales anteriores, comunicante anterior, carótidas internas, comunicantes posteriores y cerebrales posteriores. Completo solo en ~1/3 de las personas.',
  f: 'Comunica la circulación carotídea con la vertebrobasilar y ambos hemisferios: vía colateral ante oclusiones.',
  c: 'Sede de aneurismas saculares: comunicante anterior (el más frecuente), comunicante posterior (compresión del III: ptosis + midriasis) y bifurcación de la cerebral media. Rotura → hemorragia subaracnoidea: cefalea súbita «la peor de mi vida»; TC sin contraste ± punción lumbar. Asociados a poliquistosis renal.',
});
I('cerebral_media', {
  n: 'Arteria cerebral media', g: 'Arterias · encéfalo', syn: 'acm',
  or: 'Rama terminal de la carótida interna.',
  rec: 'Recorre la cisura de Silvio dando ramas perforantes (lenticuloestriadas) y corticales para la cara lateral del hemisferio.',
  r: 'Lenticuloestriadas y ramas corticales superiores e inferiores.',
  t: 'Corteza motora y sensitiva de cara y brazo, áreas del lenguaje, radiaciones ópticas y cápsula interna.',
  c: 'El territorio más afectado en el ictus: hemiparesia e hipoestesia contralaterales de predominio faciobraquial, hemianopsia homónima, desviación de la mirada hacia la lesión, afasia (hemisferio dominante) o heminegligencia. Signo de la ACM hiperdensa en la TC. Lenticuloestriadas: infartos lacunares y hemorragia hipertensiva.',
});
I('toracica_interna', {
  n: 'Arteria torácica interna', g: 'Arterias · tórax', syn: 'mamaria interna',
  or: 'Primera porción de la a. subclavia.',
  rec: 'Baja por detrás de los cartílagos costales ~1 cm lateral al esternón y se divide en el 6.º espacio en epigástrica superior y musculofrénica.',
  r: 'Pericardiofrénica, intercostales anteriores, perforantes (mama), epigástrica superior y musculofrénica.',
  t: 'Pared torácica anterior, mama, pericardio, diafragma y pared abdominal.',
  c: 'Injerto de elección en el bypass coronario (mamaria izquierda a la descendente anterior). Riesgo de lesión en punciones paraesternales. Colateral importante en la coartación aórtica.',
});
I('axilar_a', {
  n: 'Arteria axilar', g: 'Arterias · miembro superior',
  or: 'Continuación de la subclavia en el borde lateral de la 1.ª costilla.',
  rec: 'Cruza la axila rodeada por los fascículos del plexo braquial; el pectoral menor la divide en 3 porciones; en el borde inferior del redondo mayor pasa a ser a. braquial.',
  r: '1.ª porción: torácica superior. 2.ª: toracoacromial y torácica lateral. 3.ª: subescapular y circunflejas humerales anterior y posterior.',
  t: 'Pared torácica lateral, hombro, escápula y mama lateral.',
  c: 'Puede lesionarse en la luxación anterior de hombro o la fractura del cuello humeral en ancianos. Referencia en el bloqueo axilar del plexo braquial.',
});
I('braquial_a', {
  n: 'Arteria braquial', g: 'Arterias · miembro superior', syn: 'humeral',
  or: 'Continuación de la a. axilar.',
  rec: 'Baja por la cara medial del brazo con el n. mediano; en la fosa del codo pasa bajo la aponeurosis bicipital, medial al tendón del bíceps, y se divide en radial y cubital.',
  r: 'Braquial profunda (con el n. radial), colaterales cubitales y nutricia del húmero.',
  t: 'Brazo y, por sus ramas terminales, antebrazo y mano.',
  c: 'Lugar de medida de la presión arterial. Pulso braquial en la RCP del lactante. Fractura supracondílea en niños → lesión o espasmo arterial, síndrome compartimental y contractura isquémica de Volkmann.',
});
I('radial_a', {
  n: 'Arteria radial', g: 'Arterias · miembro superior', syn: 'pulso radial gasometria',
  or: 'Rama terminal lateral de la a. braquial.',
  rec: 'Baja bajo el braquiorradial; en la muñeca es superficial, lateral al tendón del flexor radial del carpo; cruza la tabaquera anatómica y forma el arco palmar profundo.',
  r: 'Recurrente radial, palmar superficial, carpianas, principal del pulgar y arco palmar profundo.',
  t: 'Antebrazo lateral y mano.',
  c: 'Sitio del pulso, de la gasometría arterial, de la línea arterial y del cateterismo coronario. Valorar la circulación colateral cubital (test de Allen) antes de puncionar.',
});
I('cubital_a', {
  n: 'Arteria cubital', g: 'Arterias · miembro superior', syn: 'ulnar',
  or: 'Rama terminal medial (la mayor) de la a. braquial.',
  rec: 'Baja bajo el flexor cubital del carpo con el n. cubital y entra en la mano por el canal de Guyon formando el arco palmar superficial.',
  r: 'Recurrentes cubitales, interósea común (anterior y posterior), carpianas y arco palmar superficial.',
  t: 'Antebrazo medial y profundo y dedos (arco superficial).',
  c: 'Test de Allen: comprueba que la cubital puede irrigar la mano. Síndrome del martillo hipotenar (trombosis por golpes repetidos con la palma).',
});
I('coronaria_izquierda', {
  n: 'Arteria coronaria izquierda', g: 'Arterias · corazón', syn: 'tronco comun descendente anterior circunfleja da cx',
  or: 'Seno aórtico izquierdo.',
  rec: 'Tronco corto (1–2 cm) entre la a. pulmonar y la orejuela izquierda que se divide en descendente anterior y circunfleja.',
  r: 'Descendente anterior (diagonales y septales) y circunfleja (marginales obtusas).',
  t: 'DA: cara anterior del VI, 2/3 anteriores del tabique y ápex. Cx: cara lateral y posterior del VI y aurícula izquierda.',
  c: 'Oclusión de la DA → IAM anterior extenso (ST elevado en V1–V4). Circunfleja → IAM lateral (I, aVL, V5–V6) o posterior (descenso del ST en V1–V3). Lesión del tronco común: revascularización. Las coronarias se llenan en diástole.',
});
I('coronaria_derecha', {
  n: 'Arteria coronaria derecha', g: 'Arterias · corazón', syn: 'cd',
  or: 'Seno aórtico derecho.',
  rec: 'Recorre el surco auriculoventricular derecho hasta la cara posterior; en ~85% (dominancia derecha) da la descendente posterior.',
  r: 'Rama del nodo sinusal (~60%), marginal aguda, rama del nodo AV (~85%), descendente posterior y posterolaterales.',
  t: 'Aurícula y ventrículo derechos, cara inferior del VI, tercio posterior del tabique y nodos sinusal y AV.',
  c: 'IAM inferior (ST elevado en II, III, aVF), a menudo con bradicardia y bloqueo AV. Infarto de VD (V4R): hipotensión con pulmones limpios → volumen; EVITAR nitratos y diuréticos.',
});
I('tronco_pulmonar', {
  n: 'Tronco pulmonar', g: 'Arterias · circulación pulmonar', syn: 'arteria pulmonar',
  or: 'Ventrículo derecho (válvula pulmonar).',
  rec: 'Sube unos 5 cm por delante de la aorta y, bajo el arco aórtico, se divide en las aa. pulmonares derecha e izquierda.',
  r: 'Aa. pulmonares derecha e izquierda.',
  t: 'Lleva sangre DESOXIGENADA a los pulmones (circuito de baja presión, ~25/10 mmHg).',
  c: 'TEP: émbolo en silla de montar en la bifurcación → shock obstructivo; angio-TC; Wells, PERC y dímero D. Hipertensión pulmonar (PAP media >20 mmHg). Ductus arterioso persistente: soplo continuo en maquinaria.',
});
I('tronco_celiaco', {
  n: 'Tronco celíaco', g: 'Arterias · abdomen',
  or: 'Cara anterior de la aorta a nivel de T12.',
  rec: 'Tronco corto rodeado por el plexo celíaco que se trifurca.',
  r: 'Gástrica izquierda, hepática común (hepática propia, gastroduodenal, gástrica derecha) y esplénica.',
  t: 'Intestino anterior: esófago abdominal, estómago, duodeno proximal, hígado, vesícula, páncreas y bazo.',
  c: 'Úlcera duodenal posterior → hemorragia de la gastroduodenal; úlcera de curvatura menor → gástrica izquierda. Neurólisis del plexo celíaco para el dolor del cáncer de páncreas.',
});
I('mesenterica_superior', {
  n: 'Arteria mesentérica superior', g: 'Arterias · abdomen', syn: 'ams',
  or: 'Cara anterior de la aorta a nivel de L1.',
  rec: 'Baja por detrás del cuello del páncreas, por delante de la 3.ª porción del duodeno y de la v. renal izquierda, y entra en la raíz del mesenterio.',
  r: 'Pancreaticoduodenal inferior, yeyunales e ileales, ileocólica (apendicular), cólica derecha y cólica media.',
  t: 'Intestino medio: duodeno distal, yeyuno, íleon, ciego, apéndice, colon ascendente y 2/3 del transverso.',
  c: 'Isquemia mesentérica aguda (embolia en FA): dolor intenso desproporcionado a la exploración y lactato alto → angio-TC urgente. Síndrome de la AMS (pinza duodenal tras gran pérdida de peso). Angina intestinal (dolor posprandial).',
});
I('mesenterica_inferior', {
  n: 'Arteria mesentérica inferior', g: 'Arterias · abdomen', syn: 'ami',
  or: 'Cara anterior de la aorta a nivel de L3.',
  rec: 'Baja retroperitoneal hacia la izquierda y se continúa en la pelvis como rectal superior.',
  r: 'Cólica izquierda, sigmoideas y rectal superior.',
  t: 'Intestino posterior: tercio distal del transverso, colon descendente, sigma y recto superior.',
  c: 'Zonas limítrofes susceptibles a colitis isquémica: ángulo esplénico (Griffiths) y unión rectosigmoidea (Sudeck). Suele ligarse en la reparación del aneurisma aórtico.',
});
I('renal_a', {
  n: 'Arteria renal', g: 'Arterias · abdomen',
  or: 'Caras laterales de la aorta a nivel de L1–L2.',
  rec: 'La derecha, más larga, pasa POR DETRÁS de la VCI; ambas llegan al hilio por detrás de la vena renal y se dividen en ramas segmentarias terminales.',
  r: 'Suprarrenal inferior, ureteral y segmentarias.',
  t: 'Riñones (~20–25% del gasto cardíaco).',
  c: 'Estenosis de la a. renal (aterosclerosis en mayores; displasia fibromuscular en mujeres jóvenes): HTA renovascular, soplo abdominal, edema pulmonar súbito, empeoramiento renal con IECA/ARA-II. Infarto renal: dolor lumbar + LDH alta. Arterias polares accesorias frecuentes.',
});
I('iliaca_comun', {
  n: 'Arteria ilíaca común', g: 'Arterias · pelvis',
  or: 'Bifurcación aórtica en L4.',
  rec: 'Baja unos 4 cm sobre el psoas y se divide delante de la articulación sacroilíaca; el uréter la cruza en la bifurcación.',
  r: 'Ilíacas interna y externa.',
  t: 'Pelvis y miembro inferior.',
  c: 'Aneurismas ilíacos (a menudo con aneurisma aórtico). Enfermedad oclusiva aortoilíaca. La ilíaca común derecha comprime la v. ilíaca común izquierda: síndrome de May-Thurner (TVP izquierda).',
});
I('iliaca_interna', {
  n: 'Arteria ilíaca interna', g: 'Arterias · pelvis', syn: 'hipogastrica uterina',
  or: 'Bifurcación de la ilíaca común.',
  rec: 'Baja a la pelvis menor y se divide en troncos anterior y posterior.',
  r: 'Iliolumbar, sacras laterales, glúteas superior e inferior, umbilical/vesicales, obturatriz, uterina, rectal media y pudenda interna.',
  t: 'Vísceras pélvicas, periné, glúteos y genitales.',
  c: 'Embolización en la hemorragia posparto o por fractura pélvica. La a. uterina cruza POR ENCIMA del uréter («el agua pasa bajo el puente»): riesgo ureteral en la histerectomía.',
});
I('iliaca_externa', {
  n: 'Arteria ilíaca externa', g: 'Arterias · pelvis',
  or: 'Bifurcación de la ilíaca común.',
  rec: 'Sigue el borde medial del psoas y pasa bajo el ligamento inguinal para convertirse en a. femoral.',
  r: 'Epigástrica inferior y circunfleja ilíaca profunda.',
  t: 'Miembro inferior y pared abdominal inferior.',
  c: 'La epigástrica inferior separa las hernias indirectas (laterales a ella) de las directas (mediales, triángulo de Hesselbach). Vasos receptores del trasplante renal.',
});
I('femoral_a', {
  n: 'Arteria femoral', g: 'Arterias · miembro inferior', syn: 'pulso femoral',
  or: 'Continuación de la ilíaca externa bajo el ligamento inguinal.',
  rec: 'Cruza el triángulo femoral entre el nervio (lateral) y la vena (medial); da la femoral profunda; la femoral superficial baja por el conducto aductor y atraviesa el hiato aductor como a. poplítea.',
  r: 'Epigástrica superficial, circunfleja ilíaca superficial, pudendas externas, femoral profunda y descendente de la rodilla.',
  t: 'Miembro inferior.',
  c: 'Pulso femoral en el punto medio inguinal (entre la EIAS y la sínfisis); acceso para cateterismo y gasometría. Pseudoaneurisma tras cateterismo (masa pulsátil con soplo). La femoral superficial es la arteria más afectada en la enfermedad arterial periférica (claudicación de pantorrilla; ITB <0,9).',
});
I('femoral_profunda', {
  n: 'Arteria femoral profunda', g: 'Arterias · miembro inferior', syn: 'profunda del muslo',
  or: 'Cara posterolateral de la femoral, ~4 cm bajo el ligamento inguinal.',
  rec: 'Baja por detrás de los vasos femorales, entre los aductores y cerca del fémur.',
  r: 'Circunflejas femorales medial y lateral y 3–4 perforantes.',
  t: 'Músculos del muslo y cabeza femoral (circunfleja medial).',
  c: 'Fractura desplazada del cuello femoral → lesión de la circunfleja medial → necrosis avascular de la cabeza. Colateral principal cuando se ocluye la femoral superficial.',
});
I('poplitea', {
  n: 'Arteria poplítea', g: 'Arterias · miembro inferior',
  or: 'Continuación de la femoral tras el hiato aductor.',
  rec: 'Cruza la fosa poplítea en su plano más profundo, pegada a la cápsula de la rodilla, y se divide en tibial anterior y tronco tibioperoneo.',
  r: 'Geniculares (anastomosis de la rodilla), surales, tibial anterior y tronco tibioperoneo.',
  t: 'Rodilla, pierna y pie.',
  c: 'Luxación de rodilla → alto riesgo de lesión poplítea: pulsos e ITB; si <0,9 → angio-TC. Aneurisma poplíteo (el periférico más frecuente, bilateral en ~50%). Pulso poplíteo: rodilla algo flexionada, palpar con ambas manos.',
});
I('tibial_anterior_a', {
  n: 'Arteria tibial anterior', g: 'Arterias · miembro inferior',
  or: 'Rama terminal de la a. poplítea.',
  rec: 'Pasa al compartimento anterior y baja sobre la membrana interósea con el n. peroneo profundo; delante del tobillo se convierte en a. pedia.',
  r: 'Recurrentes tibiales, musculares y maleolares anteriores.',
  t: 'Compartimento anterior de la pierna, tobillo y dorso del pie.',
  c: 'Síndrome compartimental anterior (fractura de tibia, reperfusión): dolor desproporcionado y con el estiramiento pasivo; los pulsos pueden estar conservados. Fasciotomía.',
});
I('pedia', {
  n: 'Arteria pedia', g: 'Arterias · pie', syn: 'dorsal del pie pulso pedio',
  or: 'Continuación de la tibial anterior por delante del tobillo.',
  rec: 'Recorre el dorso del pie hasta el 1.er espacio intermetatarsiano, lateral al tendón del extensor largo del hallux.',
  r: 'Tarsianas, arcuata, 1.ª metatarsiana dorsal y plantar profunda.',
  t: 'Dorso del pie y dedos.',
  c: 'Pulso pedio lateral al tendón del extensor del hallux; ausente de forma congénita en una pequeña proporción de personas sanas. Exploración del pie diabético y de la enfermedad arterial periférica junto al tibial posterior.',
});
I('tibial_posterior_a', {
  n: 'Arteria tibial posterior', g: 'Arterias · miembro inferior', syn: 'pulso tibial posterior',
  or: 'Tronco tibioperoneo (de la poplítea).',
  rec: 'Baja en el compartimento posterior con el n. tibial y pasa detrás del maléolo medial, donde da las plantares medial y lateral.',
  r: 'Peronea (a menudo), nutricia de la tibia, maleolares, calcáneas y plantares.',
  t: 'Compartimento posterior de la pierna y planta del pie.',
  c: 'Pulso detrás y debajo del maléolo medial: el más fiable del pie para valorar la enfermedad arterial periférica.',
});
I('peronea_a', {
  n: 'Arteria peronea', g: 'Arterias · miembro inferior', syn: 'fibular',
  or: 'Tronco tibioperoneo.',
  rec: 'Baja pegada al peroné en el compartimento posterior profundo y termina en ramas calcáneas detrás del maléolo lateral.',
  r: 'Nutricia del peroné, musculares, perforante y calcáneas laterales.',
  t: 'Peroné, compartimentos lateral y posterior profundo y tobillo lateral.',
  c: 'Base del colgajo libre de peroné (reconstrucción mandibular). Suele ser la última arteria permeable de la pierna en el diabético.',
});
// ---------- Venas ----------
I('cava_superior', {
  n: 'Vena cava superior', g: 'Venas · tórax', syn: 'vcs',
  or: 'Unión de las venas braquiocefálicas detrás del 1.er cartílago costal derecho.',
  rec: 'Baja a la derecha de la aorta ascendente; recibe la ácigos antes de entrar en el pericardio.',
  dr: 'Cabeza, cuello, miembros superiores y pared torácica (vía ácigos).',
  des: 'Aurícula derecha.',
  c: 'Síndrome de vena cava superior (cáncer de pulmón, linfoma, trombosis por catéter): edema en esclavina de cara, cuello y brazos con circulación colateral torácica. La punta del catéter central debe quedar en la unión cavoatrial (≈ altura de la carina en la Rx).',
});
I('cava_inferior', {
  n: 'Vena cava inferior', g: 'Venas · abdomen', syn: 'vci',
  or: 'Unión de las venas ilíacas comunes en L5.',
  rec: 'Sube retroperitoneal a la derecha de la aorta, pasa por detrás del hígado (recibe las venas hepáticas) y cruza el diafragma en T8.',
  dr: 'Miembros inferiores, pelvis, riñones, hígado y pared abdominal posterior.',
  des: 'Aurícula derecha.',
  c: 'Compresión aortocava por el útero grávido en decúbito supino: decúbito lateral izquierdo y desplazar el útero en la RCP. Ecografía de la VCI (diámetro y colapso) para estimar la volemia. Filtro de VCI si la anticoagulación está contraindicada. Budd-Chiari.',
});
I('braquiocefalica_v', {
  n: 'Venas braquiocefálicas', g: 'Venas · tórax', syn: 'innominadas tronco venoso braquiocefalico',
  or: 'Unión de la yugular interna y la subclavia detrás de la articulación esternoclavicular.',
  rec: 'La derecha es corta y vertical; la izquierda, más larga, cruza delante del arco aórtico. Se unen formando la VCS.',
  dr: 'Cabeza, cuello y miembros superiores; vertebrales, torácicas internas y tiroideas inferiores. El conducto torácico desemboca en el ángulo venoso izquierdo.',
  des: 'Vena cava superior.',
  c: 'Trayecto de los catéteres centrales (el izquierdo es más tortuoso: más malposición y perforación).',
});
I('yugular_interna', {
  n: 'Vena yugular interna', g: 'Venas · cuello', syn: 'vyi cvc cateter central pvy',
  or: 'Continuación del seno sigmoideo en el agujero yugular.',
  rec: 'Baja en la vaina carotídea, lateral a la carótida y bajo el ECM, y se une a la subclavia.',
  dr: 'Encéfalo (senos durales), cara, cuello, tiroides, lengua y faringe.',
  des: 'Vena braquiocefálica.',
  c: 'Acceso venoso central de elección (derecha, ecoguiado), lateral a la carótida. Presión venosa yugular con la cabecera a 45°: >3 cm sobre el ángulo esternal = sobrecarga (insuficiencia cardíaca); reflujo hepatoyugular; signo de Kussmaul. Síndrome de Lemierre (tromboflebitis séptica tras faringitis).',
});
I('yugular_externa', {
  n: 'Vena yugular externa', g: 'Venas · cuello', syn: 'ingurgitacion yugular',
  or: 'Unión de la retromandibular y la auricular posterior detrás del ángulo mandibular.',
  rec: 'Cruza superficialmente el ECM bajo el platisma y perfora la fascia sobre la clavícula.',
  dr: 'Cuero cabelludo, cara lateral y cuello superficial.',
  des: 'Vena subclavia.',
  c: 'Ingurgitación yugular: insuficiencia cardíaca, neumotórax a tensión, taponamiento, TEP masivo. Vía periférica de urgencia (Trendelenburg, cabeza girada).',
});
I('subclavia_v', {
  n: 'Vena subclavia', g: 'Venas · cuello / tórax',
  or: 'Continuación de la v. axilar en el borde lateral de la 1.ª costilla.',
  rec: 'Pasa sobre la 1.ª costilla POR DELANTE del escaleno anterior (la arteria va por detrás), bajo la clavícula.',
  dr: 'Miembro superior y yugular externa.',
  des: 'Vena braquiocefálica.',
  c: 'Acceso central subclavio: menos infecciones, pero riesgo de neumotórax y de punción arterial no compresible (evitar en coagulopatía). Síndrome de Paget-Schroetter (trombosis de esfuerzo en deportistas jóvenes).',
});
I('axilar_v', {
  n: 'Vena axilar', g: 'Venas · miembro superior',
  or: 'Unión de las vv. braquiales con la basílica en el borde inferior del redondo mayor.',
  rec: 'Sube por la axila medial a la arteria; recibe la cefálica bajo la clavícula.',
  dr: 'Miembro superior, pared torácica lateral y mama.',
  des: 'Vena subclavia.',
  c: 'Acceso venoso central ecoguiado alternativo. Trombosis asociada a PICC y marcapasos. Linfedema del brazo tras el vaciamiento axilar.',
});
I('cefalica', {
  n: 'Vena cefálica', g: 'Venas superficiales · miembro superior',
  or: 'Lado radial de la red venosa dorsal de la mano.',
  rec: 'Sube por la cara lateral del antebrazo y del brazo hasta el surco deltopectoral y perfora la fascia clavipectoral.',
  dr: 'Mano, antebrazo y brazo laterales.',
  des: 'Vena axilar.',
  c: 'Vía periférica frecuente. Fístula radiocefálica para hemodiálisis: en pacientes renales preservar las venas del brazo no dominante (no puncionar). Acceso para electrodos de marcapasos.',
});
I('basilica', {
  n: 'Vena basílica', g: 'Venas superficiales · miembro superior',
  or: 'Lado cubital de la red venosa dorsal de la mano.',
  rec: 'Sube por la cara medial del antebrazo; en la mitad del brazo perfora la fascia y se une a las vv. braquiales.',
  dr: 'Mano, antebrazo y brazo mediales.',
  des: 'Vena axilar.',
  c: 'Vena de elección para los PICC (recta y de buen calibre). Fístula braquiobasílica para hemodiálisis.',
});
I('mediana_cubital', {
  n: 'Vena mediana cubital', g: 'Venas superficiales · codo', syn: 'mediana basilica venopuncion extraccion',
  or: 'Vena cefálica a la altura del codo.',
  rec: 'Cruza oblicuamente la fosa del codo, superficial a la aponeurosis bicipital, que la separa de la a. braquial y del n. mediano.',
  dr: 'Comunica la cefálica con la basílica y recibe perforantes profundas.',
  des: 'Vena basílica.',
  c: 'Vena de elección para extracciones y vías de gran calibre (contraste, RCP). Debajo están la a. braquial y el n. mediano: sangre roja pulsátil = punción arterial.',
});
I('iliaca_comun_v', {
  n: 'Vena ilíaca común', g: 'Venas · pelvis',
  or: 'Unión de las ilíacas interna y externa delante de la sacroilíaca.',
  rec: 'Sube y se une a la contralateral en L5 para formar la VCI; la izquierda, más larga, pasa detrás de la a. ilíaca común derecha.',
  dr: 'Miembro inferior y pelvis.',
  des: 'Vena cava inferior.',
  c: 'Síndrome de May-Thurner: compresión de la ilíaca común izquierda → TVP iliofemoral izquierda en mujeres jóvenes. Las TVP proximales tienen más riesgo de TEP.',
});
I('iliaca_externa_v', {
  n: 'Vena ilíaca externa', g: 'Venas · pelvis',
  or: 'Continuación de la v. femoral bajo el ligamento inguinal.',
  rec: 'Sube por la pelvis mayor, medial y luego posterior a la arteria.',
  dr: 'Miembro inferior; epigástrica inferior y circunfleja ilíaca profunda.',
  des: 'Vena ilíaca común.',
  c: 'Anastomosis venosa del trasplante renal. Trombosis ilíaca: edema de todo el miembro; flegmasía cerúlea dolens (urgencia).',
});
I('femoral_v', {
  n: 'Vena femoral', g: 'Venas · miembro inferior', syn: 'tvp',
  or: 'Continuación de la v. poplítea tras el hiato aductor.',
  rec: 'Sube por el conducto aductor y el triángulo femoral; en la ingle queda MEDIAL a la a. femoral; recibe la femoral profunda y la safena mayor.',
  dr: 'Miembro inferior (profundo y, vía safena mayor, superficial).',
  des: 'Vena ilíaca externa.',
  c: 'Acceso central femoral (medial al pulso): rápido en emergencias y en la RCP, pero con más infección y trombosis. TVP proximal: ecografía de compresión en 2 puntos (femoral común y poplítea). La «femoral superficial» es una vena PROFUNDA: su trombosis se anticoagula.',
});
I('poplitea_v', {
  n: 'Vena poplítea', g: 'Venas · miembro inferior',
  or: 'Unión de las venas tibiales anteriores y posteriores.',
  rec: 'Sube por la fosa poplítea entre la arteria (profunda) y el n. tibial (superficial); recibe la safena menor y continúa como femoral.',
  dr: 'Pierna, pie y rodilla.',
  des: 'Vena femoral.',
  c: 'La TVP poplítea es proximal: se anticoagula. Segundo punto de la ecografía de compresión. Un quiste de Baker puede simularla o causarla.',
});
I('safena_mayor', {
  n: 'Vena safena mayor', g: 'Venas superficiales · miembro inferior', syn: 'safena interna varices',
  or: 'Extremo medial del arco venoso dorsal del pie.',
  rec: 'Pasa POR DELANTE del maléolo medial, sube por la cara medial de la pierna y del muslo con el n. safeno y atraviesa el hiato safeno.',
  dr: 'Pie, pierna y muslo mediales y anteriores; pared abdominal inferior.',
  des: 'Vena femoral (unión safenofemoral, 3–4 cm inferolateral al tubérculo púbico).',
  c: 'La vena más larga del cuerpo. Injerto en bypass coronario y periférico. Venodisección de urgencia delante del maléolo medial. Insuficiencia valvular → várices. Tromboflebitis superficial a <3 cm del cayado: anticoagular.',
});
I('safena_menor', {
  n: 'Vena safena menor', g: 'Venas superficiales · miembro inferior', syn: 'safena externa',
  or: 'Extremo lateral del arco venoso dorsal del pie.',
  rec: 'Pasa POR DETRÁS del maléolo lateral con el n. sural y sube por la línea media de la pantorrilla.',
  dr: 'Pie lateral y cara posterior de la pierna.',
  des: 'Vena poplítea (unión safenopoplítea, variable).',
  c: 'Várices posteriores de la pantorrilla. Riesgo de lesión del n. sural en su cirugía.',
});
I('acigos', {
  n: 'Vena ácigos', g: 'Venas · tórax', syn: 'azigos hemiacigos',
  or: 'Lumbar ascendente y subcostal derechas.',
  rec: 'Cruza el diafragma, sube por el mediastino posterior a la derecha de los cuerpos vertebrales y en T4 forma un arco sobre el hilio del pulmón derecho.',
  dr: 'Pared torácica posterior (intercostales), esófago, bronquios y, vía hemiácigos, el lado izquierdo.',
  des: 'Vena cava superior.',
  c: 'Colateral entre VCI y VCS. Se comunica con las venas esofágicas: várices esofágicas en la hipertensión portal. Lóbulo ácigos (variante radiológica).',
});
I('porta', {
  n: 'Vena porta', g: 'Venas · sistema porta', syn: 'hipertension portal',
  or: 'Unión de la mesentérica superior y la esplénica detrás del cuello del páncreas.',
  rec: 'Sube por detrás del duodeno y por el ligamento hepatoduodenal, posterior al colédoco y a la a. hepática, hasta el hilio hepático.',
  dr: 'Tubo digestivo abdominal, bazo, páncreas y vesícula: ~75% del flujo hepático.',
  des: 'Hígado (sinusoides) → venas hepáticas → VCI.',
  c: 'Hipertensión portal (cirrosis): várices esofágicas, cabeza de medusa, hemorroides, esplenomegalia y ascitis. Trombosis portal. Maniobra de Pringle en la hemorragia hepática. TIPS.',
});
I('renal_v', {
  n: 'Vena renal', g: 'Venas · abdomen',
  or: 'Venas segmentarias del hilio renal.',
  rec: 'Discurre POR DELANTE de la a. renal; la izquierda es más larga y cruza delante de la aorta, justo bajo la AMS.',
  dr: 'Riñones; la izquierda recibe además la gonadal, la suprarrenal y la frénica inferior izquierdas.',
  des: 'Vena cava inferior.',
  c: 'Varicocele izquierdo (la v. espermática izquierda drena en ángulo recto); un varicocele derecho súbito o que no se reduce al acostarse obliga a descartar masa retroperitoneal. Trombo tumoral del carcinoma renal. Trombosis en el síndrome nefrótico. Síndrome del cascanueces.',
});
I('venas_pulmonares', {
  n: 'Venas pulmonares', g: 'Venas · circulación pulmonar',
  or: 'Capilares alveolares.',
  rec: 'Habitualmente 4 (superior e inferior de cada lado), salen por el hilio pulmonar y entran en la aurícula izquierda.',
  dr: 'Sangre OXIGENADA de los pulmones: las únicas venas posnatales con sangre oxigenada.',
  des: 'Aurícula izquierda.',
  c: 'Origen de la mayoría de los focos de la fibrilación auricular → ablación con aislamiento de venas pulmonares. Drenaje venoso pulmonar anómalo. Hipertensión venocapilar → edema pulmonar cardiogénico.',
});
