// Contenido a partir de docs/brief.md: textos propios (no se copia el sitio actual), trato de usted.
// Lo marcado ⚠️/❓ en el brief que se ve en la página lleva [validar …] y está en la sección 7 de docs/propuesta.md.
// 9 servicios contados dos veces contra escritorio-servicios.png.

export const site = {
  name: 'Dr. Santiago Pichardo',
  tagline: 'Consultorio dental',
  whatsapp: '18095823934', // ⚠️ número del botón flotante del sitio actual (= teléfono fijo): validar
  waMessage: 'Hola, Dr. Pichardo, quisiera agendar una cita.',
  phone: '809-582-3934',
  email: 'santiagoepichardo@hotmail.com',
  facebook: 'https://www.facebook.com/ConsultoriodentalDr.Pichardo',
  nav: [
    { label: 'El doctor', href: '#doctor' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Resultados', href: '#caso' },
    { label: 'Ubicación', href: '#ubicacion' },
    { label: 'Preguntas', href: '#preguntas' },
  ],

  hero: {
    etiqueta: 'Consultorio dental · Plaza Corominas, Santiago',
    // *texto* = palabra en cursiva
    title: 'Su sonrisa, en manos del *mismo doctor* de principio a fin.',
    subtitle:
      'El Dr. Santiago Pichardo lleva dos décadas dedicado a los implantes y la odontología estética. Le recibe en persona, en cada cita.',
    cta: 'Escribir por WhatsApp',
    alt: 'Dr. Santiago Pichardo con bata blanca, sonriendo, con los brazos cruzados.',
  },

  doctor: {
    etiqueta: 'Quién le atiende',
    title: 'Le atiende el *Dr. Santiago Pichardo*',
    lead: 'Desde la primera evaluación hasta el último control, su caso lo lleva él. Sin cambios de doctor entre una cita y otra.',
    parrafos: [
      'Estomatólogo con dos décadas de práctica en Santiago, ha centrado su trabajo en los implantes dentales, las prótesis y la estética de la sonrisa.',
      'Su consultorio, en la Plaza Corominas, está pensado para una atención tranquila y cercana: le explica cada opción con calma y le da un presupuesto claro antes de empezar.',
    ],
    datos: [
      { k: 'Práctica', v: 'Dos décadas en Santiago' },
      { k: 'Enfoque', v: 'Implantes, prótesis y estética' },
      { k: 'Consultorio', v: 'Plaza Corominas, suite 104' },
    ],
    note: '[validar: universidad, especialidades y año de inicio]',
    altRetrato: 'Retrato del Dr. Santiago Pichardo con el uniforme negro de la Clínica Corominas.',
    altTrabajo: 'El Dr. Santiago Pichardo, con mascarilla, atendiendo a un paciente en el sillón dental.',
  },

  servicios: {
    etiqueta: 'Servicios',
    title: 'Nueve tratamientos, *un solo responsable*',
    intro: 'Elija lo que necesita y pregúntele directamente al doctor.',
    grupos: [
      {
        title: 'Implantes y prótesis',
        items: [
          { t: 'Implantes dentales', d: 'Reponen el diente que falta con una raíz de titanio y una corona fija, sin tocar los dientes vecinos.' },
          { t: 'Prótesis dentales', d: 'Coronas, puentes y prótesis completas o sobre implantes, a la medida de su boca.' },
          { t: 'Rehabilitación bucal', d: 'Un plan completo para recuperar la función y la estética cuando faltan o se dañaron varias piezas.' },
        ],
      },
      {
        title: 'Estética de la sonrisa',
        items: [
          { t: 'Diseño de sonrisa', d: 'Planificamos color, forma y proporción antes de empezar, para un resultado natural.' },
          { t: 'Odontología estética', d: 'Correcciones de color, forma y tamaño para que su sonrisa se vea como usted quiere.' },
          { t: 'Restauraciones en resina', d: 'Reparan caries y fracturas con un material del color de su diente.' },
        ],
      },
      {
        title: 'Cuidado y cirugía',
        items: [
          { t: 'Profilaxis dental', d: 'Limpieza profunda para retirar placa y sarro y prevenir caries y problemas de encías.' },
          { t: 'Endodoncia', d: 'Tratamiento de conducto para salvar un diente dañado en lugar de extraerlo.' },
          { t: 'Cirugía de terceros molares', d: 'Extracción de muelas del juicio en el consultorio, con anestesia local.' },
        ],
      },
    ],
    cta: 'Preguntar al doctor',
  },

  caso: {
    etiqueta: 'Resultados',
    title: 'Un caso real, *antes y después*',
    text: 'Paciente con piezas anteriores separadas y desgastadas. Deslice para comparar.',
    note: '[validar: permiso del paciente y tratamiento realizado]',
    altAntes: 'Antes: dientes anteriores con espacios y desgaste.',
    altDespues: 'Después: dientes anteriores restaurados, alineados y del mismo tono.',
  },

  pasos: {
    etiqueta: 'Su primera visita',
    title: 'Tres pasos, *sin sorpresas*',
    items: [
      { t: 'Escríbanos', d: 'Cuéntenos por WhatsApp qué necesita y le damos cita.' },
      { t: 'Le evaluamos', d: 'Revisión y radiografía; el doctor le explica sus opciones.' },
      { t: 'Su plan', d: 'Presupuesto claro antes de empezar, y el mismo doctor en cada etapa.' },
    ],
  },

  opiniones: {
    etiqueta: 'Opiniones',
    title: 'Lo recomiendan *sus pacientes*',
    stat: '100 %',
    statText: 'de recomendación en su página de Facebook (5 reseñas).',
    note: '[validar: nota de Google y reseñas que desea destacar]',
    cta: 'Ver opiniones en Facebook',
  },

  ubicacion: {
    etiqueta: 'Ubicación',
    title: 'En la *Plaza Corominas*',
    address: ['Calle Restauración 57', 'Plaza Corominas, primer nivel, suite 104', 'Santiago de los Caballeros 51000'],
    maps: 'https://www.google.com/maps/search/?api=1&query=Plaza+Corominas+Calle+Restauraci%C3%B3n+57+Santiago+de+los+Caballeros',
    horario: [
      { dias: 'Lunes a jueves', horas: '8:45 a.m. – 6:00 p.m.' },
      { dias: 'Viernes a domingo', horas: '[validar]' },
    ],
    seguros: 'Trabaja con seguros dentales. [validar: lista de seguros aceptados]',
  },

  faq: {
    etiqueta: 'Preguntas frecuentes',
    title: 'Antes de su *primera cita*',
    list: [
      { q: '¿Me atiende siempre el mismo doctor?', a: 'Sí. El Dr. Pichardo lleva su caso de principio a fin: la evaluación, el tratamiento y los controles.' },
      { q: '¿Cuánto cuesta un implante?', a: 'Depende de su caso. Tras la evaluación le damos un presupuesto cerrado, antes de empezar. [validar si se publican precios]' },
      { q: '¿Aceptan seguro?', a: 'Sí, trabaja con seguros dentales. Escríbanos su plan por WhatsApp y le confirmamos la cobertura. [validar lista]' },
      { q: '¿Duele la extracción de una muela del juicio?', a: 'Se hace con anestesia local, así que durante el procedimiento no siente dolor. Le explicamos los cuidados de los días siguientes.' },
      { q: '¿Cuánto dura un implante?', a: 'Con buena higiene y controles periódicos, un implante está pensado para durar muchos años. En la evaluación le explicamos cómo cuidarlo.' },
      { q: '¿Dónde está el consultorio?', a: 'En la Plaza Corominas, primer nivel, suite 104, en la calle Restauración 57 de Santiago.' },
    ],
  },

  cta: {
    title: '¿Hablamos de *su sonrisa*?',
    text: 'Escríbale al consultorio y le damos cita con el Dr. Pichardo.',
  },

  footer: {
    legal: 'Maqueta de rediseño preparada por CodeCorex. Contenido pendiente de validación por el consultorio.',
  },
} as const
