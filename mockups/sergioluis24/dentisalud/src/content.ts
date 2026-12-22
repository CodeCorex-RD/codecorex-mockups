// Contenido de la landing de Dentisalud. Fuente: docs/brief.md (2026-12-06).
// Lo que el brief marca ⚠️ o ❓ queda con un marcador visible [validar …] y se lista
// en el resumen final para confirmarlo con la clínica.
// En los títulos, *palabra* lleva el subrayado-sonrisa (rasgo de brand.md).

// Fotos libres de Unsplash (skill fotos-libres): enlazadas directo a images.unsplash.com,
// descarga registrada con unsplash_track_download y crédito visible bajo cada foto.
export const fotosLibres = {
  consulta: {
    raw: 'https://images.unsplash.com/photo-1777331903190-341a3dd0441b?ixlib=rb-4.1.0',
    alt: 'Dentista conversando con una paciente sentada en el sillón, en un consultorio luminoso',
    width: 3648,
    height: 2736,
    photographer: 'Harold Hisona',
    profileUrl: 'https://unsplash.com/@harold_angus?utm_source=claude&utm_medium=referral',
  },
  revision: {
    raw: 'https://images.unsplash.com/photo-1663755489920-5e09f66d011a?ixlib=rb-4.1.0',
    alt: 'Paciente sonriendo, relajado en el sillón, mientras una odontóloga le revisa los dientes',
    width: 5455,
    height: 3637,
    photographer: 'D Dental Office',
    profileUrl: 'https://unsplash.com/@ddentalof1?utm_source=claude&utm_medium=referral',
  },
  sala: {
    raw: 'https://images.unsplash.com/photo-1629909614456-6b1c5c94cecc?ixlib=rb-4.1.0',
    alt: 'Sala de espera de una clínica dental con sofás turquesa, plantas y paneles de madera',
    width: 5178,
    height: 3360,
    photographer: 'Benyamin Bohlouli',
    profileUrl: 'https://unsplash.com/@benyamin_bohlouli?utm_source=claude&utm_medium=referral',
  },
}

const whatsapp = '18492206500' // ⚠️ número del botón flotante del sitio actual: validar que lo atiende recepción
const waMessage = 'Hola, quisiera agendar una cita en Dentisalud.'

export const site = {
  name: 'Dentisalud',
  whatsapp,
  waMessage,
  phone: '(809) 226-3494', // ✅ el bloque del mapa del sitio dice 226-3493: validar
  phoneAlt: '(829) 724-3494',
  email: 'info@dentisalud.com.do',
  address: 'Calle Sánchez No. 78, Santiago de los Caballeros',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dentisalud%2C+Calle+S%C3%A1nchez+78%2C+Santiago+de+los+Caballeros',
  instagram: 'https://www.instagram.com/dentisaludsantiago/',
  hours: ['Lunes a viernes: 8:00 a 18:00', 'Sábados: 8:00 a 12:00', 'Domingos: cerrado'],

  nav: [
    { label: 'Tratamientos', href: '#tratamientos' },
    { label: 'Precios', href: '#precios' },
    { label: 'Equipo', href: '#equipo' },
    { label: 'Preguntas', href: '#preguntas' },
    { label: 'Contacto', href: '#contacto' },
  ],
  ctaLabel: 'Escríbanos por WhatsApp',

  hero: {
    eyebrow: 'Clínica dental en Santiago de los Caballeros',
    title: 'Su dentista de confianza en Santiago, para toda la *familia*',
    subtitle: 'Siete especialistas en Calle Sánchez, aceptamos 17 seguros ARS y atendemos también los sábados.',
    chips: ['4.8 ★ en Google · 182 reseñas', '17 seguros ARS', 'Sábados de 8:00 a 12:00'],
    alt: 'La Dra. Nathalie Rodríguez y la Dra. Dinarda Vargas, de brazos cruzados y sonriendo, con su bata de Dentisalud',
  },

  stats: [
    { value: '4.8 ★', label: '182 reseñas en Google' },
    { value: '7', label: 'odontólogas especialistas' },
    { value: '17', label: 'seguros ARS aceptados' },
    { value: '1994', label: 'la Dra. Vargas ejerce desde' },
  ],

  services: {
    eyebrow: 'Tratamientos',
    title: 'Todo lo que su *sonrisa* necesita, en un solo lugar',
    intro: 'Desde la revisión de rutina hasta los implantes, con el especialista adecuado para cada caso.',
    items: [
      { key: 'estetica', title: 'Estética dental', text: 'Blanqueamiento en una sola sesión, carillas y diseño de sonrisa.', alt: 'Paciente con gafas protectoras durante un blanqueamiento con lámpara de luz azul' },
      { key: 'ortodoncia', title: 'Ortodoncia', text: 'Brackets metálicos, cerámicos o alineadores, con pagos mensuales.', alt: 'Sonrisa con brackets y ligas rosadas' },
      { key: 'protesis', title: 'Implantes y prótesis', text: 'Vuelva a comer y sonreír con dientes fijos. Cirugía e implantes en la misma clínica.', alt: 'Modelo de prótesis dental completa sobre una cuadrícula' },
      { key: 'ninos', title: 'Familia y niños', text: 'Revisiones, limpiezas y odontopediatría para los más pequeños.', alt: 'Odontóloga de Dentisalud revisando la boca de una niña' },
      { key: 'general', title: 'Dolor y urgencias', text: 'Endodoncia y extracciones cuando más lo necesita, con radiografía panorámica en la clínica.', alt: 'Odontóloga con mascarilla y gafas atendiendo a un paciente' },
    ],
  },

  pricing: {
    eyebrow: 'Precios orientativos',
    title: 'Precios claros, sin *sorpresas*',
    intro: 'Lo que más nos preguntan, a la vista. El costo final se define en su evaluación.',
    plans: [
      { name: 'Implante dental', price: 'RD$25,000', features: ['Con seguro · RD$30,000 sin seguro', 'Requiere evaluación y tomografía'] },
      { name: 'Corona', price: 'RD$25,000', features: ['Con seguro · RD$30,000 sin seguro'] },
      { name: 'Blanqueamiento en consultorio', price: 'RD$12,000', features: ['Una sola sesión (sistema Philips Zoom)', 'No lo cubre el seguro'] },
      { name: 'Ortodoncia', price: 'RD$2,500', period: '/ mes', features: ['Consulta RD$1,500', 'Brackets arriba y abajo RD$6,950 cada arcada'] },
    ],
    note: '[validar vigencia] Precios publicados por la clínica en 2021. Pendientes de confirmar para 2026.',
    insurers: [
      'Primera ARS', 'ARS Humano', 'MetaSalud', 'ARS Yunen', 'ARS Reservas', 'ARS Semunased', 'ARS SIMAG', 'ARS ASEMAP', 'ARS Universal',
      'APS', 'ARS Renacer', 'Asistanet', 'La Monumental de Seguros', 'ARS CMD', 'ARS Plan Salud Banco Central', 'Mapfre Salud ARS', 'ARS GMA',
    ],
    insurersNote: '[validar lista] Lista del sitio actual.',
  },

  steps: {
    eyebrow: 'Cómo funciona',
    title: 'Su cita en tres *pasos*',
    items: [
      { title: 'Escríbanos', text: 'Cuéntenos qué le pasa por WhatsApp o por teléfono y le damos cita.' },
      { title: 'Le evaluamos', text: 'Revisión y radiografía panorámica en la misma clínica.' },
      { title: 'Su plan', text: 'Precio cerrado y lo que cubre su seguro, antes de empezar.' },
    ],
  },

  team: {
    eyebrow: 'Equipo',
    title: 'Siete especialistas, una misma *clínica*',
    intro: 'Encabezadas por la Dra. Dinarda Vargas, odontóloga desde 1994.',
    // Equipo completo del sitio actual (✅ escritorio-home.png). Fotos del cliente, permiso pendiente.
    // Cargo y frase de cada doctora: texto original de su ficha en el sitio actual, a pedido del equipo
    // (solo se limpiaron las comillas mal codificadas).
    members: [
      { key: 'dinarda', name: 'Dra. Dinarda Vargas', title: 'Fundadora y directora clínica', role: 'Odontóloga', since: 'Odontóloga desde 1994', quote: 'Porque una sonrisa saludable es nuestra mayor satisfacción.', alt: 'Retrato de la Dra. Dinarda Vargas sonriendo, con bata blanca' },
      { key: 'nathalie', name: 'Dra. Nathalie Rodríguez', title: 'CEO', role: 'Odontóloga · Magíster en Prostodoncia e Implantología Oral', since: 'Odontóloga desde 2012', quote: 'Lo que más me gusta de la odontología es devolver sonrisas.', alt: 'Retrato de la Dra. Nathalie Rodríguez sonriendo, de brazos cruzados' },
      { key: 'massiel', name: 'Dra. Massiel Rodríguez Quezada', role: 'Odontóloga · Especialista en Endodoncia', quote: 'Lo que más me gusta es ver el cambio que se puede lograr en los pacientes, tanto físico como psicológicamente.', alt: 'Retrato de la Dra. Massiel Rodríguez Quezada sonriendo, con bata de Dentisalud' },
      { key: 'liliana', name: 'Dra. Liliana Díaz Weber', role: 'Estomatóloga', quote: 'Lo que más me gusta de la odontología es la satisfacción de los pacientes luego de ver su sonrisa.', alt: 'Retrato de la Dra. Liliana Díaz Weber sonriendo, con bata de Dentisalud' },
      { key: 'any', name: 'Dra. Any Villalona Rodríguez', role: 'Odontóloga · Especialista en Cirugía Bucomaxilofacial', quote: 'Lo que más me apasiona es poder contribuir a devolverles a los pacientes su salud y su sonrisa.', alt: 'Retrato de la Dra. Any Villalona Rodríguez de brazos cruzados, con bata de Dentisalud' },
      { key: 'elmis', name: 'Dra. Elmis López de Santelises', role: 'Odontología general', quote: 'Me apasiona devolver salud en una sonrisa, la confianza que los pacientes me otorgan y la satisfacción ganada en poder ayudar.', alt: 'Retrato de la Dra. Elmis López de Santelises de brazos cruzados, con bata de Dentisalud' },
      { key: 'johanna', name: 'Dra. Johanna Mendoza Castillo', role: 'Odontología general', quote: 'Lo que más me apasiona de mi profesión es contribuir a brindar sonrisas hermosas.', alt: 'Retrato de la Dra. Johanna Mendoza Castillo de brazos cruzados, con bata de Dentisalud' },
    ],
    note: '[validar] Equipo publicado en el sitio actual: confirmar que sigue vigente.',
  },

  testimonials: {
    eyebrow: 'Testimonios',
    title: 'Lo que dicen nuestros *pacientes*',
    items: [
      { quote: 'Desde la recepción hasta la especialista, todo el equipo estuvo pendiente de que me sintiera cómoda. Me hicieron sentir como en casa.', author: 'Yafreisy J.', source: 'Testimonio del sitio actual, resumido · validar' },
      { quote: 'La elegí por el trato: profesionales que de verdad se preocupan, buena tecnología y un ambiente familiar. Mi hijo y yo nos atendemos aquí.', author: 'Laura F.', source: 'Testimonio del sitio actual, resumido · validar' },
      { quote: 'Combinan ciencia, técnica y cariño para que uno salga con una sonrisa sana. De los mejores profesionales que me han atendido.', author: 'Williams T.', source: 'Testimonio del sitio actual, resumido · validar' },
    ],
  },

  faq: {
    title: 'Preguntas *frecuentes*',
    items: [
      { q: '¿Mi seguro cubre el tratamiento?', a: 'Trabajamos con 17 ARS. La cobertura depende de su plan y del tratamiento: las revisiones y limpiezas suelen estar cubiertas y los tratamientos estéticos, como el blanqueamiento, no. Envíenos su carnet por WhatsApp y le decimos qué le cubre antes de la cita.' },
      { q: '¿Cuánto cuesta un implante?', a: 'Desde RD$25,000 con seguro y RD$30,000 sin seguro [validar]. Primero hacemos una evaluación y una tomografía para saber si su hueso permite colocarlo; si hace falta regenerarlo, se lo decimos antes de empezar.' },
      { q: '¿Puedo pagar la ortodoncia por meses?', a: 'Sí. Tras la consulta y la colocación de los brackets, se paga una cuota en cada cita mensual de control [validar montos].' },
      { q: '¿Atienden a niños?', a: 'Sí, tenemos odontopediatría. La primera visita es una revisión tranquila para que el niño se familiarice con la consulta.' },
      { q: '¿Abren los sábados?', a: 'Sí, de 8:00 a 12:00. De lunes a viernes, de 8:00 a 18:00.' },
    ],
  },

  cta: {
    title: '¿Le duele algo o quiere mejorar su sonrisa?',
    intro: 'Escríbanos hoy y le damos cita lo antes posible.',
  },

  contact: {
    eyebrow: 'Contacto',
    title: 'Escríbanos o venga a *vernos*',
    intro: 'Le respondemos por WhatsApp en horario de atención.',
    services: ['Revisión y limpieza', 'Estética dental', 'Ortodoncia', 'Implantes y prótesis', 'Niños', 'Dolor o urgencia', 'Otro'],
  },

  footer: {
    tagline: 'Clínica dental familiar en Santiago de los Caballeros.',
    legal: 'Dentisalud · Calle Sánchez No. 78, Santiago de los Caballeros.',
  },
} as const satisfies Record<string, unknown>
