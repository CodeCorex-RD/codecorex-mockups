import { DIAS, tramoTexto, type Estado } from '../lib/horario'
import type { DiaSemana, Tramo } from '../content'
import type { Link } from './types'
import { A, Icon, cn } from './ui'

const SEMANA: readonly DiaSemana[] = [1, 2, 3, 4, 5, 6, 0]

interface Props { title: string; text: string; horario: Record<DiaSemana, Tramo | null>; estado: Estado; cta: Link; llamar: Link; mapsUrl: string }

/** Planta de calle: cierre en el amarillo de la fachada, con la dirección como protagonista. */
export function Calle({ title, text, horario, estado, cta, llamar, mapsUrl }: Props) {
  return (
    <section id="calle" className="bg-accent text-on-accent">
      <span className="losa" aria-hidden="true" />
      <div className="container-page pb-section pt-8">
        <h2 className="text-5xl">{title}</h2>
        <div className="mt-8 grid gap-12 xl:grid-cols-2">
          <div>
            <p className="max-w-narrow text-lg">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <A link={cta} className="btn bg-inverse text-on-inverse hover:bg-inverse-2"><Icon name="whatsapp" />{cta.label}</A>
              <A link={{ label: 'Cómo llegar', href: mapsUrl, external: true }} className="btn border border-current"><Icon name="pin" />Cómo llegar</A>
              <A link={llamar} className="btn border border-current"><Icon name="phone" />{llamar.label}</A>
            </div>
          </div>
          <div>
            <h3 className="text-xl">Horario</h3>
            <p className="mt-1 font-semibold">{estado.texto}</p>
            <table className="mt-4 w-full border-collapse">
              <tbody>
                {SEMANA.map((d) => (
                  <tr key={d} className={cn('border-t border-current', d === estado.hoy && 'bg-inverse text-on-inverse')}>
                    <th scope="row" className="px-3 py-2.5 text-left font-semibold">
                      {DIAS[d]}
                      {d === estado.hoy ? <span className="font-normal"> (hoy)</span> : null}
                    </th>
                    <td className="px-3 py-2.5 text-right tabular-nums">{tramoTexto(horario[d])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
