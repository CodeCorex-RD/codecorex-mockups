import type { DiaSemana, Tramo } from '../content'
import { DIAS, tramoTexto } from '../lib/horario'
import { CarrilHead } from './carril'
import { cn } from './ui'

const ORDEN: DiaSemana[] = [1, 2, 3, 4, 5, 6, 0]

/** 05 · Horario: tabla semanal con el día de hoy resaltado (hora de Santo Domingo). */
export function Horario({ horario, hoy, estado }: { horario: Record<DiaSemana, Tramo | null>; hoy: DiaSemana; estado: { abierto: boolean; texto: string } }) {
  return (
    <section id="horario" className="py-section">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div>
          <CarrilHead num={5} title="Abierto cuando tú puedes" className="mb-6" />
          <p className={cn('flex items-center gap-2 font-semibold', estado.abierto ? 'text-success' : 'text-muted')}>
            <span className="dot" aria-hidden="true" />
            {estado.texto}
          </p>
          <p className="mt-4 max-w-narrow text-muted">Horario según la información pública del gimnasio. [validar]</p>
        </div>
        <table className="reveal w-full border-collapse text-left">
          <caption className="sr-only">Horario semanal de Olympic Gym</caption>
          <tbody>
            {ORDEN.map((d) => (
              <tr key={d} className={cn('border-b border-border', d === hoy && 'bg-surface')} aria-current={d === hoy ? 'date' : undefined}>
                <th scope="row" className={cn('py-4 pl-4 font-semibold', d === hoy && 'border-l-4 border-accent')}>
                  {DIAS[d]}
                  {d === hoy && <span className="ml-2 text-sm font-normal text-muted">(hoy)</span>}
                </th>
                <td className={cn('py-4 pr-4 text-right tabular-nums', !horario[d] && 'text-muted')}>{tramoTexto(horario[d])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
