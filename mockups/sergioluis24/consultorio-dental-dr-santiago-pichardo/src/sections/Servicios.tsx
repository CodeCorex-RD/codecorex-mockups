import { site } from '../content'
import { Head } from './Head'

/**
 * Los 9 tratamientos en filas editoriales, agrupados en 3 áreas (P2: hoy una frase genérica cada
 * uno). Variante "rows" por el eje editorial; sin iconos de stock ni tarjetas.
 */
export function Servicios() {
  const s = site.servicios
  let n = 0
  return (
    <section id="tratamientos" aria-labelledby="servicios-title" className="bg-bg py-section">
      <div className="container-page">
        <Head kicker={s.kicker} title={s.title} intro={s.intro} id="servicios-title" />
        <div className="space-y-14 md:space-y-20">
          {s.grupos.map((g) => (
            <div key={g.title} className="grid gap-6 lg:grid-cols-[16rem_1fr] lg:gap-16">
              <h3 className="reveal text-lg text-primary lg:pt-6">{g.title}</h3>
              <ul>
                {g.items.map((it) => {
                  n += 1
                  return (
                    <li key={it.name} className="service-row reveal grid gap-2 py-6 sm:grid-cols-[3rem_14rem_1fr] sm:gap-6">
                      <span aria-hidden="true" className="tabular font-display text-xl text-muted">
                        {String(n).padStart(2, '0')}
                      </span>
                      <h4 className="text-lg font-bold text-text">{it.name}</h4>
                      <p className="text-muted">{it.text}</p>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
