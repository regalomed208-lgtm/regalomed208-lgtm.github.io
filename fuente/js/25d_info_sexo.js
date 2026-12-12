/* =====================================================================
   FICHAS DEL MODO FEMENINO
   Vagina, uretra femenina, vulva, periné y músculos superficiales del periné son
   un esquema modelado a mano; la mama, el útero, los anexos y la pelvis vienen del HRA.
   ===================================================================== */
I('vagina', {
  n: 'Vagina', g: 'Aparato genital femenino', syn: 'canal vaginal fornix fondo de saco especulo',
  d: 'Conducto fibromuscular de 7–9 cm que sube hacia atrás desde el vestíbulo vulvar hasta el cuello uterino y forma a su alrededor los fondos de saco (fórnix) anterior, posterior y laterales. Sus paredes anterior y posterior están normalmente en contacto. En este atlas es un esquema modelado a mano.',
  f: 'Canal del parto, salida del flujo menstrual y órgano de la cópula. Su epitelio plano estratificado, rico en glucógeno, mantiene un pH ácido (3,8–4,5) gracias a los lactobacilos.',
  irr: 'Arteria vaginal y ramas de las arterias uterina, rectal media y pudenda interna.',
  rel: 'Delante: vejiga y uretra. Detrás: fondo de saco de Douglas (arriba), recto y cuerpo perineal (abajo). Junto al fórnix lateral pasan el uréter y la arteria uterina.',
  c: 'Vaginosis bacteriana, candidiasis y tricomoniasis. Prolapsos (cistocele, rectocele). Fístulas vesicovaginales o rectovaginales tras un parto obstruido o una cirugía. El espéculo se introduce siguiendo su eje, hacia atrás y arriba.',
});
I('uretra_femenina', {
  n: 'Uretra femenina', g: 'Vía urinaria · mujer', syn: 'uretra meato sonda vesical cateterismo foley',
  d: 'Conducto de unos 4 cm que baja desde el cuello vesical, por detrás de la sínfisis del pubis y adherido a la pared anterior de la vagina, hasta el meato externo en el vestíbulo, entre el clítoris y el introito. En este atlas es un esquema modelado a mano.',
  f: 'Conduce la orina. La continencia depende del esfínter uretral externo y del soporte que dan la pared vaginal anterior y el piso pélvico.',
  inv: 'N. pudendo (esfínter externo y sensibilidad).',
  c: 'Al ser corta, las infecciones urinarias son mucho más frecuentes que en el hombre. Incontinencia de esfuerzo por pérdida del soporte uretral (cintas suburetrales). Sondaje: avanzar hasta que salga orina y luego 2–3 cm más antes de inflar el balón.',
});
I('vulva', {
  n: 'Vulva (genitales externos femeninos)', g: 'Aparato genital femenino', syn: 'labios mayores menores clitoris vestibulo himen bartholin meato introito monte de venus pubis',
  d: 'Monte del pubis, labios mayores y menores, clítoris (glande, cuerpo y pilares), bulbos del vestíbulo y vestíbulo, donde se abren el meato uretral, el introito vaginal y las glándulas vestibulares mayores (Bartholin) y menores. En este atlas es un esquema modelado a mano.',
  f: 'Protege el vestíbulo. El clítoris y los bulbos son tejido eréctil muy inervado; las glándulas de Bartholin lubrican el introito.',
  irr: 'Arterias pudendas externas (de la femoral) e interna. La linfa drena a los ganglios inguinales superficiales.',
  inv: 'N. pudendo (labiales posteriores y dorsal del clítoris); ilioinguinal y genitofemoral en la parte anterior.',
  c: 'Quiste y absceso de Bartholin (a las 4 o a las 8 del reloj). Liquen escleroso, condilomas por VPH, herpes genital. El cáncer de vulva da metástasis a los ganglios inguinales.',
});
I('mama', {
  n: 'Mama', g: 'Glándula mamaria · tórax', syn: 'mamas seno pecho glandula mamaria pezon areola lactancia cooper galactoforo montgomery',
  d: 'Glándula sudorípara modificada sobre la fascia del pectoral mayor, entre la 2.ª y la 6.ª costilla y del borde esternal a la línea axilar media, con una prolongación hacia la axila (cola de Spence). Tiene 15–20 lóbulos con conductos galactóforos que se dilatan en senos bajo la areola, envueltos en grasa y sostenidos por los ligamentos suspensorios de Cooper.',
  f: 'Produce leche (prolactina) y la eyecta por el reflejo de la oxitocina durante la lactancia. Los tubérculos de Montgomery de la areola lubrican el pezón.',
  irr: 'Arterias torácica interna, torácica lateral e intercostales. La linfa drena sobre todo a los ganglios axilares (de ahí el ganglio centinela) y el resto a los paraesternales.',
  c: 'Cáncer de mama: más frecuente en el cuadrante superoexterno; retracción de la piel o del pezón (ligamentos de Cooper) y piel de naranja (bloqueo linfático). Fibroadenoma (nódulo móvil en mujeres jóvenes); mastitis y absceso en la lactancia. Tamizaje con mamografía según la normativa MINSAL.',
});
I('perine', {
  n: 'Periné', g: 'Pelvis · piso pélvico', syn: 'perineo cuerpo perineal centro tendinoso episiotomia desgarro',
  d: 'Región romboidal bajo el diafragma pélvico, entre la sínfisis, las tuberosidades isquiáticas y el cóccix: triángulo urogenital adelante y anal atrás. El cuerpo perineal (núcleo fibroso central) está entre el introito vaginal y el ano. En este atlas es un esquema modelado a mano.',
  f: 'En el cuerpo perineal se insertan el bulboesponjoso, los transversos del periné, el esfínter anal externo y fibras del elevador del ano: sostiene el piso pélvico y ayuda a la continencia.',
  inv: 'N. pudendo (S2–S4).',
  c: 'Desgarros del parto (grados 1 a 4) y episiotomía. Su debilidad favorece prolapsos e incontinencia. El bloqueo del nervio pudendo sirve para el parto instrumental y la reparación.',
});
I('musc_perine', {
  n: 'Músculos superficiales del periné', g: 'Músculos · triángulo urogenital', syn: 'bulboesponjoso bulbocavernoso isquiocavernoso transverso superficial perineo',
  d: 'Bulboesponjoso: desde el cuerpo perineal rodea el vestíbulo sobre los bulbos hasta el clítoris. Isquiocavernoso: cubre los pilares del clítoris sobre las ramas isquiopubianas. Transverso superficial: de la tuberosidad isquiática al cuerpo perineal. En este atlas solo aparecen en el modelo femenino, como esquema.',
  f: 'Estrechan el introito, mantienen la erección del clítoris y fijan el cuerpo perineal. En el hombre el bulboesponjoso vacía la uretra y participa en la eyaculación.',
  inv: 'Ramo perineal del n. pudendo.',
  c: 'La episiotomía mediolateral corta el bulboesponjoso y el transverso superficial; los desgarros de grado 2 o mayor también los lesionan.',
});
