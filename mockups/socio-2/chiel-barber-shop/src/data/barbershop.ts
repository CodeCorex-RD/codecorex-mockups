export type ServiceCategory = 'Cortes' | 'Barba' | 'Combos' | 'Detalles'

export interface BarberService {
  id: string
  name: string
  category: ServiceCategory
  durationMin: number
  priceRd: number
  description: string
}

export interface BarberChair {
  id: string
  name: string
  specialty: string
}

export interface StyleShowcase {
  id: string
  title: string
  tag: string
  duration: string
  description: string
  accentVariant: 'fade' | 'taper' | 'beard' | 'lineup' | 'classic' | 'combo'
}

export interface FaqEntry {
  id: string
  question: string
  answer: string
}

export interface SampleReview {
  id: string
  author: string
  service: string
  quote: string
}

export const SERVICE_CATEGORIES: Array<'Todos' | ServiceCategory> = [
  'Todos',
  'Cortes',
  'Barba',
  'Combos',
  'Detalles',
]

export const SERVICES: BarberService[] = [
  {
    id: 'skin-fade',
    name: 'Skin Fade / Degradado',
    category: 'Cortes',
    durationMin: 40,
    priceRd: 450,
    description: 'Degradado limpio a navaja o shaver, parte superior a máquina o tijera y cerquillo definido.',
  },
  {
    id: 'corte-clasico',
    name: 'Corte Clásico',
    category: 'Cortes',
    durationMin: 35,
    priceRd: 400,
    description: 'Corte tradicional o ejecutivo con terminación prolija en patillas y nuca.',
  },
  {
    id: 'barba-navaja',
    name: 'Barba y Perfilado a Navaja',
    category: 'Barba',
    durationMin: 25,
    priceRd: 250,
    description: 'Diseño de línea de barba, rebaje uniforme y acabado limpio con navaja nueva.',
  },
  {
    id: 'combo-completo',
    name: 'Combo Corte + Barba',
    category: 'Combos',
    durationMin: 60,
    priceRd: 650,
    description: 'El servicio completo: degradado o corte clásico más perfilado completo de barba y cejas.',
  },
  {
    id: 'cerquillo-cejas',
    name: 'Cerquillo y Cejas',
    category: 'Detalles',
    durationMin: 15,
    priceRd: 200,
    description: 'Mantenimiento rápido entre cortes para mantener frente, patillas y cejas definidas.',
  },
  {
    id: 'corte-nino',
    name: 'Corte Infantil',
    category: 'Cortes',
    durationMin: 30,
    priceRd: 350,
    description: 'Corte cómodo y paciente para niños en edad escolar o fin de semana.',
  },
]

export const BARBERS: BarberChair[] = [
  {
    id: 'cualquiera',
    name: 'Primer barbero disponible',
    specialty: 'Turno más rápido',
  },
  {
    id: 'silla-1',
    name: 'Silla 1 · Barbero principal',
    specialty: 'Cortes clásicos y barba a navaja',
  },
  {
    id: 'silla-2',
    name: 'Silla 2 · Especialista en fade',
    specialty: 'Skin fade, taper y textura',
  },
]

export const BOOKING_DAYS = [
  { id: 'hoy', label: 'Hoy' },
  { id: 'manana', label: 'Mañana' },
  { id: 'sabado', label: 'Este sábado' },
]

export const TIME_SLOTS = [
  '10:00 a. m.',
  '11:00 a. m.',
  '12:30 p. m.',
  '2:30 p. m.',
  '4:00 p. m.',
  '5:30 p. m.',
  '7:00 p. m.',
]

export const STYLE_GALLERY: StyleShowcase[] = [
  {
    id: 'st-fade',
    title: 'Mid & High Skin Fade',
    tag: 'Más pedido',
    duration: '40 min',
    description: 'Transición limpia sin marcas y volumen natural arriba para peinar en segundos.',
    accentVariant: 'fade',
  },
  {
    id: 'st-taper',
    title: 'Low Taper Limpio',
    tag: 'Versátil',
    duration: '35 min',
    description: 'Contorno pulido en sienes y nuca manteniendo largo lateral para un look sobrio.',
    accentVariant: 'taper',
  },
  {
    id: 'st-beard',
    title: 'Barba Definida a Navaja',
    tag: 'Precisión',
    duration: '25 min',
    description: 'Simetría en mejillas y cuello con terminación marcada sin irritación.',
    accentVariant: 'beard',
  },
  {
    id: 'st-combo',
    title: 'Combo Ejecutivo Completo',
    tag: 'Todo en 1',
    duration: '60 min',
    description: 'Corte, barba y cejas en una sola sentada para salir listo para la semana o evento.',
    accentVariant: 'combo',
  },
  {
    id: 'st-lineup',
    title: 'Cerquillo y Detalles',
    tag: 'Exprés',
    duration: '15 min',
    description: 'Retoque rápido para eventos o mitad de semana cuando solo necesitas refrescar líneas.',
    accentVariant: 'lineup',
  },
  {
    id: 'st-classic',
    title: 'Clásico a Tijera',
    tag: 'Oficio',
    duration: '35 min',
    description: 'Caída natural y estructura equilibrada para cabello lacio u ondulado.',
    accentVariant: 'classic',
  },
]

export const SCHEDULE_HOURS = [
  { day: 'Lunes a viernes', hours: '9:00 a. m. – 8:00 p. m. (referencial)' },
  { day: 'Sábados', hours: '8:30 a. m. – 9:00 p. m. (referencial)' },
  { day: 'Domingos', hours: 'Por confirmar con el local' },
]

export const TRUST_PILLARS = [
  {
    title: 'Turno sin espera innecesaria',
    detail: 'Apartas tu hora desde el celular y sabes exactamente cuándo te toca sentarte.',
  },
  {
    title: 'Higiene y navaja nueva',
    detail: 'Herramientas desinfectadas entre cada cliente y cuchilla sellada en cada servicio.',
  },
  {
    title: 'Ubicación clara en Google',
    detail: 'Pin verificado y referencia exacta para llegar directo sin dar vueltas por el centro.',
  },
]

export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'rev-1',
    author: 'Cliente ejemplo · Santiago',
    service: 'Combo Corte + Barba',
    quote: '“Así se verán aquí las reseñas reales de tus clientes en Google Maps después de cada cita.”',
  },
  {
    id: 'rev-2',
    author: 'Cliente ejemplo · Los Pepines',
    service: 'Skin Fade',
    quote: '“Me llegó el recordatorio por WhatsApp antes de salir del trabajo y no tuve que esperar.”',
  },
  {
    id: 'rev-3',
    author: 'Cliente ejemplo · Centro',
    service: 'Barba a navaja',
    quote: '“Por fin encontré la ubicación exacta en el mapa y los precios antes de venir.”',
  },
]

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-1',
    question: '¿Atienden por cita o también por orden de llegada?',
    answer:
      'La idea es combinar ambos: quienes reservan su hora desde la web tienen prioridad en su turno, y los espacios libres siguen abiertos para quienes llegan directo al local.',
  },
  {
    id: 'faq-2',
    question: '¿Qué pasa si me retraso o necesito mover mi turno?',
    answer:
      'Con los recordatorios automáticos por WhatsApp (24 h y 2 h antes), puedes confirmar o avisar con tiempo para liberar la silla sin hacer esperar a nadie.',
  },
  {
    id: 'faq-3',
    question: '¿Los precios mostrados aquí son los definitivos?',
    answer:
      'Son tarifas de referencia para Santiago en RD$. Antes de publicar la versión final se ajustan exactamente a la lista real de Chiel Barber Shop.',
  },
  {
    id: 'faq-4',
    question: '¿Dónde queda exactamente el local?',
    answer:
      'Actualmente el perfil en Google aparece sin dirección exacta. Como parte de esta entrega, se configura el pin exacto en Google Maps con referencias de llegada en Santiago.',
  },
]
