// Textos de la página (docs/brief.md §8). Trato de usted [validar con el cliente].
// Lo marcado con [validar] es un supuesto visible: está en docs/propuesta.md §7.

const maps = 'https://www.google.com/maps/search/?api=1&query=Plaza+Corominas+Calle+Restauraci%C3%B3n+57+Santiago+de+los+Caballeros'

export const site = {
  name: 'Consultorio Dental Dr. Santiago Pichardo',
  // ⚠️ Número del botón flotante del sitio actual (= teléfono fijo): confirmar que tiene WhatsApp
  whatsapp: '18095823934',
  whatsappDisplay: '809-582-3934',
  waMessage: 'Hola, Dr. Pichardo. Me gustaría agendar una evaluación.',
  phone: '809-582-3934',
  email: 'santiagoepichardo@hotmail.com',
  facebook: 'https://www.facebook.com/ConsultoriodentalDr.Pichardo',
  maps,
  cta: 'Escribir por WhatsApp',

  nav: [
    { label: 'El doctor', href: '#doctor' },
    { label: 'Tratamientos', href: '#tratamientos' },
    { label: 'Caso real', href: '#caso' },
    { label: 'Primera visita', href: '#visita' },
    { label: 'Ubicación', href: '#ubicacion' },
    { label: 'Preguntas', href: '#preguntas' },
  ],

  hero: {
    kicker: 'Implantes y odontología estética en Santiago',
    title: 'Su sonrisa, en manos del mismo doctor',
    titleEm: 'de principio a fin.',
    subtitle:
      'El Dr. Santiago Pichardo lleva dos décadas dedicado a implantes y odontología estética. Le recibe en la Plaza Corominas, suite 104.',
    secondary: 'Llamar al 809-582-3934',
    trust: 'Recomendado por el 100 % de sus pacientes en Facebook',
    alt: 'El Dr. Santiago Pichardo sonríe con su uniforme negro del consultorio, con el logo del diente bordado.',
  },

  doctor: {
    kicker: 'Consulta de autor',
    title: 'Le atiende el Dr. Santiago Pichardo',
    paragraphs: [
      'Desde la primera evaluación hasta el último control, su caso lo lleva él. No pasa de un especialista a otro ni tiene que contar su historia dos veces.',
      'Su práctica se centra en lo que más confianza exige: implantes, prótesis y rehabilitación de la boca completa, y el trabajo estético que hace que una corona o una carilla se vea natural.',
    ],
    facts: [
      { value: 'Dos décadas', label: 'de práctica en Santiago' },
      { value: '9 tratamientos', label: 'de la limpieza al implante' },
      { value: 'Un solo doctor', label: 'en cada cita de su tratamiento' },
    ],
    formacion: '[validar: universidad, especialidades y año de inicio]',
    firma: 'Santiago Pichardo',
    firmaRol: 'Odontólogo · Implantes y estética dental',
    photoAlt: 'El Dr. Pichardo, con mascarilla y guantes, revisa la boca de un paciente en el sillón del consultorio.',
    firmaAlt: 'Retrato en blanco y negro del Dr. Santiago Pichardo.',
  },

  servicios: {
    kicker: 'Tratamientos',
    title: 'Nueve tratamientos, un mismo criterio',
    intro: 'Antes de empezar le explicamos qué necesita, qué opciones tiene y cuánto cuesta cada una.',
    grupos: [
      {
        title: 'Implantes y rehabilitación',
        items: [
          { name: 'Implantes dentales', text: 'Reponemos la pieza que falta con una raíz de titanio y una corona fija, sin tocar los dientes vecinos.' },
          { name: 'Prótesis dentales', text: 'Coronas, puentes y prótesis fijas o removibles, ajustadas a su mordida para comer y hablar con seguridad.' },
          { name: 'Rehabilitación bucal', text: 'Un plan por etapas cuando faltan varias piezas o la mordida está desgastada, con el resultado final definido desde el principio.' },
        ],
      },
      {
        title: 'Estética dental',
        items: [
          { name: 'Diseño de sonrisa', text: 'Planificamos color, forma y proporción antes de tocar un diente, para que el resultado se vea natural.' },
          { name: 'Odontología estética', text: 'Carillas, blanqueamiento y contornos que corrigen manchas, desgastes o espacios.' },
          { name: 'Restauraciones en resina', text: 'Reparamos caries y fracturas con resina del mismo tono que su diente: no se nota dónde estuvo el arreglo.' },
        ],
      },
      {
        title: 'Cirugía y tratamientos generales',
        items: [
          { name: 'Cirugía de terceros molares', text: 'Extracción de muelas del juicio en el consultorio, con anestesia local y los cuidados posteriores explicados.' },
          { name: 'Endodoncia', text: 'Tratamiento de conducto para salvar un diente con la pulpa dañada en lugar de extraerlo.' },
          { name: 'Profilaxis dental', text: 'Limpieza profunda y revisión: la cita que evita la mayoría de los tratamientos de arriba.' },
        ],
      },
    ],
  },

  caso: {
    kicker: 'Un caso real',
    title: 'Antes y después, sin retoques',
    intro: 'Dientes anteriores con espacios y piezas desgastadas, rehabilitados para devolver una sonrisa completa y natural.',
    label: 'Rehabilitación de los dientes anteriores',
    note: 'Caso tratado por el Dr. Pichardo [validar: permiso del paciente]. Deslice el control para comparar.',
    antesAlt: 'Antes: dientes anteriores separados, con piezas pequeñas y desgastadas.',
    despuesAlt: 'Después: los mismos dientes con forma, tamaño y color uniformes, sin espacios.',
  },

  visita: {
    kicker: 'Su primera visita',
    title: 'Tres pasos, sin sorpresas',
    steps: [
      { title: 'Escríbanos', text: 'Por WhatsApp o por teléfono. Cuéntenos qué le preocupa y le damos cita.' },
      { title: 'Le evaluamos', text: 'Revisión y radiografía con el Dr. Pichardo. Le explica lo que ve y las opciones que tiene.' },
      { title: 'Su plan, con presupuesto', text: 'Sabe el costo de cada etapa antes de empezar. Usted decide sin compromiso.' },
    ],
  },

  opiniones: {
    kicker: 'Opiniones',
    title: 'Lo que dicen sus pacientes',
    intro: 'Solo mostramos valoraciones que usted puede comprobar.',
    facebook: { value: '100 %', label: 'de recomendación en Facebook', detail: '5 reseñas de pacientes', cta: 'Ver las reseñas en Facebook' },
    google: { value: '[validar]', label: 'nota en Google', detail: 'Pendiente de confirmar la nota y el número de reseñas' },
  },

  ubicacion: {
    kicker: 'Dónde estamos',
    title: 'En la Plaza Corominas, primer nivel',
    address: ['Calle Restauración 57', 'Plaza Corominas, primer nivel, suite 104', 'Santiago de los Caballeros 51000'],
    horario: [
      { dias: 'Lunes a jueves', horas: '8:45 a.m. – 6:00 p.m. [validar]' },
      { dias: 'Viernes a domingo', horas: '[validar]' },
    ],
    mapsLabel: 'Cómo llegar en Google Maps',
    seguros: {
      title: 'Seguros dentales',
      text: 'Trabajamos con los seguros dentales. Díganos cuál tiene y le confirmamos la cobertura antes de la cita.',
      lista: '[validar: lista de seguros]',
    },
  },

  faq: {
    kicker: 'Preguntas frecuentes',
    title: 'Antes de pedir cita',
    list: [
      { q: '¿Cuánto cuesta un implante?', a: 'Depende de su caso: si hace falta injerto de hueso, cuántas piezas y qué tipo de corona. Tras la evaluación le damos un presupuesto cerrado. [validar si se publican precios]' },
      { q: '¿Me atiende siempre el Dr. Pichardo?', a: 'Sí. La evaluación, el tratamiento y los controles los hace él. Es la forma de trabajar del consultorio.' },
      { q: '¿Aceptan mi seguro?', a: 'Trabajamos con seguros dentales. Escríbanos el nombre de su seguro y le confirmamos la cobertura antes de la cita. [validar lista]' },
      { q: '¿Duele la extracción de una muela del juicio?', a: 'Se hace con anestesia local, así que durante la cirugía no siente dolor. Después le explicamos los cuidados de los primeros días.' },
      { q: '¿Cuánto dura un tratamiento con implantes?', a: 'Entre la colocación del implante y la corona definitiva suelen pasar unos meses, mientras el hueso se integra. En la evaluación le damos el calendario de su caso.' },
      { q: '¿Dónde están?', a: 'En la Plaza Corominas, Calle Restauración 57, primer nivel, suite 104, en Santiago de los Caballeros.' },
    ],
  },

  final: {
    title: 'Hablemos de su sonrisa',
    text: 'Escríbale hoy y reciba cita para su evaluación con el Dr. Pichardo.',
  },

  footer: {
    about: 'Consultorio de autor dedicado a implantes, rehabilitación y odontología estética en Santiago de los Caballeros.',
    legal: 'Maqueta de propuesta preparada por CodeCorex.',
  },
} as const
