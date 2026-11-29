// Formato de fechas para el panel, en español.

const relativo = new Intl.RelativeTimeFormat('es', { numeric: 'auto' })
const absoluto = new Intl.DateTimeFormat('es', { dateStyle: 'medium', timeStyle: 'short' })

const MINUTO = 60
const HORA = 60 * MINUTO
const DIA = 24 * HORA
const MES = 30 * DIA
const ANIO = 365 * DIA

interface Unidad {
  unidad: Intl.RelativeTimeFormatUnit
  segundos: number
}

// Hasta dónde se usa cada unidad (en segundos, valor absoluto) y cuántos segundos vale.
const UNIDADES: Array<Unidad & { hasta: number }> = [
  { hasta: HORA, unidad: 'minute', segundos: MINUTO },
  { hasta: DIA, unidad: 'hour', segundos: HORA },
  { hasta: MES, unidad: 'day', segundos: DIA },
  { hasta: ANIO, unidad: 'month', segundos: MES },
]
// A partir de un año.
const EN_ANIOS: Unidad = { unidad: 'year', segundos: ANIO }

/** "ahora mismo", "hace 5 minutos", "ayer", "hace 3 días", "dentro de 10 minutos"... */
export function haceCuanto(fecha: Date, ahora: Date = new Date()): string {
  const seg = (fecha.getTime() - ahora.getTime()) / 1000
  const abs = Math.abs(seg)
  if (abs < 45) return 'ahora mismo'
  const { unidad, segundos } = UNIDADES.find((u) => abs < u.hasta) ?? EN_ANIOS
  // Math.round(-0.4) da -0 y se formatearía como "dentro de 0": se fuerza al menos 1 unidad.
  const valor = Math.max(1, Math.round(abs / segundos)) * Math.sign(seg)
  return relativo.format(valor, unidad)
}

/** "28 nov 2026, 9:05" */
export function fechaHora(fecha: Date): string {
  return absoluto.format(fecha)
}
