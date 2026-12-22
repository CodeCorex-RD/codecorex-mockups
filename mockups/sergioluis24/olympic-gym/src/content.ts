// Contenido de la página (docs/brief.md). Lo marcado [validar] sale de un dato ⚠️/❓ del brief
// y está en docs/propuesta.md, sección 7.

export interface Tramo { abre: number; cierra: number } // horas en 24 h, hora de Santo Domingo
export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = domingo

export const site = {
  name: 'Olympic Gym',
  title: 'Olympic Gym · Gimnasio en la Av. Las Carreras, Santiago',
  description:
    'Pesas, máquinas y cardio en la Av. Las Carreras 94, Santiago de los Caballeros. Abierto de lunes a viernes de 6:00 a. m. a 10:00 p. m. Escríbenos por WhatsApp.',
  // ⚠️ El teléfono está confirmado; que tenga WhatsApp, no. [validar]
  whatsapp: '18096124615',
  waMessage: 'Hola, quiero información para inscribirme en Olympic Gym.',
  phone: '(809) 612-4615',
  phoneHref: 'tel:+18096124615',
  address: 'Av. Las Carreras 94, Santiago de los Caballeros',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=19.4533549%2C-70.6987142',
  mapEmbed: 'https://www.openstreetmap.org/export/embed.html?bbox=-70.7027%2C19.4513%2C-70.6947%2C19.4553&layer=mapnik&marker=19.4533549%2C-70.6987142',

  nav: [
    { label: 'Por qué', href: '#por-que' },
    { label: 'Áreas', href: '#areas' },
    { label: 'Planes', href: '#planes' },
    { label: 'Horario', href: '#horario' },
    { label: 'Preguntas', href: '#preguntas' },
    { label: 'Visítanos', href: '#visitanos' },
  ],

  // ⚠️ Horario del bloque de contacto de UbícaloRD (16-12-2026). [validar]
  horario: {
    0: null,
    1: { abre: 6, cierra: 22 },
    2: { abre: 6, cierra: 22 },
    3: { abre: 6, cierra: 22 },
    4: { abre: 6, cierra: 22 },
    5: { abre: 6, cierra: 22 },
    6: { abre: 8, cierra: 12 },
  } satisfies Record<DiaSemana, Tramo | null>,

  hero: {
    eyebrow: 'Av. Las Carreras 94 · Santiago',
    title: 'Entrena en serio en el corazón de Santiago',
    subtitle:
      'Pesas, máquinas y cardio en la Av. Las Carreras, abierto de lunes a viernes de 6 de la mañana a 10 de la noche. Precio claro y sin complicaciones.',
    alt: 'Un joven hace una sentadilla con barra en la sala de pesas, con mancuernas y bancos al fondo y luz de ventana',
  },

  porQue: [
    { title: 'Te queda de camino', text: 'A pasos del centro de Santiago: entrenas antes o después del trabajo sin cruzar la ciudad.' },
    { title: 'Horario que se adapta', text: 'De 6 de la mañana a 10 de la noche entre semana, y los sábados por la mañana.' },
    { title: 'Equipo completo', text: 'Pesas libres, máquinas y cardio para cualquier rutina, empieces de cero o vengas entrenando. [validar]' },
    { title: 'Ambiente de barrio', text: 'Nadie te mira raro el primer día: aquí te enseñan y te saludan por tu nombre. [validar]' },
  ],

  areas: [
    { title: 'Pesas libres', text: 'Mancuernas, barras, discos y bancos para trabajar fuerza a tu ritmo.', key: 'pesas' },
    { title: 'Máquinas', text: 'Poleas y máquinas guiadas: la forma más segura de empezar. [validar]', key: 'maquinas' },
    { title: 'Cardio', text: 'Cintas y bicicletas para calentar, quemar o mejorar tu fondo. [validar]', key: 'cardio' },
  ],

  planes: [
    {
      id: 'mensual',
      name: 'Mensual',
      price: '[RD$ …]',
      period: 'al mes',
      nota: 'Para empezar sin compromiso largo.',
      features: ['Acceso a todas las áreas', 'Horario completo', 'Orientación el primer día [validar]'],
    },
    {
      id: 'trimestral',
      name: 'Trimestral',
      price: '[RD$ …]',
      period: 'por 3 meses',
      nota: 'Mejor precio por mes que el mensual.',
      features: ['Todo lo del plan mensual', 'Pagas una vez cada tres meses', '[Ventaja extra: validar]'],
    },
    {
      id: 'anual',
      name: 'Anual',
      price: '[RD$ …]',
      period: 'al año',
      nota: 'El que más ahorra.',
      features: ['Todo lo del plan mensual', 'El precio más bajo por mes', '[Ventaja extra: validar]'],
    },
  ],
  planesNota: 'Precios por confirmar con el gimnasio. ¿Inscripción, pase de día o plan estudiante? [validar]',

  pasos: [
    { title: 'Escríbenos', text: 'Por WhatsApp o llamando. Te contamos los planes y resolvemos tus dudas.' },
    { title: 'Ven a conocerlo', text: 'Pásate cuando quieras dentro del horario y mira el gimnasio por dentro.' },
    { title: 'Empieza', text: 'Arrancas con una rutina para tu nivel, aunque nunca hayas entrenado. [validar]' },
  ],

  faq: [
    { q: '¿Hay que pagar inscripción?', a: 'Pagas tu plan y empiezas el mismo día. [validar si hay inscripción y su precio]' },
    { q: '¿Puedo pagar un solo día?', a: 'Escríbenos y te decimos si hay pase de día y cuánto cuesta. [validar]' },
    { q: '¿Hay alguien que me oriente si soy principiante?', a: 'Sí: el primer día te enseñamos cómo usar las máquinas y te damos una rutina para tu nivel. [validar entrenador de piso o personal]' },
    { q: '¿Abren los domingos?', a: 'Los domingos descansamos. Los sábados abrimos de 8 de la mañana a 12 del mediodía. [validar horario]' },
    { q: '¿Dónde me estaciono?', a: 'Estamos en la Av. Las Carreras 94. [validar parqueo y referencia para llegar]' },
    { q: '¿Cómo puedo pagar?', a: '[Efectivo, tarjeta o transferencia: validar]' },
  ],

  cierre: {
    title: 'Tu primera rutina empieza con un mensaje',
    text: 'Escríbenos, ven a conocer el gimnasio y empieza cuando quieras dentro del horario.',
  },
} as const

export type Site = typeof site
