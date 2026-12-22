// Contenido de la landing: textos propios a partir de docs/brief.md (no se copia el sitio actual).
// Trato de tú, como el "Agenda tu cita" del cliente (punto 9 de docs/propuesta.md).
// Lo que el brief marca ⚠️ o ❓ y se ve en la página lleva [validar …] y está en la sección 7 de la propuesta.
// Listas contadas dos veces contra la fuente: 14 servicios, 16 especialistas, 11 seguros.

export type AreaKey = 'prevencion' | 'ortodoncia' | 'estetica' | 'implantes' | 'cirugia' | 'conservadora'
export type EspKey = 'direccion' | 'ortodoncia' | 'implantes' | 'cirugia' | 'endodoncia' | 'periodoncia' | 'general'

export const site = {
  name: 'Centro Dental Especializado',
  short: 'Centro Dental',
  city: 'Santiago de los Caballeros',
  whatsapp: '18492203830',
  whatsappDisplay: '(849) 220-3830',
  waMessage: 'Hola, quiero agendar una cita en Centro Dental Especializado.',
  phone: '(809) 580-1830',
  email: 'info@centrodentalespecializado.do',
  rating: { value: '4,7', count: 99, where: 'sucursal E. León Jimenes' },
  social: {
    instagram: 'https://www.instagram.com/centrodentalespecializadord/',
    facebook: 'https://www.facebook.com/centrodentalespecializadord/',
    youtube: 'https://www.youtube.com/centrodentalespecializado',
  },
  nav: [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Laboratorio', href: '#laboratorio' },
    { label: 'Casos', href: '#casos' },
    { label: 'Especialistas', href: '#equipo' },
    { label: 'Sucursales', href: '#sucursales' },
    { label: 'Preguntas', href: '#preguntas' },
  ],

  hero: {
    kicker: 'Santiago de los Caballeros · desde 1982',
    title: 'Desde 1982, el centro dental de Santiago.',
    subtitle:
      'Fuimos el primer centro dental de la ciudad. Hoy reunimos 16 especialistas, laboratorio propio y dos sucursales que aceptan tu seguro.',
    cta: 'Agenda tu cita por WhatsApp',
    secondary: 'Ver servicios',
    alt: 'Tres odontólogas de Centro Dental Especializado con el uniforme azul marino de la clínica, sonriendo en un pasillo.',
  },

  seguros: {
    kicker: 'Seguros',
    title: 'Trabajamos con tu seguro',
    text: 'Aceptamos 11 ARS y aseguradoras. Escríbenos con tu plan y te decimos qué cubre antes de empezar.',
    note: '¿Tu seguro no aparece? Pregúntanos por WhatsApp.',
    list: [
      { key: 'primera', name: 'Primera ARS de Humano' },
      { key: 'humano', name: 'Humano Seguros' },
      { key: 'reservas', name: 'Seguros Reservas' },
      { key: 'universal', name: 'ARS Universal' },
      { key: 'senasa', name: 'SeNaSa' },
      { key: 'mapfre', name: 'Mapfre Salud ARS' },
      { key: 'monumental', name: 'ARS Monumental' },
      { key: 'futuro', name: 'ARS Futuro' },
      { key: 'renacer', name: 'ARS Renacer' },
      { key: 'aps', name: 'ARS APS' },
      { key: 'banco-central', name: 'ARS Banco Central' },
    ],
  },

  servicios: {
    kicker: 'Servicios',
    title: 'Un especialista para cada tratamiento',
    intro: 'Elige el área y conoce cómo te ayudamos. Los 14 servicios, en una sola clínica.',
    areas: [
      {
        key: 'prevencion' as AreaKey,
        label: 'Prevención y niños',
        items: [
          { title: 'Odontología general', text: 'Revisión, limpieza, empastes y radiografías. El punto de partida de cualquier tratamiento.' },
          { title: 'Odontología preventiva', text: 'Controles cada seis meses, flúor, sellantes y medición de placa para que los problemas no lleguen.' },
          { title: 'Odontopediatría', text: 'Desde el primer diente de tu bebé, con paciencia y un trato pensado para niños, también con necesidades especiales.' },
        ],
      },
      {
        key: 'ortodoncia' as AreaKey,
        label: 'Ortodoncia',
        items: [
          { title: 'Ortodoncia', text: 'Brackets metálicos o estéticos, ortodoncia interceptiva desde los 7 años y ortopedia maxilar desde los 3.' },
        ],
      },
      {
        key: 'estetica' as AreaKey,
        label: 'Estética',
        items: [
          { title: 'Diseño de sonrisa', text: 'Planificamos forma, color y proporción de tus dientes antes de tocar uno solo.' },
          { title: 'Carillas dentales', text: 'Láminas de porcelana o resina que cambian el color y la forma de los dientes visibles.' },
          { title: 'Bichectomía', text: 'Cirugía breve y ambulatoria que afina el contorno de las mejillas.' },
          { title: 'Lipopapada', text: 'Procedimiento ambulatorio y mínimamente invasivo para definir el contorno bajo la mandíbula.' },
        ],
      },
      {
        key: 'implantes' as AreaKey,
        label: 'Implantes y prótesis',
        items: [
          { title: 'Implantes dentales', text: 'Reemplazan la pieza que falta sin desgastar las vecinas. Especialistas con más de 25 años colocándolos.' },
          { title: 'Prótesis', text: 'Coronas, puentes y prótesis completas diseñadas y fabricadas en nuestro propio laboratorio.' },
          { title: 'Rehabilitación oral', text: 'Un plan completo para recuperar función y estética cuando faltan o se dañaron varias piezas.' },
        ],
      },
      {
        key: 'cirugia' as AreaKey,
        label: 'Cirugía',
        items: [
          { title: 'Cirugía oral y maxilofacial', text: 'Muelas del juicio, quistes, pérdida de hueso, traumatismos faciales y cirugía de la mandíbula.' },
        ],
      },
      {
        key: 'conservadora' as AreaKey,
        label: 'Encías y conductos',
        items: [
          { title: 'Endodoncia', text: 'Salvamos el diente con microscopio, localizador de ápice e instrumental rotatorio.' },
          { title: 'Periodoncia', text: 'Tratamos el sangrado y la retracción de encías antes de que aflojen los dientes.' },
        ],
      },
    ],
    cta: 'Consultar por WhatsApp',
  },

  laboratorio: {
    kicker: 'Laboratorio propio',
    title: 'Tus prótesis se hacen aquí mismo',
    text: 'Fuimos el primer centro dental de Santiago con laboratorio propio. Escaneamos tu boca en 3D, diseñamos tu corona o tu prótesis y la fabricamos sin enviarla fuera: menos esperas y un control total de la calidad.',
    equipos: [
      { title: 'Escáner intraoral', text: 'Un modelo 3D de tu boca, sin pastas de impresión.' },
      { title: 'Fresadora de coronas', text: 'Coronas y puentes en disilicato de litio y zirconia.' },
      { title: 'Impresora 3D', text: 'Modelos de estudio, provisionales y alineadores.' },
      { title: 'Microscopio endodóntico', text: 'Tratamientos de conducto con precisión de aumento.' },
    ],
    alt: 'Especialista de Centro Dental Especializado trabajando con el microscopio endodóntico en un paciente.',
    altConsultorio: 'Consultorio de la clínica con sillón dental azul y monitor.',
  },

  casos: {
    kicker: 'Casos reales',
    title: 'Antes y después, en nuestras manos',
    intro: 'Desliza para comparar. Son pacientes tratados en la clínica.',
    note: '[validar] Fotos publicadas en el sitio actual: confirmar el permiso de los pacientes.',
    list: [
      { key: 'carillas', label: 'Carillas', text: 'Carillas de resina compuesta y zirconia.' },
      { key: 'protesis-implante', label: 'Prótesis sobre implantes', text: 'Prótesis cerámica sobre implantes.' },
      { key: 'blanqueamiento', label: 'Blanqueamiento', text: 'Blanqueamiento dental en consulta.' },
      { key: 'alargamiento', label: 'Alargamiento estético', text: 'Alargamiento de coronas para una sonrisa más armónica.' },
    ],
  },

  equipo: {
    kicker: 'Especialistas',
    title: '16 especialistas, una misma clínica',
    intro: 'Cada tratamiento lo hace quien se formó para él. Filtra por especialidad.',
    note: '[validar] Equipo publicado en el sitio actual.',
    filtros: [
      { key: 'todos', label: 'Todos' },
      { key: 'ortodoncia', label: 'Ortodoncia' },
      { key: 'implantes', label: 'Prótesis e implantes' },
      { key: 'cirugia', label: 'Cirugía' },
      { key: 'endodoncia', label: 'Endodoncia' },
      { key: 'periodoncia', label: 'Periodoncia' },
      { key: 'general', label: 'Odontología general' },
      { key: 'direccion', label: 'Dirección' },
    ],
    personas: [
      { key: 'rosa-lugo', name: 'Dra. Rosa Lugo', role: 'Gerente general', esp: ['direccion'] as EspKey[] },
      { key: 'paola-morel', name: 'Dra. Paola Morel', role: 'Gerente clínico, sucursal E. León Jimenes', esp: ['direccion'] as EspKey[] },
      { key: 'diahann-atizol', name: 'Dra. Diahann Atizol', role: 'Periodoncia', esp: ['periodoncia'] as EspKey[] },
      { key: 'cinthia-reyes', name: 'Dra. Cinthia Reyes', role: 'Ortodoncia', esp: ['ortodoncia'] as EspKey[] },
      { key: 'victor-sanchez', name: 'Dr. Víctor Sánchez', role: 'Cirugía bucal e implantes', esp: ['cirugia', 'implantes'] as EspKey[] },
      { key: 'ivan-martinez', name: 'Dr. Iván Martínez', role: 'Endodoncia', esp: ['endodoncia'] as EspKey[] },
      { key: 'katherine-camilo', name: 'Dra. Katherine Camilo', role: 'Prostodoncia e implantología oral', esp: ['implantes'] as EspKey[] },
      { key: 'eva-filpo', name: 'Dra. Eva Filpo', role: 'Prostodoncia e implantología oral', esp: ['implantes'] as EspKey[] },
      { key: 'eric-coiscou', name: 'Dr. Eric Coiscou', role: 'Ortodoncia', esp: ['ortodoncia'] as EspKey[] },
      { key: 'aritza-diaz', name: 'Dra. Aritza Díaz', role: 'Ortodoncia', esp: ['ortodoncia'] as EspKey[] },
      { key: 'marcos-pichardo', name: 'Dr. Marcos Pichardo', role: 'Cirugía maxilofacial', esp: ['cirugia'] as EspKey[] },
      { key: 'deybi-castro', name: 'Dr. Deybi Castro Cordero', role: 'Odontología general', esp: ['general'] as EspKey[] },
      { key: 'juan-adrian-osorio', name: 'Dr. Juan Adrián Osorio', role: 'Odontología general', esp: ['general'] as EspKey[] },
      { key: 'stephanie-fana', name: 'Dra. Stephanie Faña', role: 'Odontología general', esp: ['general'] as EspKey[] },
      { key: 'doris-espinal', name: 'Dra. Doris Espinal', role: 'Odontología general', esp: ['general'] as EspKey[] },
      { key: 'luis-tanioka', name: 'Dr. Luis Tanioka', role: 'Odontología general', esp: ['general'] as EspKey[] },
    ],
  },

  sucursales: {
    kicker: 'Sucursales',
    title: 'Dos sucursales en Santiago',
    intro: 'Elige la que te quede más cerca. Mismo equipo, mismo horario.',
    horario: [
      { dias: 'Lunes a viernes', horas: '8:00 a.m. – 6:00 p.m.' },
      { dias: 'Sábados', horas: '8:00 a.m. – 1:00 p.m.' },
      { dias: 'Domingos', horas: 'Cerrado' },
    ],
    list: [
      {
        key: 'eleon',
        name: 'E. León Jimenes',
        address: 'Calle E. León Jimenes No. 4, frente a la Torre C de la Unión Médica, Santiago',
        maps: 'https://www.google.com/maps/search/?api=1&query=Centro+Dental+Especializado+II+Calle+E.+Le%C3%B3n+Jimenes+4+Santiago',
        rating: true,
        alt: 'Fachada azul, blanca y verde de la sucursal E. León Jimenes, con jardín de palmeras.',
      },
      {
        key: 'centro',
        name: 'Centro Ciudad',
        address: 'Calle Cuba esq. Beller, próximo a la Clínica Corominas, Santiago',
        maps: 'https://www.google.com/maps/search/?api=1&query=Centro+Dental+Especializado+Calle+Cuba+esquina+Beller+Santiago',
        rating: false,
        alt: 'Sala de espera de la sucursal Centro Ciudad, con arcos blancos y luz verde en el techo.',
      },
    ],
  },

  faq: {
    kicker: 'Preguntas frecuentes',
    title: 'Lo que más nos preguntan',
    list: [
      { q: '¿Aceptan mi seguro?', a: 'Trabajamos con 11 ARS y aseguradoras, entre ellas Humano, SeNaSa, Universal, Reservas y Mapfre. Escríbenos tu plan por WhatsApp y te confirmamos la cobertura antes de empezar.' },
      { q: '¿A qué edad llevo a mi hijo por primera vez?', a: 'Cuando le sale el primer diente, y después cada seis meses. Entre los 7 y los 11 años conviene una valoración de ortodoncia: es la mejor edad para guiar el crecimiento.' },
      { q: '¿Cuánto cuesta un tratamiento?', a: 'Depende de tu caso. En la evaluación revisamos, tomamos las radiografías necesarias y te damos un presupuesto claro antes de empezar. [validar: costo de la evaluación y opciones de financiamiento]' },
      { q: '¿Duele ponerse un implante?', a: 'Se coloca con anestesia local, así que durante el procedimiento no sientes dolor. Te explicamos los cuidados de los días siguientes en la misma consulta.' },
      { q: '¿Por qué tener laboratorio propio me beneficia?', a: 'Tus coronas y prótesis se diseñan y fabrican aquí, con tu especialista al lado. Hay menos esperas, menos citas y cualquier ajuste se resuelve en el momento.' },
      { q: '¿Atienden emergencias?', a: 'Escríbenos por WhatsApp y te damos la primera hora disponible en cualquiera de las dos sucursales. [validar: horario y teléfono de emergencias]' },
    ],
  },

  cta: {
    kicker: 'Tu cita',
    title: '¿Listo para tu cita?',
    steps: [
      { title: 'Escríbenos', text: 'Cuéntanos qué te pasa y qué seguro tienes.' },
      { title: 'Te evaluamos', text: 'Diagnóstico con radiografía y presupuesto claro antes de empezar.' },
      { title: 'Te tratamos', text: 'Cada etapa con el especialista de tu caso.' },
    ],
    text: 'Respondemos de lunes a sábado.',
  },

  footer: {
    about: 'Primer centro dental de Santiago, desde 1982. Odontología general y especializada, con laboratorio propio, en dos sucursales.',
    legal: 'Maqueta de rediseño preparada por CodeCorex. Contenido pendiente de validación por la clínica.',
  },
} as const
