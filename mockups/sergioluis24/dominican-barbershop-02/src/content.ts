// Contenido de la página (docs/brief.md). Lo marcado [validar] sale de un dato ⚠️/❓ del brief
// y está en docs/propuesta.md, sección 7.

export const site = {
  name: 'Dominican Barbershop02',
  title: 'Dominican Barbershop02 · Barbería en la autopista Duarte, Santiago',
  // Canal confirmado: Instagram. El WhatsApp no está publicado (❓): la reserva va por mensaje directo de Instagram.
  instagram: 'https://www.instagram.com/dominican_barbershop02/',
  instagramDm: 'https://ig.me/m/dominican_barbershop02',
  instagramHandle: '@dominican_barbershop02',
  address: 'Marginal sur, autopista Duarte #10, al lado de Torre Real 2, dentro de RR Auto Detailing',
  ciudad: 'Santiago [validar sector]',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=RR%20Auto%20Detailing%20autopista%20Duarte%20Santiago',
  horario: '[Horario de la barbería: validar]',

  nav: [
    { label: 'Servicios', href: '#servicios' },
    { label: 'El combo', href: '#combo' },
    { label: 'Barberos', href: '#barberos' },
    { label: 'Cortes', href: '#cortes' },
    { label: 'Preguntas', href: '#preguntas' },
    { label: 'Reserva', href: '#reserva' },
  ],

  hero: {
    eyebrow: 'Autopista Duarte · Santiago',
    title: 'Fades limpios y barba a navaja en la autopista Duarte',
    subtitle:
      'Barberos con oficio desde 1996, dentro de RR Auto Detailing. Te cortas mientras te dejan el carro brillando, y en el lounge hay comida y bebidas.',
  },

  especialidades: ['Fade bajo', 'Fade medio', 'Fade alto', 'Barba a navaja', 'Rizos con forma', 'Diseños', 'Corte clásico', 'Toalla caliente'],

  servicios: [
    { title: 'Corte clásico', text: 'Tijera y máquina, con terminación a navaja.', price: '[RD$ …]' },
    { title: 'Fade / degradado', text: 'Bajo, medio o alto: el que pidas, limpio de arriba abajo.', price: '[RD$ …]' },
    { title: 'Barba', text: 'Perfilado con navaja y toalla caliente. [validar toalla]', price: '[RD$ …]' },
    { title: 'Corte + barba', text: 'El servicio completo, en una sola silla.', price: '[RD$ …]' },
    { title: 'Rizos', text: 'Forma y definición para pelo rizado.', price: '[RD$ …]' },
  ],
  serviciosNota: 'Precios por confirmar con la barbería. [validar]',

  combo: [
    { lugar: 'RR Auto Detailing', title: 'Deja el carro', text: 'Lavado, detallado completo o cerámica mientras esperas.' },
    { lugar: 'Dominican Barbershop02', title: 'Siéntate en el sillón', text: 'Tu fade, tu barba o los dos, con el barbero que pidas.' },
    { lugar: 'Taste Factory Lounge', title: 'Come algo', text: 'Comida y bebidas en el lounge mientras terminan tu carro.' },
  ],

  barberos: [
    {
      name: 'Dr Finest',
      role: 'Barbero desde 1996, con escuela de Nueva York',
      note: 'Especialidad: [validar]',
      instagram: 'https://www.instagram.com/hanle_drfinest/',
      handle: '@hanle_drfinest',
    },
    {
      name: 'Kola',
      role: 'Hairstylez · [años de oficio: validar]',
      note: 'Especialidad: [validar]',
      instagram: 'https://www.instagram.com/kolahairstylez2/',
      handle: '@kolahairstylez2',
    },
  ],

  faq: [
    { q: '¿Tengo que reservar?', a: 'Puedes llegar sin cita, pero si escribes antes te guardamos el turno con el barbero que prefieras. [validar política]' },
    { q: '¿Cuánto tarda un corte?', a: 'Entre 30 y 45 minutos según el servicio; el corte con barba toma un poco más. [validar tiempos]' },
    { q: '¿Dónde me estaciono?', a: 'Dentro de RR Auto Detailing, entrando por la marginal sur de la autopista Duarte, al lado de Torre Real 2. [validar parqueo]' },
    { q: '¿Cómo puedo pagar?', a: '[Efectivo, tarjeta o transferencia: validar]' },
    { q: '¿Cortan a niños?', a: '[Validar si cortan a niños y desde qué edad]' },
  ],

  reserva: {
    title: 'Tu próximo corte empieza con un mensaje',
    text: 'Dinos qué quieres y con quién. Te armamos el mensaje para que solo tengas que enviarlo.',
  },
} as const
