// ===== Datos fijos de la app: ejercicios, entrenos y monigotes =====

// Cada ejercicio: nombre, series, reps (objetivo), unidad, peso inicial, salto de peso,
// consejo corto, pasos, errores, versión fácil y monigote.
const EXERCISES = {
  hip: {
    name: 'Hip thrust', sets: 4, reps: 10, repsLabel: '10', kg: 50, step: 2.5,
    unit: 'kg en total',
    tip: 'Espalda apoyada justo bajo los omóplatos y barbilla hacia el pecho. Sube apretando el glúteo y aguanta 1 s arriba.',
    steps: ['Apoya la parte alta de la espalda en el respaldo, con el cinturón o la barra sobre la cadera.', 'Pies a la anchura de la cadera, rodillas a 90° cuando estás arriba.', 'Sube empujando con los talones hasta dejar el cuerpo recto de hombros a rodillas y aprieta el glúteo 1 s.', 'Baja controlando, sin dejar caer el peso.'],
    errors: ['Arquear la zona lumbar al subir', 'Mirar al techo (mejor barbilla al pecho)', 'Empujar con las puntas de los pies'],
    easy: 'Puente de glúteo en el suelo sin peso.',
    fig: 'hip'
  },
  stepup: {
    name: 'Step-up', sets: 3, reps: 10, repsLabel: '10 por pierna', kg: 0, step: 0.5, isNew: true,
    unit: 'kg por mancuerna (0 = sin peso)',
    tip: 'Todo el pie encima del banco. Sube empujando con el talón de arriba y baja lento, contando 3 segundos.',
    steps: ['Banco o cajón a la altura de la rodilla o un poco más bajo.', 'Apoya todo el pie encima e inclina un poco el tronco hacia delante.', 'Sube empujando con el talón de la pierna de arriba: la de abajo solo acompaña.', 'Baja lento, unos 3 segundos: es la parte que más trabaja el glúteo bajo.'],
    errors: ['Impulsarte con la pierna de abajo', 'Apoyar solo la punta del pie', 'Dejar que la rodilla se vaya hacia dentro'],
    easy: 'Un banco más bajo y sin peso.',
    fig: 'stepup'
  },
  patada: {
    name: 'Patada de glúteo en polea', sets: 3, reps: 12, repsLabel: '12 por pierna', kg: 5, step: 1.25, isNew: true,
    unit: 'kg',
    tip: 'Empuja la pierna hacia atrás y un poco arriba sin arquear la zona lumbar. Aguanta 1 s y vuelve despacio.',
    steps: ['Tobillera en la polea baja. Agárrate a la máquina e inclina un poco el cuerpo.', 'Rodilla casi estirada y abdomen firme.', 'Lleva la pierna hacia atrás y un poco arriba hasta apretar el glúteo.', 'Aguanta 1 s y vuelve despacio sin apoyar el pie.'],
    errors: ['Arquear la zona lumbar para subir más', 'Hacerlo rápido y con impulso', 'Girar la cadera hacia fuera'],
    easy: 'Patada a cuatro patas en el suelo, sin polea.',
    fig: 'patada'
  },
  abductora: {
    name: 'Abductora (recta + inclinada)', sets: 3, reps: 15, repsLabel: '15', kg: 25, step: 2.5,
    unit: 'kg (inclinada: unos 5 kg más)',
    tip: 'Primero con el tronco recto y luego inclinada hacia delante. Abre empujando con la parte externa de la cadera y vuelve controlando.',
    steps: ['Siéntate con la espalda apoyada y las rodillas en las almohadillas.', 'Abre las piernas empujando con la parte de fuera de la cadera.', 'Aguanta un instante abierta y vuelve despacio.', 'En la versión inclinada, echa el tronco hacia delante con la espalda recta.'],
    errors: ['Rebotar o usar impulso', 'Dejar que el peso cierre de golpe'],
    easy: 'Menos recorrido y menos peso.',
    fig: 'abductora'
  },
  curl: {
    name: 'Curl femoral tumbada', sets: 3, reps: 12, repsLabel: '12', kg: 25, step: 2.5,
    unit: 'kg',
    tip: 'Cadera pegada al banco. Lleva los talones hacia el glúteo y baja despacio.',
    steps: ['Túmbate boca abajo con el rodillo justo encima de los talones.', 'Cadera pegada al banco y agárrate a las asas.', 'Lleva los talones hacia el glúteo.', 'Baja despacio, sin dejar caer el peso.'],
    errors: ['Levantar la cadera del banco', 'Bajar de golpe'],
    easy: 'Menos peso y más lento.',
    fig: 'curl'
  },
  jalon: {
    name: 'Jalón al pecho', sets: 4, reps: 10, repsLabel: '10', kg: 25, step: 2.5,
    unit: 'kg',
    tip: 'Pecho arriba y codos hacia abajo. Baja la barra hasta la parte alta del pecho.',
    steps: ['Siéntate con los muslos bajo el rodillo y agarra la barra algo más ancha que los hombros.', 'Saca pecho y echa un poco el tronco hacia atrás.', 'Tira llevando los codos hacia abajo hasta que la barra llegue al pecho.', 'Sube controlando hasta estirar los brazos.'],
    errors: ['Tirar con los brazos en vez de con la espalda', 'Echarse muy atrás para mover más peso', 'Bajar la barra por detrás de la nuca'],
    easy: 'Menos peso y agarre más cerrado.',
    fig: 'jalon'
  },
  remo: {
    name: 'Remo sentado', sets: 3, reps: 12, repsLabel: '12', kg: 17.5, step: 2.5,
    unit: 'kg',
    tip: 'Espalda recta. Tira hacia el ombligo juntando los omóplatos, sin balancearte.',
    steps: ['Pies en la plataforma, rodillas un poco flexionadas.', 'Espalda recta y pecho fuera.', 'Tira del agarre hacia el ombligo juntando los omóplatos.', 'Vuelve estirando los brazos sin encorvarte.'],
    errors: ['Balancear el tronco adelante y atrás', 'Subir los hombros hacia las orejas'],
    easy: 'Menos peso, con pausa al final.',
    fig: 'remo'
  },
  remouna: {
    name: 'Remo con mancuerna a una mano', sets: 3, reps: 10, repsLabel: '10 por brazo', kg: 7, step: 0.5, isNew: true,
    unit: 'kg',
    tip: 'Rodilla y mano en el banco, espalda plana. Lleva la mancuerna hacia la cadera.',
    steps: ['Apoya una rodilla y la mano del mismo lado en el banco.', 'Espalda plana, paralela al suelo.', 'Tira de la mancuerna hacia la cadera con el codo pegado al cuerpo.', 'Baja controlando hasta estirar el brazo.'],
    errors: ['Girar el tronco para subir', 'Tirar hacia el hombro en vez de hacia la cadera'],
    easy: 'Una mancuerna más ligera.',
    fig: 'remouna'
  },
  pullover: {
    name: 'Pullover en polea', sets: 3, reps: 12, repsLabel: '12', kg: 10, step: 2.5,
    unit: 'kg',
    tip: 'Brazos casi rectos. Baja la barra en arco hacia los muslos notando la espalda.',
    steps: ['De pie frente a la polea alta, cadera un poco hacia atrás.', 'Agarra la barra con los brazos casi rectos.', 'Bájala en arco hasta los muslos apretando la espalda.', 'Sube despacio hasta notar el estiramiento.'],
    errors: ['Doblar los codos (se convierte en tríceps)', 'Moverse con impulso'],
    easy: 'Menos peso y menos recorrido.',
    fig: 'pullover'
  },
  hack: {
    name: 'Hack', sets: 4, reps: 10, repsLabel: '10', kg: 20, step: 5, isNew: true,
    unit: 'kg',
    tip: 'Espalda pegada al respaldo. Baja controlando hasta unos 90° y sube sin bloquear las rodillas.',
    steps: ['Espalda y hombros contra las almohadillas, pies a la anchura de la cadera.', 'Baja despacio hasta que las rodillas estén a unos 90°.', 'Sube empujando con todo el pie.', 'Arriba, sin bloquear del todo las rodillas.'],
    errors: ['Despegar la espalda o los talones', 'Rodillas hacia dentro', 'Bajar de golpe'],
    easy: 'Sin peso añadido y menos recorrido.',
    fig: 'hack'
  },
  goblet: {
    name: 'Sentadilla goblet con talones elevados', sets: 3, reps: 10, repsLabel: '10', kg: 9, step: 0.5,
    unit: 'kg',
    tip: 'Mancuerna pegada al pecho y tronco recto. Baja controlando con las rodillas hacia delante.',
    steps: ['Talones sobre un disco o cuña, pies a la anchura de la cadera.', 'Sujeta la mancuerna en vertical pegada al pecho.', 'Baja recta, dejando que las rodillas avancen, hasta donde controles.', 'Sube empujando con todo el pie.'],
    errors: ['Inclinar mucho el tronco hacia delante', 'Separar la mancuerna del pecho'],
    easy: 'Sin peso, o sentándote y levantándote de un banco.',
    fig: 'goblet'
  },
  extension: {
    name: 'Extensión de cuádriceps', sets: 3, reps: 15, repsLabel: '15', kg: 18, step: 2.5,
    unit: 'kg',
    tip: 'Peso ligero y muchas repeticiones para cuidar las rodillas. Estira despacio y baja controlando.',
    steps: ['Ajusta el respaldo para que la rodilla quede en el eje de la máquina.', 'Rodillo justo encima de los tobillos.', 'Estira las piernas despacio y aprieta arriba.', 'Baja controlando, sin dejar caer el peso.'],
    errors: ['Dar patadas rápidas', 'Levantar el culo del asiento'],
    easy: 'Menos peso y menos recorrido.',
    fig: 'extension'
  },
  aductora: {
    name: 'Aductora', sets: 3, reps: 15, repsLabel: '15', kg: 22.5, step: 2.5,
    unit: 'kg',
    tip: 'Cierra las piernas apretando el interior del muslo y vuelve a abrir despacio.',
    steps: ['Siéntate con la espalda apoyada y las almohadillas en la parte interna de las rodillas.', 'Cierra las piernas apretando el interior del muslo.', 'Abre despacio sin que el peso tire de ti.'],
    errors: ['Abrir de golpe', 'Despegar la espalda del respaldo'],
    easy: 'Menos peso y menos apertura.',
    fig: 'aductora'
  },
  press: {
    name: 'Press de hombro con mancuernas', sets: 3, reps: 10, repsLabel: '10', kg: 7.5, step: 0.5,
    unit: 'kg por mancuerna',
    tip: 'Espalda apoyada. Sube las mancuernas por encima de la cabeza sin arquear la espalda.',
    steps: ['Sentada con la espalda apoyada y las mancuernas a la altura de los hombros.', 'Codos un poco por delante del cuerpo.', 'Sube hasta casi estirar los brazos.', 'Baja controlando hasta la altura de las orejas.'],
    errors: ['Arquear la zona lumbar', 'Chocar las mancuernas arriba'],
    easy: 'Mancuernas más ligeras.',
    fig: 'press'
  },
  laterales: {
    name: 'Elevaciones laterales', sets: 3, reps: 12, repsLabel: '12', kg: 5, step: 0.5, unit: 'kg por mancuerna (bajando a 3)',
    tip: 'Sube los brazos hacia los lados hasta la altura de los hombros, con los codos un poco doblados.',
    steps: ['De pie, mancuernas a los lados y codos un poco flexionados.', 'Sube los brazos hacia los lados hasta la altura del hombro.', 'Baja despacio.', 'Cuando cueste, baja a un peso menor y termina la serie.'],
    errors: ['Subir los hombros hacia las orejas', 'Balancear el cuerpo'],
    easy: 'Una sola mano, apoyada en algo.',
    fig: 'laterales'
  },
  pajaros: {
    name: 'Pájaros (hombro trasero)', sets: 3, reps: 15, repsLabel: '15', kg: 3, step: 0.5, isNew: true,
    unit: 'kg por mancuerna',
    tip: 'Sentada e inclinada sobre los muslos, abre los brazos como alas. Ayuda mucho a la postura.',
    steps: ['Siéntate en el borde del banco e inclina el tronco sobre los muslos.', 'Mancuernas colgando, codos un poco doblados.', 'Abre los brazos hacia los lados como si fueran alas.', 'Baja despacio.'],
    errors: ['Usar mucho peso y balancearte', 'Subir los hombros'],
    easy: 'Sin peso, o en la máquina de aperturas al revés.',
    fig: 'pajaros'
  },
  // Core
  plancha: { name: 'Plancha', sets: 3, reps: 30, repsLabel: '30 s', core: true, tip: 'Codos bajo los hombros y cuerpo recto. Aprieta abdomen y glúteo.', steps: ['Antebrazos en el suelo, codos bajo los hombros.', 'Cuerpo recto de cabeza a talones.', 'Aprieta abdomen y glúteo y respira normal.'], errors: ['Hundir la cadera', 'Subir mucho el culo'], easy: 'Con las rodillas apoyadas.', fig: 'plancha' },
  deadbug: { name: 'Dead bug', sets: 3, reps: 10, repsLabel: '10', core: true, tip: 'Zona lumbar pegada al suelo. Estira brazo y pierna contrarios, despacio.', steps: ['Boca arriba, brazos al techo y rodillas a 90°.', 'Pega la zona lumbar al suelo.', 'Estira a la vez un brazo hacia atrás y la pierna contraria.', 'Vuelve y cambia de lado.'], errors: ['Despegar la zona lumbar', 'Hacerlo rápido'], easy: 'Mueve solo las piernas.', fig: 'deadbug' },
  planchalat: { name: 'Plancha lateral', sets: 2, reps: 20, repsLabel: '20 s por lado', core: true, tip: 'Apoyada en el antebrazo, cadera arriba y cuerpo en línea.', steps: ['De lado, codo bajo el hombro.', 'Sube la cadera hasta dejar el cuerpo en línea.', 'Aguanta y cambia de lado.'], errors: ['Dejar caer la cadera'], easy: 'Con las rodillas apoyadas.', fig: 'planchalat' },
  puente: { name: 'Puente de glúteo', sets: 3, reps: 12, repsLabel: '12', core: true, tip: 'Boca arriba, rodillas dobladas. Sube la cadera apretando el glúteo, sin arquear la lumbar. Muy bueno para la zona lumbar y las rodillas.', steps: ['Boca arriba, rodillas dobladas y pies apoyados a la anchura de la cadera.', 'Aprieta el abdomen y sube la cadera apretando el glúteo.', 'Aguanta 2 s arriba y baja despacio.'], errors: ['Arquear la lumbar al subir', 'Empujar con las puntas'], easy: 'Menos recorrido.', fig: 'puente' },
  piernarecta: { name: 'Elevación de pierna recta', sets: 2, reps: 12, repsLabel: '12 por pierna', core: true, knee: true, tip: 'Fortalece el cuádriceps sin cargar la rodilla. Pierna estirada y muslo apretado al subir.', steps: ['Boca arriba, una rodilla doblada y la otra pierna estirada.', 'Aprieta el muslo de la pierna estirada (la rótula sube).', 'Sube la pierna estirada hasta la altura de la otra rodilla y baja despacio.'], errors: ['Doblar la rodilla al subir', 'Hacerlo con impulso'], easy: 'Menos repeticiones y más despacio.', fig: 'piernarecta' },
  pared: { name: 'Sentadilla isométrica en pared', sets: 3, reps: 30, repsLabel: '30 s', core: true, knee: true, tip: 'Espalda contra la pared y rodillas a unos 60–90°. Aguantar en estático suele ser amable con las rodillas: baja solo hasta donde no duela.', steps: ['Espalda apoyada en la pared y pies un paso por delante.', 'Baja hasta que las rodillas estén entre 60 y 90°, sin dolor.', 'Rodillas en línea con los pies. Aguanta respirando normal.'], errors: ['Bajar más de lo que tu rodilla tolera', 'Rodillas hacia dentro'], easy: 'Menos profundidad y menos tiempo.', fig: 'pared' },
  almeja: { name: 'Almeja con banda', sets: 2, reps: 15, repsLabel: '15 por lado', core: true, knee: true, tip: 'Tumbada de lado, abre la rodilla de arriba sin mover la cadera. Fortalece el glúteo medio, que ayuda a que la rodilla no se vaya hacia dentro.', steps: ['De lado, rodillas dobladas y pies juntos. Banda por encima de las rodillas.', 'Sin separar los pies, abre la rodilla de arriba.', 'Baja despacio. Que la cadera no ruede hacia atrás.'], errors: ['Girar la cadera hacia atrás', 'Hacerlo rápido'], easy: 'Sin banda.', fig: 'almeja' },
  birddog: { name: 'Bird dog', sets: 3, reps: 10, repsLabel: '10 por lado', core: true, tip: 'A cuatro patas, estira brazo y pierna contrarios sin mover la espalda.', steps: ['A cuatro patas, manos bajo hombros y rodillas bajo cadera.', 'Estira un brazo hacia delante y la pierna contraria hacia atrás.', 'Aguanta 2 s y cambia.'], errors: ['Girar la cadera', 'Arquear la espalda'], easy: 'Mueve solo la pierna.', fig: 'birddog' }
};

// Ejercicios alternativos (para cuando una máquina está ocupada)
Object.assign(EXERCISES, {
  rdl: { name: 'Peso muerto rumano', sets: 3, reps: 10, repsLabel: '10', kg: 8, step: 0.5, unit: 'kg por mancuerna', alt: true, tip: 'Cadera atrás, espalda recta y pesas pegadas a las piernas. Sube apretando glúteo.', steps: ['De pie con una mancuerna en cada mano.', 'Rodillas un poco flexionadas, lleva la cadera atrás bajando las pesas pegadas a las piernas.', 'Baja hasta notar estiramiento detrás del muslo y sube apretando el glúteo.'], errors: ['Redondear la espalda'], easy: 'Sin peso, tocando la pared con el glúteo.', fig: null },
  bulgara: { name: 'Sentadilla búlgara', sets: 3, reps: 10, repsLabel: '10 por pierna', kg: 0, step: 0.5, unit: 'kg por mancuerna', alt: true, tip: 'Pie de atrás en el banco. Baja con la pierna de delante inclinando un poco el tronco.', steps: ['Empeine del pie de atrás apoyado en un banco.', 'Baja recta con la pierna de delante.', 'Sube empujando con el talón de delante.'], errors: ['Pie de delante demasiado cerca del banco'], easy: 'Sin peso y menos recorrido.', fig: null },
  zancada: { name: 'Zancada atrás', sets: 3, reps: 10, repsLabel: '10 por pierna', kg: 0, step: 0.5, unit: 'kg por mancuerna', alt: true, tip: 'Da un paso atrás y baja controlando. Más amable con la rodilla que la zancada hacia delante.', steps: ['De pie, da un paso largo hacia atrás.', 'Baja hasta que la rodilla de atrás casi toque el suelo.', 'Vuelve empujando con la pierna de delante.'], errors: ['Rodilla de delante hacia dentro'], easy: 'Agarrada a algo para el equilibrio.', fig: null },
  prensa: { name: 'Prensa de piernas', sets: 3, reps: 12, repsLabel: '12', kg: 40, step: 2.5, unit: 'kg', alt: true, tip: 'Pies a la anchura de la cadera. Pies más altos en la plataforma = más glúteo.', steps: ['Espalda bien apoyada.', 'Baja controlando hasta unos 90°.', 'Empuja sin bloquear las rodillas.'], errors: ['Despegar la zona lumbar'], easy: 'Menos peso.', fig: null },
  abdbanda: { name: 'Abducción con banda de pie', sets: 3, reps: 15, repsLabel: '15 por pierna', kg: null, step: 0.5, unit: 'banda', alt: true, tip: 'Banda en los tobillos, lleva la pierna hacia el lado sin inclinarte.', steps: ['De pie, agarrada a algo.', 'Abre la pierna hacia el lado.', 'Vuelve despacio.'], errors: ['Inclinar el tronco'], easy: 'Sin banda.', fig: null },
  remomaq: { name: 'Remo en máquina', sets: 3, reps: 12, repsLabel: '12', kg: 20, step: 2.5, unit: 'kg', alt: true, tip: 'Pecho en el respaldo y tira juntando omóplatos.', steps: ['Pecho apoyado.', 'Tira llevando los codos atrás.', 'Vuelve controlando.'], errors: ['Subir los hombros'], easy: 'Menos peso.', fig: null },
  facepull: { name: 'Face pull en polea', sets: 3, reps: 15, repsLabel: '15', kg: 7.5, step: 1.25, unit: 'kg', alt: true, tip: 'Cuerda a la altura de la cara, tira abriendo los codos. Muy bueno para la postura.', steps: ['Polea a la altura de la cara con cuerda.', 'Tira hacia la cara separando las manos.', 'Vuelve despacio.'], errors: ['Tirar con la espalda baja'], easy: 'Menos peso.', fig: null }
});

// Calentamiento (movilidad suave antes de entrenar)
const WARMUP = {
  lower: ['3–5 min de bici o elíptica suave', '10 círculos de cadera por lado', '10 balanceos de pierna adelante-atrás por lado', '10 movilidad de tobillo: rodilla hacia la pared, sin levantar el talón', '10 puentes de glúteo lentos', '10 sentadillas sin peso, despacio y hasta donde no moleste la rodilla'],
  upper: ['10 círculos de brazos hacia delante y hacia atrás', '8 gato-vaca a cuatro patas (moviliza la lumbar)', '8 rotaciones de tronco a cuatro patas por lado', '15 aperturas con banda elástica', '10 elevaciones de brazos con palo o banda por encima de la cabeza']
};

// Entrenos. "short" = versión corta. Las series/reps se pueden sobrescribir por entreno.
const WORKOUTS = [
  { id: 'gluteo', warm: 'lower', name: 'Glúteo', cover: 'img/gluteo.jpg', min: 50, items: ['hip', 'stepup', 'patada', 'abductora', 'curl'], short: ['hip', 'stepup', 'abductora'] },
  { id: 'espalda', warm: 'upper', name: 'Espalda', cover: 'img/espalda.jpg', min: 40, items: ['jalon', 'remo', 'remouna', 'pullover'], short: ['jalon', 'remo', 'remouna'] },
  { id: 'cuadriceps', warm: 'lower', name: 'Cuádriceps', cover: 'img/cuadriceps.jpg', min: 40, items: ['hack', 'goblet', 'extension', 'aductora'], short: ['hack', 'extension', 'aductora'] },
  { id: 'hombro', warm: 'upper', name: 'Hombro', cover: 'img/hombro.jpg', min: 30, items: ['press', 'laterales', 'pajaros'], short: ['press', 'laterales'] },
  { id: 'pierna', warm: 'lower', name: 'Pierna completa', cover: 'img/pierna.jpg', min: 45, optional: true, items: ['hip', 'hack', 'stepup', 'curl'], short: ['hip', 'hack', 'stepup'], sets: { hip: 3, hack: 3 } },
  { id: 'esphom', warm: 'upper', name: 'Espalda + hombro', cover: 'img/espalda.jpg', min: 45, combo: true, items: ['jalon', 'remo', 'press', 'laterales'], short: ['jalon', 'remo', 'press', 'laterales'] }
];
const CORE_ITEMS = ['plancha', 'deadbug', 'birddog', 'puente', 'planchalat'];
const KNEE_ITEMS = ['piernarecta', 'pared', 'almeja'];
const CORE = { id: 'core', name: 'Core y rodillas', cover: 'img/core.jpg', min: 15, items: [...CORE_ITEMS, ...KNEE_ITEMS], short: [...CORE_ITEMS] };
const MAIN_ROTATION = ['gluteo', 'espalda', 'cuadriceps', 'hombro'];
const WEEK_GOAL = 4;

const MEAL_TYPES = ['Desayuno', 'Comida', 'Merienda', 'Cena', 'Otro'];
const COMPS = [
  { id: 'verdura', name: 'Verdura', color: '#5E8A4E' },
  { id: 'proteina', name: 'Proteína', color: '#7B1E2E' },
  { id: 'hidratos', name: 'Hidratos', color: '#D9A441' },
  { id: 'fruta', name: 'Fruta', color: '#E07A5F' },
  { id: 'grasa', name: 'Grasa saludable', color: '#8C7A5B' },
  { id: 'capricho', name: 'Capricho', color: '#B9A8C9' }
];
const PORTIONS = [
  { v: 10, name: 'Un poco' }, { v: 25, name: 'Un cuarto' }, { v: 50, name: 'La mitad' }, { v: 75, name: 'Casi todo' }
];

// ===== Monigotes (SVG, vista 160×100) =====
// b = cuerpo (polilíneas), e = material (líneas/rect), h = cabeza [x,y], a = flecha de movimiento [x1,y1,x2,y2]
const FIGS = {
  hip: { e: [['r', 18, 58, 34, 34], ['c', 92, 44, 9]], b: [[50, 58, 92, 50, 114, 56, 114, 90], [50, 58, 84, 52]], h: [42, 52], a: [92, 30, 92, 16] },
  stepup: { e: [['r', 78, 66, 44, 26]], b: [[92, 66, 84, 46, 74, 38, 66, 62, 60, 90], [74, 38, 80, 14], [80, 18, 78, 42]], h: [83, 7], a: [104, 50, 104, 34] },
  patada: { e: [['l', 30, 8, 30, 92], ['l', 30, 84, 122, 40]], b: [[34, 34, 50, 32, 82, 44], [82, 44, 82, 68, 82, 92], [82, 44, 102, 46, 122, 40]], h: [43, 27], a: [126, 56, 138, 38] },
  abductora: { e: [['r', 60, 52, 40, 8], ['l', 62, 20, 62, 54], ['r', 46, 58, 6, 12], ['r', 108, 58, 6, 12]], b: [[80, 22, 80, 52], [76, 52, 58, 62, 58, 90], [84, 52, 104, 62, 102, 90], [80, 28, 70, 50], [80, 28, 90, 50]], h: [80, 14], a: [44, 40, 30, 40, 116, 40, 130, 40] },
  curl: { e: [['r', 28, 60, 96, 8], ['c', 104, 34, 6]], b: [[44, 56, 90, 56, 112, 56, 104, 36], [44, 58, 34, 66]], h: [35, 51], a: [122, 52, 116, 30] },
  jalon: { e: [['l', 74, 2, 74, 30], ['l', 60, 30, 88, 30], ['r', 66, 64, 30, 6], ['c', 98, 58, 4]], b: [[80, 64, 102, 64, 102, 90], [80, 64, 78, 34], [78, 36, 70, 48, 66, 30], [78, 36, 86, 48, 84, 30]], h: [78, 24], a: [100, 18, 100, 34] },
  remo: { e: [['r', 46, 72, 40, 6], ['l', 72, 56, 136, 70], ['l', 104, 64, 104, 92]], b: [[60, 70, 82, 62, 100, 72], [60, 70, 62, 38], [62, 42, 48, 52, 72, 56]], h: [63, 29], a: [96, 40, 80, 40] },
  remouna: { e: [['r', 40, 58, 74, 6], ['r', 62, 46, 8, 6]], b: [[48, 40, 100, 42], [52, 40, 50, 58], [100, 42, 98, 58, 116, 58], [100, 42, 110, 66, 108, 92], [58, 40, 72, 30, 66, 48]], h: [40, 36], a: [80, 44, 80, 26] },
  pullover: { e: [['l', 132, 6, 132, 92], ['l', 132, 10, 112, 52], ['l', 106, 52, 118, 52]], b: [[70, 92, 72, 70, 68, 50], [68, 50, 84, 28], [84, 30, 112, 52]], h: [90, 21], a: [126, 30, 116, 66] },
  hack: { e: [['l', 56, 14, 98, 84], ['l', 96, 90, 134, 82]], b: [[66, 28, 86, 62], [86, 62, 108, 50, 114, 86], [68, 32, 80, 40]], h: [62, 20], a: [126, 60, 126, 42] },
  goblet: { e: [['p', 74, 92, 96, 92, 96, 86], ['r', 90, 36, 8, 12]], b: [[90, 88, 100, 70, 74, 64], [74, 64, 82, 34], [82, 38, 94, 46]], h: [84, 25], a: [118, 70, 118, 50] },
  extension: { e: [['r', 58, 58, 34, 6], ['l', 58, 60, 56, 22], ['c', 126, 52, 5]], b: [[70, 56, 64, 28], [70, 56, 96, 56, 124, 50], [64, 32, 74, 58]], h: [63, 19], a: [118, 76, 132, 60] },
  aductora: { e: [['r', 60, 52, 40, 8], ['l', 62, 20, 62, 54], ['r', 64, 60, 6, 12], ['r', 90, 60, 6, 12]], b: [[80, 22, 80, 52], [76, 52, 66, 62, 68, 90], [84, 52, 94, 62, 92, 90], [80, 28, 70, 50], [80, 28, 90, 50]], h: [80, 14], a: [30, 40, 46, 40, 130, 40, 114, 40] },
  press: { e: [['r', 56, 64, 44, 6], ['l', 64, 4, 82, 4]], b: [[74, 64, 96, 64, 98, 90], [74, 64, 72, 34], [72, 36, 80, 22, 73, 6]], h: [72, 25], a: [100, 26, 100, 8] },
  laterales: { e: [['l', 46, 24, 54, 24], ['l', 106, 24, 114, 24]], b: [[80, 22, 80, 56], [80, 56, 72, 90], [80, 56, 88, 90], [52, 26, 80, 28, 108, 26]], h: [80, 14], a: [40, 44, 40, 28, 120, 44, 120, 28] },
  pajaros: { e: [['r', 50, 64, 40, 6], ['l', 48, 30, 56, 30], ['l', 112, 30, 120, 30]], b: [[66, 62, 94, 62, 96, 90], [66, 62, 92, 46], [90, 46, 54, 30], [90, 46, 116, 30]], h: [100, 42], a: [34, 46, 40, 30, 134, 46, 128, 30] },
  plancha: { e: [['l', 14, 92, 146, 92]], b: [[40, 88, 40, 72, 132, 86], [40, 88, 58, 88]], h: [31, 69] },
  deadbug: { e: [['l', 14, 92, 146, 92]], b: [[50, 84, 92, 84], [50, 84, 22, 76], [52, 84, 54, 56], [92, 84, 92, 60, 112, 60], [92, 84, 113, 81, 134, 78]], h: [40, 82] },
  planchalat: { e: [['l', 14, 92, 146, 92]], b: [[132, 88, 89, 73, 46, 58], [46, 60, 44, 88, 60, 88], [62, 62, 84, 66]], h: [38, 52] },
  puente: { e: [['l', 14, 92, 146, 92]], b: [[40, 86, 84, 66, 108, 60, 116, 88], [40, 86, 64, 88]], h: [30, 84], a: [84, 50, 84, 36] },
  piernarecta: { e: [['l', 14, 92, 146, 92]], b: [[40, 86, 84, 86], [84, 86, 104, 62, 116, 88], [84, 86, 140, 64], [40, 86, 60, 90]], h: [30, 84], a: [146, 80, 146, 60] },
  pared: { e: [['l', 40, 6, 40, 92], ['l', 30, 92, 150, 92]], b: [[48, 40, 48, 66, 82, 66, 82, 90], [48, 44, 66, 56]], h: [49, 30] },
  almeja: { e: [['l', 14, 92, 146, 92], ['c', 104, 74, 7]], b: [[40, 82, 88, 84], [88, 84, 112, 76, 96, 88], [88, 84, 106, 58, 96, 86], [40, 82, 52, 90]], h: [30, 78], a: [124, 74, 120, 54] },
  birddog: { e: [['l', 10, 92, 150, 92]], b: [[50, 90, 50, 64, 94, 64, 94, 90], [50, 64, 20, 58], [94, 64, 134, 60]], h: [40, 58] }
};

function figSVG(key, cls) {
  const f = FIGS[key];
  if (!f) return '';
  const eq = (f.e || []).map(x => {
    const [t, ...p] = x;
    if (t === 'r') return `<rect x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]}" rx="3" fill="#E3E3DD"/>`;
    if (t === 'c') return `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="none" stroke="#CFCFC8" stroke-width="4"/>`;
    if (t === 'l') return `<line x1="${p[0]}" y1="${p[1]}" x2="${p[2]}" y2="${p[3]}" stroke="#CFCFC8" stroke-width="3" stroke-linecap="round"/>`;
    if (t === 'p') return `<polygon points="${p.join(',')}" fill="#E3E3DD"/>`;
    return '';
  }).join('');
  const body = f.b.map((pts, i) => `<polyline data-i="${i}" points="${pts.join(',')}" fill="none" stroke="#2A2A2A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const head = `<circle class="fh" cx="${f.h[0]}" cy="${f.h[1]}" r="6.5" fill="#2A2A2A"/>`;
  let arr = '';
  if (f.a) {
    for (let i = 0; i < f.a.length; i += 4) {
      const [x1, y1, x2, y2] = f.a.slice(i, i + 4);
      arr += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7B1E2E" stroke-width="3" stroke-linecap="round" marker-end="url(#ah)"/>`;
    }
  }
  return `<svg class="${cls || 'fig'}" data-fig="${key}" viewBox="0 0 160 100" role="img" aria-label="Postura del ejercicio"><defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#7B1E2E"/></marker></defs><line x1="6" y1="93" x2="154" y2="93" stroke="#ECECE8" stroke-width="2"/>${eq}${body}${head}${arr}</svg>`;
}

// Posturas finales para la animación
const FIG_END = {
  hip: { b: [[50, 58, 86, 76, 110, 60, 114, 90], [50, 58, 80, 70]], h: [42, 52] },
  stepup: { b: [[92, 66, 91, 49, 89, 32, 80, 50, 76, 66], [89, 32, 91, 12], [91, 16, 89, 36]], h: [92, 5] },
  patada: { b: [[34, 34, 50, 32, 82, 44], [82, 44, 82, 68, 82, 92], [82, 44, 90, 66, 92, 88]], h: [43, 27] },
  abductora: { b: [[80, 22, 80, 52], [76, 52, 70, 62, 72, 90], [84, 52, 90, 62, 88, 90], [80, 28, 70, 50], [80, 28, 90, 50]], h: [80, 14] },
  aductora: { b: [[80, 22, 80, 52], [76, 52, 56, 62, 58, 90], [84, 52, 104, 62, 102, 90], [80, 28, 70, 50], [80, 28, 90, 50]], h: [80, 14] },
  curl: { b: [[44, 56, 90, 56, 112, 56, 134, 56], [44, 58, 34, 66]], h: [35, 51] },
  jalon: { b: [[80, 64, 102, 64, 102, 90], [80, 64, 78, 34], [78, 36, 72, 20, 68, 6], [78, 36, 86, 20, 88, 6]], h: [78, 24] },
  remo: { b: [[60, 70, 82, 62, 100, 72], [60, 70, 68, 40], [68, 44, 84, 52, 98, 58]], h: [71, 31] },
  remouna: { b: [[48, 40, 100, 42], [52, 40, 50, 58], [100, 42, 98, 58, 116, 58], [100, 42, 110, 66, 108, 92], [58, 40, 58, 56, 58, 70]], h: [40, 36] },
  pullover: { b: [[70, 92, 72, 70, 68, 50], [68, 50, 84, 28], [84, 30, 94, 66]], h: [90, 21] },
  hack: { b: [[70, 20, 90, 52], [90, 52, 102, 70, 114, 86], [72, 24, 82, 32]], h: [66, 12] },
  goblet: { b: [[90, 88, 90, 64, 86, 42], [86, 42, 86, 14], [86, 18, 96, 26]], h: [86, 6] },
  extension: { b: [[70, 56, 64, 28], [70, 56, 96, 56, 98, 84], [64, 32, 74, 58]], h: [63, 19] },
  press: { b: [[74, 64, 96, 64, 98, 90], [74, 64, 72, 34], [72, 36, 84, 40, 82, 24]], h: [72, 25] },
  laterales: { b: [[80, 22, 80, 56], [80, 56, 72, 90], [80, 56, 88, 90], [74, 54, 80, 28, 86, 54]], h: [80, 14] },
  pajaros: { b: [[66, 62, 94, 62, 96, 90], [66, 62, 92, 46], [90, 46, 88, 70], [90, 46, 94, 70]], h: [100, 42] },
  deadbug: { b: [[50, 84, 92, 84], [50, 84, 54, 56], [52, 84, 22, 76], [92, 84, 113, 81, 134, 78], [92, 84, 92, 60, 112, 60]], h: [40, 82] },
  planchalat: { b: [[132, 88, 89, 84, 46, 60], [46, 60, 44, 88, 60, 88], [62, 64, 84, 74]], h: [38, 54] },
  birddog: { b: [[50, 90, 50, 64, 94, 64, 94, 90], [50, 64, 52, 88], [94, 64, 96, 88]], h: [40, 58] },
  puente: { b: [[40, 86, 80, 86, 104, 66, 116, 88], [40, 86, 64, 88]], h: [30, 84] },
  piernarecta: { b: [[40, 86, 84, 86], [84, 86, 104, 62, 116, 88], [84, 86, 142, 86], [40, 86, 60, 90]], h: [30, 84] },
  almeja: { b: [[40, 82, 88, 84], [88, 84, 112, 76, 96, 88], [88, 84, 110, 74, 96, 87], [40, 82, 52, 90]], h: [30, 78] }
};
