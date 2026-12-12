/* =====================================================================
   FICHAS de las estructuras añadidas para los módulos por carrera
   (ojo detallado, oído medio, laringe, intestino delgado, pelvis femenina)
   ===================================================================== */
// ---------------- ojo ----------------
I('esclera', {
  n: 'Esclera', g: 'Ojo · túnica fibrosa', syn: 'esclerotica blanco del ojo limbo esclerocorneal globo ocular',
  d: 'Capa externa, blanca y resistente, que ocupa los 5/6 posteriores del globo ocular. Se continúa con la córnea en el limbo esclerocorneal y, por detrás, con la vaina dural del nervio óptico (lámina cribosa).',
  f: 'Mantiene la forma del ojo frente a la presión intraocular y da inserción a los músculos extraoculares.',
  irr: 'Vasos epiesclerales (arterias ciliares anteriores y posteriores).',
  c: 'Escleritis (dolorosa, asociada a artritis reumatoide y vasculitis). Escleras azules en osteogénesis imperfecta. Las heridas penetrantes esclerales exigen cierre quirúrgico urgente.',
});
I('cornea', {
  n: 'Córnea', g: 'Ojo · túnica fibrosa anterior', syn: 'cornea transparente queratitis',
  d: 'Ventana transparente y avascular de ~0,5 mm de grosor central. Cinco capas: epitelio, membrana de Bowman, estroma, membrana de Descemet y endotelio.',
  f: 'Aporta unos 2/3 del poder refractivo del ojo (≈43 dioptrías). Se nutre del humor acuoso y de la película lagrimal.',
  inv: 'Nervios ciliares largos (V1): es uno de los tejidos más sensibles del cuerpo.',
  c: 'Reflejo corneal (aferencia V1, eferencia VII). Úlcera corneal por lente de contacto (Pseudomonas). Queratocono. La cirugía refractiva (LASIK, PRK) remodela el estroma; el trasplante (queratoplastia) es el más frecuente del mundo.',
});
I('conjuntiva', {
  n: 'Conjuntiva bulbar', g: 'Ojo · mucosa', syn: 'conjuntivitis pterigion ojo rojo',
  d: 'Mucosa fina y transparente que cubre la esclera anterior (bulbar) y la cara posterior de los párpados (tarsal), unidas en los fondos de saco.',
  f: 'Protege el ojo y produce mucina (células caliciformes) para la película lagrimal.',
  c: 'Conjuntivitis (viral, bacteriana, alérgica): ojo rojo sin dolor intenso ni baja visual. Hemorragia subconjuntival: benigna. Pterigión. Ojo rojo con dolor, fotofobia o baja visual → descartar queratitis, uveítis o glaucoma agudo.',
});
I('coroides', {
  n: 'Coroides', g: 'Ojo · úvea posterior', syn: 'uvea vascular pigmentada coriocapilar',
  d: 'Capa vascular y pigmentada entre la esclera y la retina. Junto al cuerpo ciliar y el iris forma la úvea.',
  f: 'Su coriocapilar nutre las capas externas de la retina (fotorreceptores) y su pigmento absorbe la luz dispersa.',
  irr: 'Arterias ciliares posteriores cortas (de la oftálmica).',
  c: 'Uveítis posterior (toxoplasmosis, sarcoidosis). Melanoma coroideo: tumor intraocular primario más frecuente del adulto. Neovascularización coroidea en la DMAE húmeda (tratada con anti-VEGF intravítreo).',
});
I('retina', {
  n: 'Retina', g: 'Ojo · túnica nerviosa', syn: 'macula fovea papila disco optico fondo de ojo desprendimiento',
  d: 'Capa neurosensorial interna con conos y bastones, células bipolares y ganglionares. La mácula (con la fóvea, solo conos) da la visión fina; la papila o disco óptico es la salida del nervio óptico (punto ciego).',
  f: 'Convierte la luz en impulsos nerviosos (fototransducción) y los preprocesa antes de enviarlos por el nervio óptico.',
  irr: 'Capas internas: arteria central de la retina; capas externas: coriocapilar.',
  ex: 'Fondo de ojo (oftalmoscopía): papila, relación arteria/vena, mácula.',
  c: 'Desprendimiento de retina: miodesopsias, fotopsias y «cortina» → urgencia. Retinopatía diabética e hipertensiva. Oclusión de la arteria central: pérdida visual súbita indolora con mancha rojo cereza. Papiledema en la hipertensión intracraneal.',
});
I('vitreo', {
  n: 'Humor vítreo', g: 'Ojo · cámara vítrea', syn: 'vitreo gel miodesopsias moscas volantes vitrectomia',
  d: 'Gel transparente (99 % agua, colágeno y ácido hialurónico) que llena los 4/5 posteriores del globo, entre el cristalino y la retina.',
  f: 'Mantiene la forma del ojo, sostiene la retina y deja pasar la luz.',
  c: 'Desprendimiento vítreo posterior (moscas volantes, frecuente con la edad). Hemorragia vítrea (diabetes). Vitrectomía: se retira el vítreo para reparar la retina; se puede reemplazar por gas o aceite de silicona.',
});
I('cristalino', {
  n: 'Cristalino', g: 'Ojo · segmento anterior', syn: 'lente catarata acomodacion presbicia faco',
  d: 'Lente biconvexa, transparente y avascular, suspendida por la zónula detrás del iris. Tiene cápsula, corteza y núcleo; crece toda la vida.',
  f: 'Enfoca: aporta ~1/3 de la refracción y cambia de curvatura para la visión cercana (acomodación).',
  c: 'Catarata: opacidad progresiva (edad, corticoides, diabetes) → facoemulsificación con lente intraocular. Presbicia: pérdida de acomodación desde los ~40 años. Luxación del cristalino en Marfan (superotemporal) y homocistinuria.',
});
I('zonula', {
  n: 'Zónula de Zinn', g: 'Ojo · ligamento suspensorio del cristalino', syn: 'ligamento suspensorio fibras zonulares',
  d: 'Fibras finas que van de los procesos ciliares al ecuador del cristalino.',
  f: 'Al relajarse el músculo ciliar la zónula se tensa y aplana el cristalino (visión lejana); al contraerse se relaja y el cristalino se abomba (visión cercana).',
  c: 'Su debilidad (pseudoexfoliación, Marfan, traumatismo) complica la cirugía de catarata y puede luxar el cristalino.',
});
I('cuerpo_ciliar', {
  n: 'Cuerpo ciliar', g: 'Ojo · úvea anterior', syn: 'musculo ciliar procesos ciliares acomodacion humor acuoso',
  d: 'Anillo entre el iris y la coroides. Contiene el músculo ciliar (liso) y unos 70 procesos ciliares de epitelio secretor.',
  f: 'Los procesos producen el humor acuoso; el músculo ciliar controla la acomodación.',
  inv: 'Músculo ciliar: parasimpático (III par → ganglio ciliar → nervios ciliares cortos).',
  c: 'Los betabloqueantes (timolol) y los inhibidores de la anhidrasa carbónica bajan la presión intraocular reduciendo la producción de acuoso. Los ciclopléjicos (atropina, ciclopentolato) lo paralizan para medir la refracción.',
});
I('iris', {
  n: 'Iris', g: 'Ojo · úvea anterior', syn: 'pupila midriasis miosis esfinter dilatador',
  d: 'Diafragma pigmentado con un orificio central, la pupila. Separa la cámara anterior de la posterior.',
  f: 'Regula la entrada de luz: esfínter de la pupila (parasimpático, miosis) y dilatador (simpático, midriasis).',
  inv: 'Esfínter: III par vía ganglio ciliar. Dilatador: simpático cervical (ganglio cervical superior).',
  c: 'Anisocoria: midriasis arreactiva por compresión del III par (aneurisma de la comunicante posterior, herniación uncal); miosis + ptosis en el síndrome de Horner. Midriáticos en un ángulo estrecho pueden desencadenar glaucoma agudo.',
});
I('humor_acuoso', {
  n: 'Humor acuoso', g: 'Ojo · cámaras anterior y posterior', syn: 'camara anterior presion intraocular hipema',
  d: 'Líquido claro que llena las cámaras anterior y posterior. Se renueva cada ~100 minutos.',
  f: 'Nutre la córnea y el cristalino y mantiene la presión intraocular (normal ≈10–21 mmHg).',
  rec: 'Procesos ciliares → cámara posterior → pupila → cámara anterior → ángulo iridocorneal → malla trabecular → canal de Schlemm → venas epiesclerales (vía uveoescleral menor).',
  c: 'Si su salida se obstruye sube la presión → glaucoma. Hipema: sangre en la cámara anterior tras un traumatismo. Las prostaglandinas (latanoprost) aumentan la salida uveoescleral.',
});
I('malla_trabecular', {
  n: 'Malla trabecular', g: 'Ojo · ángulo iridocorneal', syn: 'trabeculo angulo camerular gonioscopia trabeculoplastia',
  d: 'Tejido esponjoso en el ángulo entre la córnea y el iris, por delante del canal de Schlemm.',
  f: 'Filtra y drena la mayor parte (~80–90 %) del humor acuoso.',
  ex: 'Gonioscopía: visualiza el ángulo (abierto o cerrado).',
  c: 'Glaucoma de ángulo abierto: aumento crónico de resistencia en la malla (asintomático hasta fases avanzadas). Tratamientos: colirios, trabeculoplastia láser y trabeculectomía, que crea una vía de drenaje nueva.',
});
I('canal_schlemm', {
  n: 'Canal de Schlemm', g: 'Ojo · seno venoso de la esclera', syn: 'seno venoso escleral drenaje humor acuoso',
  d: 'Conducto circular en el limbo, por fuera de la malla trabecular.',
  f: 'Recoge el humor acuoso filtrado y lo envía a las venas epiesclerales por los canales colectores.',
  c: 'Diana de las cirugías mínimamente invasivas de glaucoma (MIGS, p. ej. stents trabeculares). Glaucoma congénito por desarrollo anómalo del ángulo.',
});
// ---------------- oído, nariz ----------------
I('membrana_timpanica', {
  n: 'Membrana timpánica', g: 'Oído · límite externo/medio', syn: 'timpano otoscopia miringotomia perforacion triangulo luminoso',
  d: 'Membrana ovalada y nacarada de ~9 mm, inclinada, entre el conducto auditivo externo y la caja timpánica. El mango del martillo está unido a ella (ombligo); tiene una parte tensa y una flácida.',
  f: 'Vibra con el sonido y transmite la vibración a la cadena de huesecillos.',
  inv: 'Cara externa: auriculotemporal (V3) y rama auricular del vago (X); cara interna: glosofaríngeo (plexo timpánico).',
  ex: 'Otoscopía: color, brillo, triángulo luminoso (anteroinferior), movilidad (neumatoscopía).',
  c: 'Otitis media aguda: tímpano rojo y abombado. Perforación (traumática o por otitis): suele cerrar sola. Miringotomía y tubos de ventilación en la otitis media con efusión persistente. Colesteatoma en la pars flácida.',
});
I('trompa_eustaquio', {
  n: 'Trompa auditiva (de Eustaquio)', g: 'Oído medio · comunica con la nasofaringe', syn: 'trompa de eustaquio tuba auditiva faringotimpanica',
  d: 'Conducto de ~3,5 cm: 1/3 óseo (en el temporal) y 2/3 cartilaginosos, que van de la caja timpánica a la pared lateral de la nasofaringe. En el niño es más corta, ancha y horizontal.',
  f: 'Iguala la presión del oído medio con la atmosférica y drena sus secreciones. Se abre al tragar y bostezar por acción del tensor y del elevador del velo del paladar.',
  c: 'Disfunción tubárica → otitis media con efusión (más en niños, hipertrofia adenoidea y fisura palatina). Barotrauma al volar o bucear (maniobra de Valsalva). Tumor de cavum: otitis serosa unilateral en el adulto → explorar la nasofaringe.',
});
I('conducto_auditivo_externo', {
  n: 'Conducto auditivo externo', g: 'Oído externo', syn: 'cae meato acustico externo otitis externa cerumen tapon',
  d: 'Conducto en «S» de ~2,5 cm desde la concha hasta el tímpano: 1/3 externo cartilaginoso (con pelos y glándulas de cerumen) y 2/3 internos óseos.',
  f: 'Conduce y amplifica el sonido (resonancia 2–4 kHz) y protege el tímpano.',
  inv: 'Auriculotemporal (V3), rama auricular del vago (X) y fibras del facial.',
  ex: 'Para la otoscopía del adulto se tracciona la oreja hacia arriba y atrás (en el lactante, hacia abajo y atrás).',
  c: 'Otitis externa (oído de nadador, dolor a la tracción del trago). Otitis externa maligna en diabéticos (Pseudomonas). Tapón de cerumen. Reflejo tusígeno de Arnold al estimular la rama del vago.',
});
I('mucosa_nasal', {
  n: 'Mucosa de las fosas nasales', g: 'Nariz · vía aérea superior', syn: 'fosas nasales cornetes meatos epistaxis kiesselbach rinitis',
  d: 'Mucosa respiratoria muy vascularizada que recubre el tabique, los cornetes y los meatos; en el techo está la mucosa olfatoria.',
  f: 'Calienta, humidifica y filtra el aire; olfato. Los senos paranasales y el conducto nasolagrimal drenan en los meatos.',
  irr: 'Esfenopalatina, etmoidales anteriores y posteriores, palatina mayor y labial superior; se unen en el área de Kiesselbach (tabique anterior).',
  c: 'Epistaxis anterior (90 %, área de Kiesselbach): compresión, cauterio, taponamiento anterior. Epistaxis posterior (esfenopalatina): más grave, adultos hipertensos. Vía de la sonda nasogástrica (por el suelo nasal, paralela al paladar).',
});
// ---------------- laringe y faringe ----------------
I('pliegues_vocales', {
  n: 'Pliegues vocales (cuerdas vocales)', g: 'Laringe · glotis', syn: 'cuerdas vocales glotis fonacion disfonia nodulos ligamento vocal',
  d: 'Pliegues de mucosa (epitelio escamoso) sobre el ligamento vocal y el músculo vocal (parte interna del tiroaritenoideo). Van del ángulo del tiroides a la apófisis vocal del aritenoides; el espacio entre ambos es la glotis, la parte más estrecha de la vía aérea del adulto.',
  f: 'Fonación: el aire espirado hace vibrar la mucosa (onda mucosa). Protegen la vía aérea al cerrarse (tos, deglución, esfuerzo).',
  inv: 'Motora: laríngeo recurrente (todos los intrínsecos salvo el cricotiroideo, que inerva el laríngeo superior externo). Sensitiva por encima de la glotis: laríngeo superior interno.',
  ex: 'Laringoscopía indirecta o nasofibrolaringoscopía; estroboscopía para la onda mucosa.',
  c: 'Disfonía > 3 semanas en fumador → laringoscopía (descartar cáncer glótico). Nódulos vocales por abuso de la voz (profesores, cantantes). Parálisis unilateral (lesión del recurrente en tiroidectomía o por tumor) → voz soplada y riesgo de aspiración; bilateral → estridor.',
});
I('cricotiroideo', {
  n: 'Músculo cricotiroideo', g: 'Laringe · músculo intrínseco (externo)', syn: 'tensor de las cuerdas vocales tono agudo',
  o: 'Cara anterolateral del arco del cricoides.', i: 'Borde inferior y asta inferior del cartílago tiroides.',
  inv: 'Rama externa del nervio laríngeo superior (X): único intrínseco que no inerva el recurrente.',
  a: 'Bascula el tiroides hacia delante: alarga y tensa los pliegues vocales → sube el tono de la voz.',
  c: 'La rama externa del laríngeo superior corre junto a la arteria tiroidea superior: su lesión en la tiroidectomía causa voz monótona, fatiga vocal y dificultad para los agudos.',
});
I('cricoaritenoideo_posterior', {
  n: 'Músculo cricoaritenoideo posterior', g: 'Laringe · músculo intrínseco', syn: 'abductor de las cuerdas vocales posticus',
  o: 'Cara posterior de la lámina del cricoides.', i: 'Apófisis muscular del aritenoides.',
  inv: 'Nervio laríngeo recurrente (X).',
  a: 'ÚNICO abductor de los pliegues vocales: abre la glotis para respirar.',
  c: 'Su parálisis bilateral (lesión de ambos recurrentes) deja la glotis cerrada en posición paramediana → estridor y disnea que pueden requerir traqueostomía.',
});
I('cricoaritenoideo_lateral', {
  n: 'Músculo cricoaritenoideo lateral', g: 'Laringe · músculo intrínseco', syn: 'aductor de las cuerdas vocales',
  o: 'Borde superior del arco del cricoides.', i: 'Apófisis muscular del aritenoides.',
  inv: 'Nervio laríngeo recurrente (X).',
  a: 'Rota el aritenoides hacia dentro: aproxima (aduce) los pliegues vocales para la fonación.',
  c: 'Trabaja con los aritenoideos para cerrar la glotis; su debilidad causa voz soplada y escape de aire.',
});
I('aritenoideos', {
  n: 'Músculos aritenoideos', g: 'Laringe · músculos intrínsecos', syn: 'interaritenoideo transverso oblicuo ariepiglotico',
  d: 'Aritenoideo transverso (impar) y oblicuos, que se continúan en el pliegue ariepiglótico.',
  inv: 'Nervio laríngeo recurrente (X).',
  a: 'Acercan los aritenoides y cierran la parte posterior de la glotis; el ariepiglótico ayuda a cerrar el vestíbulo laríngeo al deglutir.',
  c: 'Un cierre glótico posterior incompleto produce voz soplada (frecuente en mujeres jóvenes, «hendidura posterior»).',
});
I('tiroaritenoideo', {
  n: 'Músculo tiroaritenoideo', g: 'Laringe · músculo intrínseco', syn: 'musculo vocal vocalis tiroepiglotico',
  o: 'Cara interna del ángulo del cartílago tiroides.', i: 'Cara anterolateral del aritenoides; su fascículo interno (músculo vocal) forma el cuerpo del pliegue vocal.',
  inv: 'Nervio laríngeo recurrente (X).',
  a: 'Acorta y relaja los pliegues vocales (tono grave) y ajusta su tensión fina; el fascículo tiroepiglótico ensancha el vestíbulo.',
  c: 'Su atrofia con la edad causa presbifonía (voz débil y temblorosa). Diana de la inyección de toxina botulínica en la disfonía espasmódica.',
});
I('palatofaringeo', {
  n: 'Músculo palatofaríngeo', g: 'Faringe · músculo longitudinal', syn: 'pilar posterior palatofaringeo',
  o: 'Aponeurosis palatina (velo del paladar).', i: 'Borde posterior del cartílago tiroides y pared de la faringe.',
  inv: 'Plexo faríngeo (vago, X).',
  a: 'Eleva la faringe y la laringe al deglutir y acerca los pilares posteriores (cierre del istmo de las fauces). Forma el pilar posterior de la amígdala.',
  c: 'En la amigdalectomía se respeta el pilar posterior. Su función interviene en el cierre velofaríngeo del habla y la deglución.',
});
I('estilofaringeo', {
  n: 'Músculo estilofaríngeo', g: 'Faringe · músculo longitudinal', syn: 'glosofaringeo',
  o: 'Apófisis estiloides del temporal.', i: 'Pared de la faringe y borde posterior del cartílago tiroides.',
  inv: 'Nervio glosofaríngeo (IX): es el único músculo que inerva.',
  a: 'Eleva y ensancha la faringe al tragar.',
  c: 'Referencia quirúrgica para localizar el IX par, que lo rodea.',
});
// ---------------- intestino delgado ----------------
I('yeyuno', {
  n: 'Yeyuno', g: 'Intestino delgado · 2/5 proximales del yeyunoíleon', syn: 'intestino delgado absorcion vellosidades plicas',
  d: 'Comienza en el ángulo duodenoyeyunal (de Treitz). Más ancho, de pared gruesa y muy vascular, con pliegues circulares altos y numerosos y vasos rectos largos. Ocupa sobre todo el cuadrante superior izquierdo.',
  f: 'Principal sitio de absorción de nutrientes: glucosa y galactosa (SGLT1), fructosa (GLUT5), aminoácidos y péptidos, lípidos en micelas, hierro y calcio (también duodeno), folato y la mayor parte del agua.',
  irr: 'Ramas yeyunales de la arteria mesentérica superior (pocas arcadas). Venas a la mesentérica superior → porta.',
  c: 'En el bypass gástrico en Y de Roux el yeyuno forma el asa alimentaria. Enfermedad celíaca: atrofia de vellosidades en duodeno y yeyuno proximal. Isquemia mesentérica aguda: dolor desproporcionado a la exploración. Sonda nasoyeyunal o yeyunostomía para nutrición enteral pospilórica.',
});
I('ileon', {
  n: 'Íleon', g: 'Intestino delgado · 3/5 distales', syn: 'ileon terminal valvula ileocecal b12 sales biliares peyer',
  d: 'Termina en la válvula ileocecal. Más estrecho y de pared fina, con pliegues bajos, más arcadas vasculares y placas de Peyer. Ocupa sobre todo el hipogastrio y la fosa ilíaca derecha.',
  f: 'El íleon terminal absorbe la vitamina B12 unida al factor intrínseco (receptor cubam) y reabsorbe ~95 % de las sales biliares (circulación enterohepática). También absorbe agua y electrolitos.',
  irr: 'Ramas ileales de la mesentérica superior y la arteria ileocólica.',
  c: 'Enfermedad de Crohn (localización más frecuente: íleon terminal). Resección ileal: > 60 cm → déficit de B12; < 100 cm → diarrea por sales biliares (responde a colestiramina); > 100 cm → esteatorrea y déficit de vitaminas liposolubles. Divertículo de Meckel (a ~60 cm de la válvula). Íleo biliar.',
});
// ---------------- pelvis femenina y obstetricia ----------------
I('utero', {
  n: 'Útero', g: 'Aparato genital femenino', syn: 'matriz endometrio miometrio cervix cuello fondo histerectomia',
  d: 'Órgano muscular hueco y piriforme (~7–8 cm en la nulípara), normalmente en anteversión y anteflexión entre la vejiga y el recto. Partes: fondo, cuerpo, istmo (segmento uterino inferior en el embarazo) y cuello (cérvix) con los orificios interno y externo. Capas: endometrio, miometrio y perimetrio.',
  f: 'Recibe y nutre al embrión (implantación en el endometrio), aloja el embarazo y expulsa al feto en el parto mediante las contracciones del miometrio.',
  irr: 'Arterias uterinas (de la ilíaca interna) que cruzan POR ENCIMA del uréter («el agua pasa bajo el puente») y ramas de las ováricas.',
  rel: 'Delante: vejiga (fondo de saco vesicouterino). Detrás: recto (fondo de saco de Douglas, el punto más declive de la cavidad peritoneal).',
  c: 'Miomas, adenomiosis, cáncer de endometrio (sangrado posmenopáusico). Cáncer de cuello por VPH: tamizaje con citología/test de VPH en la zona de transformación del orificio externo. En la histerectomía el uréter corre riesgo al ligar la arteria uterina. La cesárea segmentaria se hace en el segmento inferior.',
});
I('trompa_uterina', {
  n: 'Trompa uterina (de Falopio)', g: 'Aparato genital femenino', syn: 'trompa de falopio salpinx ampolla istmo fimbrias ectopico',
  d: 'Conducto de ~10–12 cm en el borde superior del ligamento ancho. Partes: porción intramural, istmo (estrecho), ampolla (la más larga y ancha) e infundíbulo con las fimbrias, que se abre a la cavidad peritoneal junto al ovario.',
  f: 'Capta el ovocito tras la ovulación; la fecundación ocurre normalmente en la ampolla y el embrión llega al útero en 3–5 días gracias a los cilios y al peristaltismo.',
  irr: 'Ramas tubáricas de las arterias uterina y ovárica.',
  c: 'Embarazo ectópico: ~95 % tubárico, sobre todo en la ampolla (factores: salpingitis, cirugía tubárica, DIU, FIV). Sospechar ante dolor + metrorragia + β-hCG positiva sin saco intrauterino. Enfermedad inflamatoria pélvica (clamidia, gonococo) → infertilidad. Esterilización tubárica (salpingectomía).',
});
I('ovario', {
  n: 'Ovario', g: 'Aparato genital femenino · gónada', syn: 'ovarios foliculo cuerpo luteo ovulacion',
  d: 'Gónada femenina ovoide (~3×2×1 cm) en la fosa ovárica de la pared lateral de la pelvis, unida al útero por el ligamento propio y a la pared pélvica por el ligamento suspensorio (que lleva los vasos ováricos).',
  f: 'Produce ovocitos (foliculogénesis y ovulación) y hormonas: estrógenos, progesterona (cuerpo lúteo) e inhibina.',
  irr: 'Arteria ovárica (de la aorta abdominal, a nivel L2). La vena ovárica derecha drena en la cava y la izquierda en la renal izquierda.',
  c: 'Torsión ovárica: dolor súbito con vómitos, urgencia quirúrgica. Quistes funcionales. Síndrome de ovario poliquístico. Cáncer de ovario: síntomas vagos y diagnóstico tardío. El dolor ovárico se refiere a la cara medial del muslo por la cercanía del nervio obturador.',
});
I('placenta', {
  n: 'Placenta', g: 'Anexo fetal · embarazo', syn: 'placenta previa desprendimiento acretismo alumbramiento cotiledones',
  d: 'Órgano discoidal (~20 cm, ~500 g a término) con una cara materna (placa basal, dividida en cotiledones) y una cara fetal (placa coriónica, lisa, cubierta por amnios, de la que parten los vasos coriónicos hacia el cordón).',
  f: 'Intercambio de gases, nutrientes y desechos entre madre y feto sin mezcla de sangre; produce hormonas (hCG, lactógeno placentario, progesterona, estrógenos) y transfiere IgG.',
  c: 'Placenta previa: sangrado indoloro de sangre roja en el 3.er trimestre (NO hacer tacto vaginal). Desprendimiento prematuro (DPPNI): dolor, útero hipertónico y sangrado; asociado a HTA, cocaína y trauma. Acretismo (riesgo con cesáreas previas). Revisar la integridad de la placenta tras el alumbramiento: restos → hemorragia posparto.',
});
I('cordon_umbilical', {
  n: 'Cordón umbilical', g: 'Anexo fetal', syn: 'arterias umbilicales vena umbilical gelatina de wharton',
  d: 'Une el feto a la placenta (~50–60 cm). Contiene dos arterias y una vena rodeadas de gelatina de Wharton.',
  f: 'Las arterias umbilicales llevan sangre poco oxigenada del feto a la placenta; la vena umbilical devuelve sangre oxigenada al feto (vía conducto venoso al corazón).',
  c: 'Arteria umbilical única: asociada a malformaciones (renales, cardíacas). Prolapso de cordón: urgencia obstétrica (elevar la presentación y cesárea). Circulares de cordón. La vena umbilical se usa como acceso venoso en la reanimación neonatal.',
});
