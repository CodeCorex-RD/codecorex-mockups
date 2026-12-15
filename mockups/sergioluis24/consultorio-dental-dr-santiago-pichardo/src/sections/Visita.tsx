import { site } from '../content'
import { Head } from './Head'
import { Icon, idx, waLink } from './ui'

/** Primera visita en 3 pasos (miedo al presupuesto sorpresa) + CTA a mitad de página. */
export function Visita() {
  const v = site.visita
  return (
    <section id="visita" aria-labelledby="visita-title" className="bg-surface py-section">
      <div className="container-page">
        <Head kicker={v.kicker} title={v.title} id="visita-title" />
        <ol className="stagger grid gap-10 md:grid-cols-3 md:gap-8">
          {v.steps.map((s, i) => (
            <li key={s.title} className="reveal border-t border-text pt-6" style={idx(i)}>
              <span aria-hidden="true" className="tabular font-display text-4xl text-primary">
                {i + 1}
              </span>
              <h3 className="mt-3 text-xl text-text">{s.title}</h3>
              <p className="mt-3 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="reveal mt-14">
          <a href={waLink(site.whatsapp, site.waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
            <Icon name="whatsapp" /> {site.cta}
            <span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
