import { useState } from 'react'
import eleon from '../assets/sucursal-eleon-fachada.jpg?w=480;900&as=picture'
import centro from '../assets/sucursal-centro-espera.jpg?w=480;960&as=picture'
import { site } from '../content'
import { Head } from './Head'
import { Icon, Pic, cn, waLink } from './ui'

const fotos = { eleon, centro }

/** Selector de sucursal: dirección, horario, cómo llegar y WhatsApp con la sede ya indicada. */
export function Sucursales() {
  const s = site.sucursales
  const [sel, setSel] = useState(0)
  const suc = s.list[sel]

  return (
    <section id="sucursales" aria-labelledby="sucursales-title" className="bg-surface-2 py-section">
      <div className="container-page">
        <Head kicker={s.kicker} title={s.title} intro={s.intro} id="sucursales-title" />
        <div className="reveal grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div className="frame frame--lg frame--photo">
            <Pic image={{ src: fotos[suc.key], alt: suc.alt }} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-3/2 w-full object-cover" />
          </div>
          <div>
            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Elige una sucursal">
              {s.list.map((x, i) => (
                <button
                  key={x.key}
                  type="button"
                  aria-pressed={i === sel}
                  onClick={() => setSel(i)}
                  className={cn('btn', i === sel ? 'bg-primary text-on-primary' : 'bg-surface text-text hover:bg-border')}
                >
                  {x.name}
                </button>
              ))}
            </div>
            <div className="mt-8" aria-live="polite">
              <h3 className="text-2xl font-semibold text-text">Sucursal {suc.name}</h3>
              <p className="mt-3 flex gap-2 text-muted">
                <Icon name="pin" className="mt-1 size-5 shrink-0 text-primary-ink" />
                {suc.address}
              </p>
              {suc.rating && (
                <p className="mt-2 flex gap-2 text-muted">
                  <Icon name="star" className="mt-1 size-5 shrink-0 text-accent-ink" />
                  <span>
                    <strong className="font-semibold text-text">{site.rating.value}</strong> en Google · {site.rating.count} reseñas
                  </span>
                </p>
              )}
              <table className="mt-6 w-full text-left">
                <caption className="sr-only">Horario de atención</caption>
                <tbody>
                  {s.horario.map((h) => (
                    <tr key={h.dias} className="border-t border-border">
                      <th scope="row" className="py-3 pr-4 font-semibold text-text">{h.dias}</th>
                      <td className="py-3 text-muted">{h.horas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={waLink(site.whatsapp, `Hola, quiero una cita en la sucursal ${suc.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-lift">
                  <Icon name="whatsapp" /> Escribir a esta sucursal
                  <span className="sr-only"> (se abre en otra pestaña)</span>
                </a>
                <a href={suc.maps} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <Icon name="pin" /> Cómo llegar
                  <span className="sr-only"> a la sucursal {suc.name} en Google Maps (se abre en otra pestaña)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
