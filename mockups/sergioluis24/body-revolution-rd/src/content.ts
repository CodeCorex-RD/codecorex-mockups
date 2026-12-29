// Contenido de la landing de Body Revolution RD (docs/brief.md §8). Tutea, como los gimnasios del centro.
// ⚠️/❓ del brief → marcadores visibles «[validar…]», listados en docs/propuesta.md §7.
import type { UnsplashPhoto } from './sections/ui'

const unsplash = (raw: string, alt: string, width: number, height: number, photographer: string, user: string): UnsplashPhoto => ({
  raw,
  alt,
  width,
  height,
  photographer,
  profileUrl: `https://unsplash.com/@${user}?utm_source=codecorex_mockups&utm_medium=referral`,
})

export const fotos = {
  // Collage del hero (misma sesión de Sergio Kian: paleta coherente)
  explica: unsplash(
    'https://images.unsplash.com/photo-1738523686527-d68bd5eaeaae?ixlib=rb-4.1.0',
    'Un entrenador le explica un ejercicio a una alumna sentada en una máquina',
    3751, 5626, 'Sergio Kian', 'sergiokian',
  ),
  acompana: unsplash(
    'https://images.unsplash.com/photo-1738523687459-963f3fb56522?ixlib=rb-4.1.0',
    'El entrenador vigila a una alumna que levanta dos mancuernas sobre la cabeza',
    4672, 7008, 'Sergio Kian', 'sergiokian',
  ),
  sala: unsplash(
    'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?ixlib=rb-4.1.0',
    'Sala de pesas de un gimnasio de barrio con un rayo de sol sobre el banco y los discos',
    3500, 2333, 'Jelmer Assink', 'jelmerassink',
  ),
  // Bento, celda grande
  nave: unsplash(
    'https://images.unsplash.com/photo-1623874514711-0f321325f318?ixlib=rb-4.1.0',
    'Sala amplia de máquinas y bancos con claraboyas y luz natural',
    6000, 4000, 'Samuel Girven', 'samuelgirven',
  ),
}

const telefono = '(809) 581-1051'

export const site = {
  name: 'Body Revolution RD',
  antes: "Tony's Gym",
  title: 'Body Revolution RD · Gimnasio con acompañamiento en el centro de Santiago',
  description:
    'Body Revolution RD, el gimnasio de la calle General Cabrera 37, en el centro de Santiago. Te enseñamos cada máquina y armamos contigo tu primera semana. Llama al (809) 581-1051.',
  telefono,
  tel: 'tel:+18095811051',
  // ❓ El (809) 581-1051 parece fijo: sin WhatsApp confirmado. El botón usa este número como marcador.
  whatsapp: '18095811051',
  whatsappValidar: '[validar: número de WhatsApp]',
  direccion: 'Calle General Cabrera #37',
  ciudad: 'Centro de Santiago de los Caballeros',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Calle+General+Cabrera+37+Santiago+de+los+Caballeros',
  horario: '[validar: horario de lunes a domingo]',

  nav: [
    { label: 'Empieza', href: '#empieza' },
    { label: 'El gimnasio', href: '#gimnasio' },
    { label: 'Primera visita', href: '#visita' },
    { label: 'Preguntas', href: '#preguntas' },
    { label: 'Dónde estamos', href: '#contacto' },
  ],

  hero: {
    eyebrow: 'Calle General Cabrera · Centro de Santiago',
    titulo: 'Empieza a entrenar en el centro, con alguien a tu lado',
    subtitulo:
      'Body Revolution RD es el gimnasio de la calle General Cabrera. Te enseñamos a usar cada máquina y armamos contigo tu primera semana.',
    cta: `Llama al ${telefono}`,
    secundario: 'Escríbenos por WhatsApp',
    ficha: {
      titulo: 'Tu primera semana',
      nombre: 'Día 1',
      filas: [
        { ejercicio: 'Conocer las máquinas', series: '1 vuelta' },
        { ejercicio: 'Sentadilla con guía', series: '3 × 12' },
        { ejercicio: 'Remo en máquina', series: '3 × 12' },
      ],
      firma: 'Con alguien al lado',
    },
  },

  nombre: {
    titulo: `Body Revolution RD es ${"Tony's Gym"}`,
    texto: 'Mismo lugar, misma calle General Cabrera, con nombre nuevo.',
    validar: '[validar: si los dos nombres conviven]',
  },

  empieza: {
    eyebrow: 'Elige tu punto de partida',
    titulo: '¿Desde dónde empiezas?',
    intro: 'Marca tu caso y te contamos cómo sería tu primera semana. Lo mismo nos lo dices al llamar.',
    opciones: [
      {
        id: 'cero',
        titulo: 'Nunca he entrenado',
        corto: 'Empiezo de cero',
        texto: 'Te enseñamos las máquinas una a una y empiezas con una rutina corta, sin cargas pesadas.',
        semana: ['Día 1: recorrido y técnica básica', 'Día 2: piernas y espalda con guía', 'Día 3: repaso y primera rutina tuya'],
      },
      {
        id: 'peso',
        titulo: 'Quiero bajar de peso',
        corto: 'Bajar de peso',
        texto: 'Combinamos cardio y fuerza a tu ritmo, sin dietas milagro ni sesiones eternas.',
        semana: ['Día 1: cardio suave y fuerza en circuito', 'Día 2: caminata en cinta y core', 'Día 3: circuito completo de 40 minutos'],
      },
      {
        id: 'fuerza',
        titulo: 'Quiero ganar fuerza',
        corto: 'Ganar fuerza',
        texto: 'Una rutina por grupos musculares, con progresión semanal y la técnica revisada.',
        semana: ['Día 1: pierna y técnica de sentadilla', 'Día 2: pecho, hombro y tríceps', 'Día 3: espalda y bíceps'],
      },
      {
        id: 'vuelta',
        titulo: 'Vuelvo tras una pausa',
        corto: 'Vuelvo a entrenar',
        texto: 'Retomas sin lesionarte, con cargas que suben poco a poco hasta tu nivel de antes.',
        semana: ['Día 1: movilidad y cargas ligeras', 'Día 2: cuerpo completo al 60 %', 'Día 3: ajustamos tu rutina de siempre'],
      },
    ],
    cta: 'Llamar y contarlo',
  },

  gimnasio: {
    eyebrow: 'Lo que hay dentro',
    titulo: 'Un gimnasio de barrio, completo',
    intro: 'Áreas y equipamiento [validar: confirmar con el gimnasio].',
    areas: [
      { title: 'Pesas libres y máquinas', text: 'Mancuernas, barras, bancos y máquinas guiadas para cada grupo muscular.' },
      { title: 'Cardio', text: 'Cintas y bicicletas para calentar o para tu día de cardio.' },
      { title: 'Zona funcional', text: 'Espacio para core, estiramientos y circuitos.', tono: 'primary' as const },
      { title: 'Alguien en la sala', text: 'Te corrige la técnica y te arma la rutina [validar].' },
      { title: 'Vestuario', text: '[validar: duchas y taquillas]' },
    ],
  },

  visita: {
    eyebrow: 'Tu primera visita',
    titulo: 'Tres pasos y ya estás entrenando',
    pasos: [
      { title: 'Llama o escribe', text: 'Dinos tu objetivo y a qué hora te viene bien venir. Sin compromiso.' },
      { title: 'Ven a conocerlo', text: 'Te enseñamos el gimnasio, resolvemos dudas y vemos tu punto de partida.' },
      { title: 'Empieza acompañado', text: 'Tu primera rutina, con alguien que te corrige y te dice cuánto peso usar.' },
    ],
  },

  faq: {
    eyebrow: 'Preguntas',
    titulo: 'Lo que suelen preguntar',
    items: [
      { q: '¿Cuánto cuesta?', a: '[validar: mensualidad, inscripción y pase diario]. Mientras, te lo decimos por teléfono sin compromiso.' },
      { q: '¿Tengo que saber entrenar?', a: 'No. El primer día te enseñamos a usar las máquinas y armamos contigo una rutina a tu medida.' },
      { q: '¿Cuál es el horario?', a: '[validar: horario de lunes a domingo].' },
      { q: '¿Hay entrenador?', a: 'Hay alguien en la sala para corregirte y armar tu rutina [validar: entrenador en sala o personal, y su precio].' },
      { q: '¿Body Revolution RD y Tony\'s Gym son lo mismo?', a: 'Sí: mismo gimnasio, misma calle General Cabrera, con nombre nuevo [validar].' },
      { q: '¿Dónde está?', a: 'En la calle General Cabrera #37, en el centro de Santiago de los Caballeros [validar: referencia para llegar].' },
    ],
  },

  contacto: {
    eyebrow: 'Dónde estamos',
    titulo: 'Te esperamos en la General Cabrera',
    intro: 'Rellena tres datos y te preparamos la llamada o el mensaje. No se envía nada hasta que tú lo decidas.',
    horas: ['Por la mañana', 'Al mediodía', 'Por la tarde', 'Por la noche'],
  },

  footer: {
    nota: 'Maqueta de propuesta preparada por CodeCorex. Datos pendientes de validar con el gimnasio.',
  },
}
