import { site } from '../content'
import { Head } from './Head'
import { Icon } from './ui'

/** Dirección, horario, cómo llegar y seguros (P2: hoy "Como llegar" sin mapa ni enlace). */
export function Ubicacion() {
  const u = site.ubicacion
  return (
    <section id="ubicacion" aria-labelledby="ubicacion-title" className="bg-surface py-section">
      <div className="container-page">
        <Head kicker={u.kicker} title={u.title} id="ubicacion-title" />
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
          <div className="reveal bg-surface p-8">
            <h3 className="flex items-center gap-2 text-lg text-text">
              <Icon name="pin" className="size-5 text-primary" /> Dirección
            </h3>
            <address className="mt-4 not-italic text-muted">
              {u.address.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
            <a href={site.maps} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 py-2 font-bold text-primary link-underline">
              {u.mapsLabel} <Icon name="arrow" className="size-4" />
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </div>
          <div className="reveal bg-surface p-8">
            <h3 className="flex items-center gap-2 text-lg text-text">
              <Icon name="clock" className="size-5 text-primary" /> Horario
            </h3>
            <dl className="mt-4 space-y-3">
              {u.horario.map((h) => (
                <div key={h.dias}>
                  <dt className="font-bold text-text">{h.dias}</dt>
                  <dd className="tabular text-muted">{h.horas}</dd>
                </div>
              ))}
            </dl>
            <a href={`tel:+1${site.phone.replace(/\D/g, '')}`} className="mt-5 inline-flex items-center gap-2 py-2 font-bold text-primary link-underline">
              <Icon name="phone" className="size-4" /> {site.phone}
            </a>
          </div>
          <div className="reveal bg-surface p-8">
            <h3 className="flex items-center gap-2 text-lg text-text">
              <Icon name="check" className="size-5 text-primary" /> {u.seguros.title}
            </h3>
            <p className="mt-4 text-muted">{u.seguros.text}</p>
            <p className="mt-3 text-sm text-muted">{u.seguros.lista}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
