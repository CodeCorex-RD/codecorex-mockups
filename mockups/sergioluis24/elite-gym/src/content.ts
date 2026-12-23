// Contenido de la página (docs/brief.md). Lo marcado [validar] sale de un dato ⚠️/❓ del brief
// y está en docs/propuesta.md, sección 7.

export interface Tramo { abre: number; cierra: number } // horas en 24 h, hora de Santo Domingo
export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = domingo

export const site = {
  name: 'Elite Gym',
  // El teléfono está confirmado en directorios; que tenga WhatsApp, no (propuesta, sección 7).
  whatsapp: '18094444633',
  waMessage: 'Hola, quiero información para entrenar en Elite Gym.',
  phone: '(809) 444-4633',
  phoneHref: 'tel:+18094444633',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=19.4542475%2C-70.7026324',

  // El menú lateral es el indicador de planta: se baja del nivel 2 a la calle.
  plantas: [
    { nombre: 'Nivel 2', links: [{ label: 'La técnica', href: '#tecnica' }, { label: 'El local', href: '#local' }] },
    { nombre: 'Nivel 1', links: [{ label: 'Cómo empezar', href: '#empezar' }, { label: 'Planes', href: '#planes' }, { label: 'Preguntas', href: '#preguntas' }] },
    { nombre: 'Calle', links: [{ label: 'San Luis 62', href: '#calle' }] },
  ],

  horario: {
    0: null,
    1: { abre: 6, cierra: 22 },
    2: { abre: 6, cierra: 22 },
    3: { abre: 6, cierra: 22 },
    4: { abre: 6, cierra: 22 },
    5: { abre: 6, cierra: 22 },
    6: { abre: 8, cierra: 15 },
  } satisfies Record<DiaSemana, Tramo | null>,

  hero: {
    title: 'Primero la técnica, después el peso',
    subtitle: 'Dos niveles de máquinas y pesas en la calle San Luis, en el centro de Santiago, con duchas para seguir tu día.',
  },

  tecnica: {
    title: 'Entrenar bien también se aprende',
    intro: 'Levantar más no sirve si el movimiento está mal hecho. Aquí el orden es otro.',
    ideas: [
      { title: 'El movimiento manda', text: 'Haces cada ejercicio como es y, cuando te sale igual todas las veces, subes el peso.' },
      { title: 'Menos riesgo de lesión', text: 'Entrenar correctamente ayuda a que un mal gesto no te deje semanas parado.' },
      { title: 'Salud y figura', text: 'Verte mejor y sentirte mejor van juntos. No tienes que elegir.' },
    ],
  },

  local: {
    title: 'Dos niveles para entrenar',
    intro: 'Elige una planta y mira qué hay antes de venir.',
    niveles: [
      { id: 2, nombre: 'Nivel 2', titulo: 'Pesas y bancos', items: ['Barras y discos', 'Mancuernas', 'Bancos'], nota: 'Reparto por nivel: [validar]' },
      { id: 1, nombre: 'Nivel 1', titulo: 'Máquinas y poleas', items: ['Máquinas de placas', 'Poleas', 'Piso de goma'], nota: 'Reparto por nivel: [validar]' },
    ],
  },

  dia: {
    title: 'Entrena, dúchate y sigue tu día',
    text: 'Hay dos baños con ducha, así que del gimnasio puedes salir directo al trabajo, a clase o a donde te esperen.',
    franjas: [
      { cuando: 'Antes del trabajo', hora: 'Desde las 6:00 a. m.' },
      { cuando: 'Al mediodía', hora: 'Horario corrido' },
      { cuando: 'Al salir', hora: 'Hasta las 10:00 p. m.' },
      { cuando: 'El sábado', hora: '8:00 a. m. – 3:00 p. m.' },
    ],
  },

  empezar: {
    title: '¿Desde dónde empiezas?',
    casos: [
      { q: 'Nunca he entrenado', a: 'Empieza con pocos ejercicios y poco peso, hasta dominar el movimiento. Escríbenos que es tu primera vez y te contamos cómo sería tu primer día. [validar si hay entrenador de piso]' },
      { q: 'Vuelvo después de una pausa', a: 'No retomes con el peso que dejaste: baja, recupera la técnica y sube poco a poco. Si paraste por una lesión, consulta antes con tu médico.' },
      { q: 'Ya tengo mi rutina', a: 'Tienes máquinas, poleas, barras y mancuernas en dos niveles. Pregúntanos a qué hora hay más espacio para entrenar a tu ritmo. [validar horas pico]' },
    ],
  },

  planes: {
    title: 'Planes',
    intro: 'Elige uno y pídenos los detalles por WhatsApp.',
    items: [
      { name: 'Pase de día', text: 'Para probar el local o entrenar de paso. [validar]', price: '[RD$ …]' },
      { name: 'Mensual', text: 'Los dos niveles y las duchas, en todo el horario. [validar]', price: '[RD$ …]' },
      { name: 'Trimestral', text: 'Tres meses en un solo pago. [validar]', price: '[RD$ …]' },
    ],
    nota: 'Tipos de plan, precios e inscripción por confirmar con el gimnasio. [validar]',
  },

  faq: [
    { q: '¿Puedo ducharme después de entrenar?', a: 'Sí, hay dos baños con ducha. Trae tu toalla y tus artículos de aseo. [validar]' },
    { q: '¿Abren los fines de semana?', a: 'El sábado abrimos de 8:00 a. m. a 3:00 p. m. El domingo cerramos.' },
    { q: '¿Cobran inscripción?', a: '[Inscripción y precio: validar]' },
    { q: '¿Cómo puedo pagar?', a: '[Efectivo, tarjeta o transferencia: validar]' },
    { q: '¿Dónde me estaciono?', a: 'Estamos en la calle San Luis 62, en el centro. [validar parqueo y referencia]' },
  ],

  calle: { title: 'San Luis 62', text: 'Centro de Santiago de los Caballeros. Pasa, mira los dos niveles y decide.' },
} as const
