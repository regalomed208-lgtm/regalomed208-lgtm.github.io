/* =====================================================================
   SIMULADOR DE NUTRICIÓN: alimento × situación clínica × fármaco
   Genera un recorrido por las estaciones del tubo digestivo con lo que
   ocurre en cada una, atenuando u ocultando los segmentos excluidos o
   resecados y marcando las interacciones.
   ===================================================================== */
const EST_ORDEN = ['boca', 'estomago', 'duodeno', 'yeyuno', 'ileon', 'colon', 'higado'];
const EST = {
  boca: { n: 'Boca', marcar: ['lengua', 'glandulas_salivales'], ruta: 'boca', vista: 'ai' },
  estomago: { n: 'Estómago', marcar: ['estomago'], ruta: 'deglucion+esofago+estomago' },
  duodeno: { n: 'Duodeno, bilis y páncreas', marcar: ['duodeno', 'pancreas', 'vesicula'], ruta: 'duodeno' },
  yeyuno: { n: 'Yeyuno', marcar: ['yeyuno'], ruta: 'yeyuno' },
  ileon: { n: 'Íleon', marcar: ['ileon'], ruta: 'ileon' },
  colon: { n: 'Colon', marcar: ['colon', 'recto'], ruta: 'colon+sigma' },
  higado: { n: 'Hígado y sangre', marcar: ['higado'], ruta: 'porta' },
};

const ALIM = {
  almidon: { n: 'Almidón', ej: 'pan, arroz, papas, fideos', ic: '', st: {
    boca: 'La amilasa salival empieza a cortar el almidón en dextrinas y maltosa (por eso el pan se pone dulce si se mastica mucho).',
    estomago: 'El ácido inactiva la amilasa salival; aquí el almidón casi no cambia.',
    duodeno: 'La amilasa pancreática hace la mayor parte del trabajo: lo corta en maltosa, maltotriosa y dextrinas.',
    yeyuno: 'Las enzimas del borde en cepillo (maltasa, isomaltasa, glucoamilasa) liberan glucosa, que entra por el transportador SGLT1 junto con sodio y pasa a la sangre por GLUT2.',
    colon: 'El almidón resistente (legumbres, papa o arroz cocidos y enfriados) llega al colon y se fermenta en ácidos grasos de cadena corta.',
    higado: 'La glucosa llega por la vena porta: el hígado guarda una parte como glucógeno y el resto pasa a la sangre (sube la glicemia y la insulina).' } },
  azucares: { n: 'Azúcares simples', ej: 'bebidas, jugos, dulces', ic: '', st: {
    estomago: 'Los líquidos azucarados salen rápido del estómago.',
    yeyuno: 'La sacarasa separa la sacarosa en glucosa y fructosa. La glucosa entra por SGLT1 y la fructosa por GLUT5: se absorben en minutos.',
    higado: 'La fructosa va casi toda al hígado, que la convierte en glucosa, glucógeno o grasa (en exceso favorece el hígado graso). La glicemia sube rápido.' } },
  proteinas: { n: 'Proteínas', ej: 'carne, huevo, legumbres, lácteos', ic: '', st: {
    estomago: 'El ácido las desnaturaliza y la pepsina empieza a cortarlas en péptidos.',
    duodeno: 'Las proteasas pancreáticas (tripsina, quimotripsina, elastasa, carboxipeptidasas) se activan en el duodeno: la enteroquinasa activa la tripsina y esta activa a las demás.',
    yeyuno: 'Las peptidasas del borde en cepillo liberan aminoácidos, dipéptidos y tripéptidos, que entran por transportadores específicos (PepT1 para los péptidos).',
    higado: 'Los aminoácidos llegan al hígado, que los usa para fabricar proteínas (albúmina) o los desamina; el nitrógeno sobrante sale como urea.' } },
  grasas: { n: 'Grasas', ej: 'aceite, mantequilla, frituras', ic: '', st: {
    boca: 'La lipasa lingual inicia la digestión de los triglicéridos, sobre todo en lactantes.',
    estomago: 'La lipasa gástrica actúa un poco. Las grasas retrasan el vaciamiento gástrico y dan más saciedad.',
    duodeno: 'La colecistoquinina contrae la vesícula: la bilis emulsiona la grasa y la lipasa pancreática (con colipasa) libera ácidos grasos y monoglicéridos.',
    yeyuno: 'Con las sales biliares forman micelas que llegan al enterocito. Ahí se rearman los triglicéridos y se empaquetan en quilomicrones, que salen por la linfa (no por la porta). Con ellos se absorben las vitaminas A, D, E y K.',
    ileon: 'Las sales biliares se reabsorben en el íleon terminal y vuelven al hígado (circulación enterohepática).',
    higado: 'Los quilomicrones entran a la sangre por el conducto torácico y llegan a los tejidos; sus restos los capta el hígado. Los ácidos grasos de cadena media (aceite MCT) van directo por la porta.' } },
  lactosa: { n: 'Leche y lácteos', ej: 'lactosa y calcio', ic: '', st: {
    estomago: 'La caseína de la leche coagula con el ácido.',
    duodeno: 'El calcio se absorbe sobre todo en el duodeno por vía activa, regulada por la vitamina D (calcitriol); también hay absorción pasiva a lo largo del intestino.',
    yeyuno: 'La lactasa del borde en cepillo separa la lactosa en glucosa y galactosa. En muchos adultos la lactasa disminuye con la edad (hipolactasia).',
    colon: 'La lactosa que no se alcanzó a digerir fermenta en el colon.' } },
  hierro: { n: 'Hierro', ej: 'carnes rojas, legumbres, espinaca', ic: '', st: {
    estomago: 'El ácido libera el hierro de los alimentos y lo mantiene soluble. La vitamina C ayuda a reducirlo a hierro ferroso (Fe²⁺).',
    duodeno: 'Es el sitio principal. El hierro hemo (carnes) se absorbe bien (15–35 %). El no hemo (vegetales) entra por DMT1 y depende del ácido y de la vitamina C; lo frenan los fitatos, los taninos del té y el café, y el calcio.',
    higado: 'La hepcidina, producida por el hígado, regula cuánto hierro sale del enterocito a la sangre (ferroportina). En la sangre viaja unido a la transferrina.' } },
  b12: { n: 'Vitamina B12', ej: 'carnes, huevos, lácteos', ic: '', st: {
    boca: 'La saliva aporta haptocorrina (proteína R), que protegerá a la B12 del ácido.',
    estomago: 'El ácido y la pepsina liberan la B12 de las proteínas y esta se une a la haptocorrina. Las células parietales secretan factor intrínseco.',
    duodeno: 'Las proteasas pancreáticas degradan la haptocorrina y la B12 se une al factor intrínseco.',
    ileon: 'El complejo B12-factor intrínseco se absorbe solo en el íleon terminal (receptor cubam).',
    higado: 'El hígado guarda reservas para 3 a 5 años: por eso el déficit tarda en notarse (anemia megaloblástica, neuropatía).' } },
  fibra: { n: 'Fibra', ej: 'verduras, frutas, avena, legumbres', ic: '', st: {
    estomago: 'La fibra soluble (avena, legumbres) forma un gel que enlentece el vaciamiento y da saciedad.',
    yeyuno: 'El gel de fibra soluble enlentece la absorción de glucosa y atrapa sales biliares (ayuda a bajar el colesterol LDL).',
    colon: 'Las bacterias fermentan la fibra soluble en ácidos grasos de cadena corta (butirato, propionato, acetato). La insoluble da volumen a las heces y acelera el tránsito. Meta: 25–30 g al día.' } },
  gluten: { n: 'Gluten', ej: 'trigo, cebada, centeno', ic: '', st: {
    estomago: 'Las proteínas del gluten (gliadinas) resisten en parte a la pepsina.',
    duodeno: 'Quedan péptidos de gliadina sin digerir. En una persona sana no causan daño.',
    yeyuno: 'Se absorben como cualquier otra proteína.' } },
  vitk: { n: 'Vitamina K', ej: 'espinaca, brócoli, acelga, lechuga', ic: '', st: {
    duodeno: 'Es liposoluble: necesita bilis y lipasa para absorberse, igual que las grasas.',
    yeyuno: 'Entra en las micelas y sale en los quilomicrones por la linfa.',
    colon: 'La microbiota también produce vitamina K2 (menaquinonas).',
    higado: 'El hígado la usa para activar los factores de coagulación II, VII, IX y X.' } },
  tiramina: { n: 'Tiramina', ej: 'quesos madurados, embutidos, vino tinto', ic: '', st: {
    yeyuno: 'La monoaminooxidasa (MAO-A) del enterocito degrada la tiramina antes de que llegue a la sangre.',
    higado: 'Lo que escapa lo degrada la MAO hepática: casi nada llega a la circulación general.' } },
  pomelo: { n: 'Pomelo', ej: 'jugo o fruta de pomelo', ic: '', st: {
    yeyuno: 'Sus furanocumarinas inhiben de forma irreversible el CYP3A4 del enterocito durante 24–72 horas. Por sí solo no causa problemas.' } },
  alcohol: { n: 'Alcohol', ej: 'cerveza, vino, destilados', ic: '', st: {
    estomago: 'Se absorbe ~20 % en el estómago (más rápido en ayunas) y la alcohol deshidrogenasa gástrica metaboliza una parte.',
    duodeno: 'El resto se absorbe muy rápido en el duodeno y el yeyuno.',
    higado: 'El hígado lo oxida a acetaldehído (tóxico) y luego a acetato. El consumo crónico causa hígado graso, hepatitis alcohólica y cirrosis, y daña el páncreas.' } },
};

const RC = 'boca+deglucion+esofago+estomago+duodeno+yeyuno+ileon+colon+sigma';
const SIT = {
  normal: { n: 'Sin cirugía ni enfermedad', ic: '' },
  rygb: { n: 'Bypass gástrico (Y de Roux)', ic: '', atenuar: ['estomago', 'duodeno'], excl: ['duodeno'], rc: 'boca+deglucion+esofago+bolsa+rygb_alim+ileon+colon+sigma',
    ruta: { estomago: 'deglucion+esofago+bolsa', duodeno: 'bilis+rygb_bp', yeyuno: 'bolsa+rygb_alim' },
    st: { estomago: 'El alimento entra a un reservorio de ~30 mL, con poco ácido y poca pepsina, y pasa enseguida al yeyuno.',
      duodeno: 'El duodeno queda excluido: la comida ya no pasa por aquí. Solo bajan la bilis y el jugo pancreático por el asa biliopancreática.',
      yeyuno: 'El alimento llega casi sin digerir al asa alimentaria y se mezcla con la bilis y las enzimas recién en el pie de asa.' },
    ali: { hierro: ['duodeno', 'Se pierde el principal sitio de absorción del hierro y hay poco ácido: la ferropenia es muy frecuente. Suplementar y controlar la ferritina.'],
      b12: ['estomago', 'El reservorio tiene poco ácido y poco factor intrínseco: déficit de B12 en meses o años. Requiere B12 de por vida (intramuscular, sublingual o en dosis oral alta).'],
      lactosa: ['duodeno', 'El calcio pierde su principal sitio de absorción: usar citrato de calcio (no necesita ácido) con vitamina D.'],
      azucares: ['yeyuno', 'El azúcar llega de golpe al yeyuno: dumping precoz (cólicos, diarrea, taquicardia) y tardío (hipoglicemia 1–3 horas después).'],
      grasas: ['yeyuno', 'La grasa se mezcla tarde con la bilis y la lipasa: puede haber algo de malabsorción de grasas y de vitaminas A, D, E y K.'],
      proteinas: ['estomago', 'Con poca pepsina y poco volumen cuesta llegar a la meta de proteínas (60 g/día o más): priorizarlas en cada comida.'],
      vitk: ['yeyuno', 'La mezcla tardía con la bilis reduce la absorción de vitamina K y de las otras liposolubles.'],
      alcohol: ['estomago', 'El alcohol pasa directo al yeyuno, sin metabolismo gástrico: la alcoholemia sube más rápido y más alto. Hay mayor riesgo de consumo problemático.'] },
    rec: 'Comidas pequeñas (unas 6 al día), masticar bien, proteínas primero, líquidos separados 30 minutos, sin azúcares simples ni alcohol. Suplementos de por vida y controles de laboratorio.' },
  manga: { n: 'Gastrectomía en manga', ic: '',
    st: { estomago: 'El estómago es un tubo estrecho de ~100–150 mL, con menos células parietales y sin fondo (menos grelina, menos hambre). El vaciamiento es más rápido.' },
    ali: { b12: ['estomago', 'Hay menos factor intrínseco y menos ácido: riesgo de déficit de B12 a largo plazo.'],
      hierro: ['estomago', 'Con menos ácido el hierro no hemo se absorbe peor.'],
      proteinas: ['estomago', 'El volumen es pequeño: priorizar las proteínas al comienzo de cada comida.'],
      grasas: ['estomago', 'Puede aparecer reflujo nuevo; las comidas grasas y abundantes lo empeoran.'],
      azucares: ['yeyuno', 'El vaciamiento rápido puede producir dumping, aunque menos que en el bypass.'] },
    rec: 'Proteínas primero, comidas pequeñas, líquidos separados de las comidas, multivitamínico y B12 según los controles.' },
  gt: { n: 'Gastrectomía total', ic: '', ocultar: ['estomago'], excl: ['estomago', 'duodeno'], rc: 'boca+deglucion+esofago+ej+ileon+colon+sigma',
    ruta: { estomago: 'deglucion+esofago+ej', duodeno: 'bilis+rygb_bp', yeyuno: 'ej' },
    st: { estomago: 'Ya no hay estómago: el esófago se une al yeyuno (Y de Roux). No hay ácido, pepsina ni factor intrínseco, ni un reservorio.',
      duodeno: 'El duodeno queda excluido; por él solo bajan la bilis y el jugo pancreático.' },
    ali: { b12: ['ileon', 'Sin factor intrínseco la B12 oral no se absorbe por la vía normal: B12 intramuscular de por vida (o dosis orales muy altas).'],
      hierro: ['duodeno', 'Sin ácido y sin paso por el duodeno, la ferropenia es casi segura.'],
      lactosa: ['duodeno', 'El calcio se absorbe mal: riesgo de osteoporosis. Citrato de calcio y vitamina D.'],
      azucares: ['yeyuno', 'El dumping precoz y tardío es muy frecuente: comidas pequeñas y sin azúcares simples.'],
      grasas: ['yeyuno', 'La mezcla tardía con la bilis y la lipasa causa esteatorrea en algunos pacientes.'],
      proteinas: ['yeyuno', 'Sin pepsina y con saciedad precoz cuesta llegar a la meta: 6 a 8 comidas pequeñas al día.'],
      alcohol: ['yeyuno', 'El alcohol llega directo al yeyuno: alcoholemias más altas con menos cantidad.'] },
    rec: 'Comidas pequeñas y frecuentes sin azúcares simples, B12 intramuscular, hierro, calcio y vitamina D. Controlar el peso.' },
  ileal: { n: 'Resección de íleon', ic: '', atenuar: ['ileon'],
    st: { ileon: 'Falta el íleon terminal: no se absorben bien la B12 ni las sales biliares, y se pierde el freno ileal del tránsito.' },
    ali: { b12: ['ileon', 'Si se resecan más de ~60 cm de íleon terminal, la B12 no se absorbe: B12 intramuscular de por vida.'],
      grasas: ['colon', 'Con menos de 100 cm resecados, las sales biliares llegan al colon y causan diarrea (responde a colestiramina). Con más de 100 cm se agotan las sales biliares y aparece esteatorrea: reducir grasas y usar aceite MCT.'],
      vitk: ['yeyuno', 'Con esteatorrea se pierden las vitaminas liposolubles (A, D, E y K): controlar la coagulación.'],
      lactosa: ['colon', 'La grasa no absorbida se une al calcio en el colon y deja libre el oxalato, que se absorbe: cálculos renales de oxalato. Dieta baja en oxalato y calcio junto con las comidas.'] },
    rec: 'Depende de cuánto se resecó y de si se conserva el colon: grasas según tolerancia, aceite MCT, B12 intramuscular, calcio con las comidas y dieta baja en oxalato.' },
  colecis: { n: 'Sin vesícula (colecistectomía)', ic: '', ocultar: ['vesicula/-'],
    st: { duodeno: 'Sin vesícula no hay reservorio: la bilis baja continua y algo más diluida, en vez de llegar de golpe con cada comida.' },
    ali: { grasas: ['duodeno', 'Una comida muy grasa puede encontrar poca bilis disponible: algunos pacientes tienen distensión o diarrea. Repartir las grasas en varias comidas.'],
      fibra: ['colon', 'Algunos tienen diarrea por sales biliares; la fibra soluble ayuda a captarlas.'] },
    rec: 'La mayoría vuelve a una dieta normal; repartir las grasas a lo largo del día.' },
  pancreas: { n: 'Insuficiencia pancreática', ic: '', atenuar: ['pancreas'],
    st: { duodeno: 'El páncreas no produce suficientes enzimas ni bicarbonato (pancreatitis crónica, fibrosis quística, cáncer o cirugía de páncreas).' },
    ali: { grasas: ['duodeno', 'Sin lipasa la grasa no se digiere: esteatorrea (heces grasosas que flotan), baja de peso y déficit de vitaminas A, D, E y K. Enzimas pancreáticas con cada comida.'],
      proteinas: ['duodeno', 'Sin tripsina ni quimotripsina las proteínas se digieren mal.'],
      almidon: ['duodeno', 'Falta la amilasa pancreática; la salival y las enzimas del borde en cepillo compensan en parte.'],
      b12: ['duodeno', 'Sin proteasas pancreáticas la B12 no se separa de la haptocorrina: puede haber déficit.'],
      vitk: ['yeyuno', 'La malabsorción de grasas arrastra la vitamina K: puede alargarse el tiempo de protrombina.'],
      alcohol: ['higado', 'El alcohol es la principal causa de pancreatitis crónica: abstinencia total.'] },
    rec: 'Enzimas pancreáticas al inicio de cada comida y colación (dosis según la grasa), sin restringir las grasas si las enzimas están bien ajustadas, vitaminas A, D, E y K y cero alcohol.' },
  celiaca: { n: 'Enfermedad celíaca', ic: '', marcar: ['duodeno', 'yeyuno'],
    st: { duodeno: 'La gliadina activa una respuesta inmune (HLA-DQ2/DQ8, transglutaminasa tisular) que atrofia las vellosidades del duodeno y el yeyuno proximal.',
      yeyuno: 'Con menos vellosidades hay menos superficie y faltan enzimas del borde en cepillo.' },
    ali: { gluten: ['duodeno', 'Aquí está el problema: incluso trazas de gluten mantienen la inflamación. El tratamiento es una dieta sin gluten estricta de por vida (sin trigo, cebada ni centeno; avena solo certificada sin contaminación).'],
      hierro: ['duodeno', 'La ferropenia que no responde al hierro oral puede ser la única manifestación.'],
      lactosa: ['yeyuno', 'Hay intolerancia a la lactosa secundaria, que suele mejorar cuando las vellosidades se recuperan con la dieta sin gluten.'],
      grasas: ['yeyuno', 'En casos extensos hay esteatorrea y déficit de vitaminas liposolubles.'],
      b12: ['ileon', 'Como el íleon suele estar sano, la B12 se afecta menos que el hierro y el folato.'] },
    rec: 'Dieta sin gluten estricta de por vida, educación sobre contaminación cruzada, corregir hierro, folato, calcio y vitamina D, y control con anticuerpos.' },
  lactasa: { n: 'Intolerancia a la lactosa', ic: '',
    st: { yeyuno: 'Falta lactasa en el borde en cepillo (hipolactasia primaria del adulto o secundaria a daño intestinal).' },
    ali: { lactosa: ['colon', 'La lactosa sin digerir llega al colon y fermenta: gas (H₂, que se mide en el test de aire espirado), distensión y diarrea osmótica. Se toleran el yogur y los quesos maduros (poca lactosa), la leche sin lactosa o la lactasa en tabletas. No eliminar el calcio de la dieta.'] },
    rec: 'Ajustar la lactosa según tolerancia, preferir yogur, quesos maduros o productos sin lactosa, y asegurar el calcio.' },
  sng: { n: 'Nutrición por sonda (SNG)', ic: '', excl: ['boca'], rc: 'sng_nariz+sng_faringe+esofago+estomago+duodeno+yeyuno+ileon+colon+sigma',
    ruta: { boca: null, estomago: 'sng_nariz+sng_faringe+esofago+sng_gastrico' },
    st: { boca: 'Con sonda nasogástrica la boca no participa: no hay masticación ni amilasa salival. Mantener el aseo bucal.',
      estomago: 'La fórmula entra directo al estómago. Elevar la cabecera a 30–45° para prevenir aspiración.' },
    rec: 'Cabecera elevada, verificar la posición, lavar la sonda con agua antes y después de cada fármaco, no mezclar fármacos con la fórmula y no triturar los de liberación prolongada.' },
};

const FARM = {
  ninguno: { n: 'Sin fármaco' },
  ibp: { n: 'Omeprazol (IBP)', st: 'estomago', x: 'Bloquea la bomba de protones de la célula parietal y sube el pH gástrico. Tomarlo 30–60 minutos antes del desayuno.',
    ali: { hierro: 'Con menos ácido el hierro no hemo se absorbe peor: en uso prolongado puede haber ferropenia.',
      b12: 'Sin ácido ni pepsina la B12 no se libera bien de las proteínas: riesgo de déficit tras años de uso.',
      lactosa: 'El carbonato de calcio necesita ácido: preferir citrato de calcio. En uso prolongado puede aparecer hipomagnesemia.' } },
  metformina: { n: 'Metformina', st: 'ileon', x: 'Reduce la producción hepática de glucosa. Se toma con las comidas para disminuir la diarrea y la distensión.',
    ali: { b12: 'Interfiere con la absorción de B12 en el íleon: controlar la B12 en el uso crónico, sobre todo si hay neuropatía.',
      alcohol: 'El alcohol en exceso aumenta el riesgo de acidosis láctica.' } },
  orlistat: { n: 'Orlistat', st: 'duodeno', x: 'Inhibe las lipasas gástrica y pancreática: ~30 % de la grasa de la comida no se absorbe.',
    ali: { grasas: 'Con una comida alta en grasa aparecen esteatorrea, urgencia y manchado oleoso. La dieta debe aportar 30 % o menos de las calorías como grasa.',
      vitk: 'Disminuye la absorción de vitaminas liposolubles: multivitamínico separado al menos 2 horas (por ejemplo, al acostarse). Vigilar el INR si usa warfarina.' } },
  levotiroxina: { n: 'Levotiroxina', st: 'yeyuno', x: 'Se absorbe en el yeyuno y el íleon y se favorece con un estómago ácido. Tomar en ayunas con agua, 30–60 minutos antes del desayuno.',
    ali: { lactosa: 'El calcio la atrapa: separar lácteos y suplementos de calcio al menos 4 horas.',
      hierro: 'El hierro también la atrapa: separar 4 horas.',
      fibra: 'La fibra y la soya reducen su absorción: mantener la dieta estable y controlar la TSH si cambia.' },
    sit: { rygb: 'Después de un bypass la dosis puede cambiar: controlar la TSH.', sng: 'Por sonda se absorbe peor con la fórmula: pausar la alimentación según el protocolo.' } },
  warfarina: { n: 'Warfarina', st: 'higado', x: 'Bloquea en el hígado la enzima que recicla la vitamina K: no se activan los factores II, VII, IX y X.',
    ali: { vitk: 'No hay que prohibir las verduras verdes: lo importante es comer una cantidad estable de vitamina K. Un aumento brusco baja el INR y una caída brusca lo sube.',
      alcohol: 'El consumo agudo de alcohol puede subir el INR y el crónico bajarlo: evitar el exceso.',
      pomelo: 'Interacción menor: mantener un consumo estable y controlar el INR.' },
    sit: { ileal: 'Con malabsorción de grasas la vitamina K cae y el INR puede subir mucho.', pancreas: 'La malabsorción de grasas reduce la vitamina K: el INR puede subir.' } },
  tetraciclina: { n: 'Tetraciclinas o quinolonas', st: 'yeyuno', x: 'Forman quelatos con cationes (calcio, magnesio, hierro, zinc, aluminio) y dejan de absorberse.',
    ali: { lactosa: 'No tomarlas con leche ni lácteos: separar al menos 2 horas antes o 4–6 horas después.',
      hierro: 'No tomarlas con hierro (suplementos ni multivitamínicos): separar 2 horas antes o 4–6 horas después.' },
    sit: { sng: 'Por sonda, las quinolonas se unen a la fórmula: pausar la nutrición enteral antes y después de la dosis.' } },
  levodopa: { n: 'Levodopa', st: 'yeyuno', x: 'Se absorbe en el yeyuno por el transportador de aminoácidos neutros grandes, el mismo que usan los aminoácidos de la dieta, y vuelve a competir con ellos para entrar al cerebro.',
    ali: { proteinas: 'Una comida rica en proteínas reduce su efecto (fluctuaciones motoras): tomarla 30–60 minutos antes de comer y concentrar las proteínas en la cena, sin bajar la meta diaria.',
      hierro: 'El hierro reduce su absorción: separar las tomas.' } },
  imao: { n: 'IMAO (antidepresivos)', st: 'yeyuno', x: 'Inhiben la monoaminooxidasa, también la del intestino y el hígado.',
    ali: { tiramina: 'La tiramina ya no se degrada, pasa a la sangre y libera noradrenalina: crisis hipertensiva (cefalea intensa, palpitaciones). Evitar quesos madurados, embutidos, vino tinto, cervezas artesanales, salsa de soya y alimentos fermentados o pasados.',
      alcohol: 'Evitar el vino tinto y las cervezas no pasteurizadas por su contenido de tiramina.' } },
  colestiramina: { n: 'Colestiramina', st: 'ileon', x: 'Resina que atrapa las sales biliares en el intestino e impide que se reabsorban en el íleon; el hígado gasta colesterol para fabricar más.',
    ali: { grasas: 'Con menos sales biliares disponibles puede bajar la absorción de grasas.',
      vitk: 'Reduce la absorción de vitaminas A, D, E y K y de folato. También atrapa otros fármacos: darlos 1 hora antes o 4–6 horas después.',
      fibra: 'Estriñe: asegurar fibra y líquidos.' },
    sit: { ileal: 'En la resección ileal corta trata la diarrea por sales biliares; en la extensa empeora la esteatorrea.' } },
  alendronato: { n: 'Alendronato', st: 'estomago', x: 'Se absorbe menos del 1 % aun en ayunas. Tomarlo con un vaso de agua sola, en ayunas, sin comer ni acostarse por 30 minutos (riesgo de esofagitis).',
    ali: { lactosa: 'El calcio, la leche, el café y los jugos lo anulan: el calcio va en otro momento del día.',
      hierro: 'Separarlo de los suplementos de hierro y de los antiácidos.' },
    sit: { rygb: 'Después de un bypass se evita por vía oral (riesgo de úlcera en la anastomosis): se prefieren bisfosfonatos endovenosos.', gt: 'Sin estómago se prefiere la vía endovenosa.', sng: 'No se administra por sonda.' } },
  acarbosa: { n: 'Acarbosa', st: 'yeyuno', x: 'Inhibe las alfa-glucosidasas del borde en cepillo: el almidón y la sacarosa se digieren más lento. Se toma con el primer bocado.',
    ali: { almidon: 'Parte del almidón llega al colon y fermenta: flatulencia y diarrea al inicio. Baja el pico de glicemia después de comer.',
      azucares: 'Si hay hipoglicemia (por otros fármacos), tratarla con glucosa y no con azúcar de mesa: la sacarosa no se alcanza a digerir.' } },
  estatina: { n: 'Simvastatina o atorvastatina', st: 'yeyuno', x: 'Se metabolizan por el CYP3A4 del intestino y el hígado antes de llegar a la circulación.',
    ali: { pomelo: 'El pomelo bloquea el CYP3A4 del enterocito y la simvastatina (en menor grado la atorvastatina) alcanza niveles varias veces más altos: riesgo de miopatía y rabdomiolisis. Evitar el pomelo o usar pravastatina o rosuvastatina, que no dependen del CYP3A4.',
      alcohol: 'El alcohol en exceso aumenta el riesgo de daño hepático.' } },
  fenitoina: { n: 'Fenitoína', st: 'yeyuno', x: 'Antiepiléptico de margen estrecho: pequeños cambios en la absorción cambian mucho sus niveles. En uso prolongado baja el folato y la vitamina D.',
    sit: { sng: 'La fórmula enteral reduce mucho su absorción: pausar la alimentación 1–2 horas antes y después de cada dosis, lavar la sonda y controlar los niveles plasmáticos.' } },
};

const NUT = { a: 'almidon', s: 'normal', f: 'ninguno' };
function nutInteracciones(a, s, f) {
  const S = SIT[s], Fm = FARM[f], out = [];
  if (S.ali && S.ali[a]) out.push([S.n, S.ali[a][1]]);
  if (Fm.ali && Fm.ali[a]) out.push([Fm.n, Fm.ali[a]]);
  if (Fm.sit && Fm.sit[s]) out.push([Fm.n + ' + ' + S.n.toLowerCase(), Fm.sit[s]]);
  return out;
}
function simularNutri(a, s, f) {
  const A = ALIM[a], S = SIT[s], Fm = FARM[f];
  const ocultar = S.ocultar || [], atenuar = S.atenuar || [], excl = S.excl || [];
  const pasos = [];
  const ints = nutInteracciones(a, s, f);
  pasos.push({ t: A.n + ' · ' + S.n + (f !== 'ninguno' ? ' · ' + Fm.n : ''), ruta: S.rc || RC, marcar: S.marcar, x: '<p><b>' + esc(A.n) + '</b> (' + esc(A.ej) + ').</p>' +
    (s !== 'normal' ? '<p>Situación: ' + esc(S.n) + (atenuar.length || ocultar.length ? ': los segmentos atenuados u ocultos están excluidos o resecados.' : '.') + '</p>' : '') +
    (f !== 'ninguno' ? '<p>Fármaco: ' + esc(Fm.n) + '</p>' : '') +
    '<p>' + (ints.length ? 'Hay <b>' + ints.length + ' interacción' + (ints.length > 1 ? 'es' : '') + '</b> que verás destacada' + (ints.length > 1 ? 's' : '') + ' en amarillo.' : 'Sigue el recorrido para ver qué ocurre en cada tramo.') + '</p>' });
  for (const e of EST_ORDEN) {
    const parts = [], E = EST[e], ex = excl.includes(e);
    if (!ex && A.st[e]) parts.push('<p>' + A.st[e] + '</p>');
    if (S.st && S.st[e]) parts.push('<p><b>' + esc(S.n) + ':</b> ' + S.st[e] + '</p>');
    if (S.ali && S.ali[a] && S.ali[a][0] === e) parts.push(cl(S.ali[a][1]));
    if (Fm.st === e) {
      parts.push('<p><b>' + esc(Fm.n) + ':</b> ' + Fm.x + '</p>');
      if (Fm.ali && Fm.ali[a]) parts.push(cl(esc(Fm.n) + ' + ' + esc(A.n.toLowerCase()) + ': ' + Fm.ali[a]));
      if (Fm.sit && Fm.sit[s]) parts.push(cl(esc(Fm.n) + ' + ' + esc(S.n.toLowerCase()) + ': ' + Fm.sit[s]));
    }
    if (!parts.length) continue;
    const ru = S.ruta && S.ruta[e] !== undefined ? S.ruta[e] : E.ruta;
    pasos.push({ t: E.n + (ex ? ' (excluido)' : ''), marcar: E.marcar, ruta: ru || undefined, vista: E.vista, x: parts.join('') });
  }
  let res = '<p><b>Claves de esta combinación</b></p>';
  res += ints.length ? '<ul>' + ints.map((i) => '<li><b>' + esc(i[0]) + ':</b> ' + i[1] + '</li>').join('') + '</ul>' : '<p>No hay interacciones importantes entre este alimento, la situación y el fármaco elegidos.</p>';
  if (S.rec) res += cl('Indicaciones para ' + esc(S.n.toLowerCase()) + ': ' + S.rec);
  res += '<span class="nt">Material educativo. Verifica siempre la ficha del fármaco y las guías locales.</span>';
  pasos.push({ t: 'Resumen', ruta: S.rc || RC, x: res });
  return { id: 'nutri_' + a + '_' + s + '_' + f, t: 'Simulador: ' + A.n + ' · ' + S.n, cat: 'Simulador de nutrición', capas: { hueso: 0.15, organo: 1 }, solo: DIG.concat(['lengua', 'faringe/-', 'glandulas_salivales']), ocultar, atenuar, vista: 'ant', pasos };
}
function renderNutri() {
  const p = $('#panel');
  Object.assign(NUT, store.get('nut', {}));
  if (!ALIM[NUT.a]) NUT.a = 'almidon'; if (!SIT[NUT.s]) NUT.s = 'normal'; if (!FARM[NUT.f]) NUT.f = 'ninguno';
  const chips = (obj, k) => '<div class="nchips">' + Object.keys(obj).map((id) => '<button data-' + k + '="' + id + '" class="' + (NUT[k] === id ? 'on' : '') + '">' + esc(obj[id].n) + '</button>').join('') + '</div>';
  const ints = nutInteracciones(NUT.a, NUT.s, NUT.f);
  p.innerHTML = '<h4>Simulador de nutrición</h4><p class="note" style="margin-top:0">Elige qué come el paciente, su situación y su medicamento. El recorrido muestra qué pasa en cada tramo del tubo digestivo.</p>' +
    '<div class="nsel"><b>Alimento o nutriente</b>' + chips(ALIM, 'a') + '</div>' +
    '<div class="nsel"><b>Situación del paciente</b>' + chips(SIT, 's') + '</div>' +
    '<div class="nsel"><b>Fármaco</b>' + chips(FARM, 'f') + '</div>' +
    '<div class="nprev">' + (ints.length ? ints.map((i) => '<b>' + esc(i[0]) + '</b>: ' + i[1]).join('<br><br>') : 'Sin interacciones importantes en esta combinación: el recorrido muestra la digestión' + (NUT.s === 'normal' ? ' normal.' : ' con esta situación.')) + '</div>' +
    '<button class="btn pri" id="nGo" style="width:100%">Ver el recorrido paso a paso</button>' +
    '<button class="lnk" id="nBack" style="margin-top:10px">‹ Volver a los recorridos</button>';
  $$('[data-a]', p).forEach((b) => (b.onclick = () => { NUT.a = b.dataset.a; store.set('nut', NUT); renderNutri(); }));
  $$('[data-s]', p).forEach((b) => (b.onclick = () => { NUT.s = b.dataset.s; store.set('nut', NUT); renderNutri(); }));
  $$('[data-f]', p).forEach((b) => (b.onclick = () => { NUT.f = b.dataset.f; store.set('nut', NUT); renderNutri(); }));
  $('#nGo').onclick = () => tourStart(simularNutri(NUT.a, NUT.s, NUT.f));
  $('#nBack').onclick = () => renderAprende();
}
