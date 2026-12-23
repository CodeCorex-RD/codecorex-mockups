// «Abierto ahora» con la hora de Santo Domingo (no la del visitante), a partir de site.horario.
import { useEffect, useState } from 'react'
import type { DiaSemana, Tramo } from '../content'

const ZONA = 'America/Santo_Domingo'
export const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] as const

/** 6 → «6:00 a. m.», 22 → «10:00 p. m.», 12 → «12:00 m.» */
export function hora(h: number): string {
  if (h === 12) return '12:00 m.'
  const sufijo = h < 12 ? 'a. m.' : 'p. m.'
  return `${h % 12 || 12}:00 ${sufijo}`
}

export const tramoTexto = (t: Tramo | null): string => (t ? `${hora(t.abre)} – ${hora(t.cierra)}` : 'Cerrado')

function ahoraEnSantoDomingo(): { dia: DiaSemana; minutos: number } {
  const partes = new Intl.DateTimeFormat('en-US', { timeZone: ZONA, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date())
  const v = (t: string) => partes.find((p) => p.type === t)?.value ?? '0'
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(v('weekday')) as DiaSemana
  return { dia, minutos: Number(v('hour')) * 60 + Number(v('minute')) }
}

export interface Estado {
  abierto: boolean
  hoy: DiaSemana
  /** «Abierto ahora · cierra a las 10:00 p. m.» o «Cerrado · abre el lunes a las 6:00 a. m.» */
  texto: string
}

export function estado(horario: Record<DiaSemana, Tramo | null>): Estado {
  const { dia, minutos } = ahoraEnSantoDomingo()
  const t = horario[dia]
  if (t && minutos >= t.abre * 60 && minutos < t.cierra * 60) {
    return { abierto: true, hoy: dia, texto: `Abierto ahora · cierra a las ${hora(t.cierra)}` }
  }
  if (t && minutos < t.abre * 60) return { abierto: false, hoy: dia, texto: `Cerrado · abre hoy a las ${hora(t.abre)}` }
  for (let i = 1; i <= 7; i++) {
    const d = ((dia + i) % 7) as DiaSemana
    const sig = horario[d]
    if (sig) {
      const cuando = i === 1 ? 'mañana' : `el ${DIAS[d].toLowerCase()}`
      return { abierto: false, hoy: dia, texto: `Cerrado · abre ${cuando} a las ${hora(sig.abre)}` }
    }
  }
  return { abierto: false, hoy: dia, texto: 'Cerrado' }
}

/** Estado actual; se recalcula cada minuto mientras la pestaña está abierta. */
export function useEstado(horario: Record<DiaSemana, Tramo | null>): Estado {
  const [e, setE] = useState(() => estado(horario))
  useEffect(() => {
    const id = window.setInterval(() => setE(estado(horario)), 60_000)
    return () => window.clearInterval(id)
  }, [horario])
  return e
}
