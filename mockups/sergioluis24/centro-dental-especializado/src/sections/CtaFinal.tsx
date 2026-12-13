import { site } from '../content'
import { Icon, idx, waLink } from './ui'

/** Cierre: los tres pasos de la cita y las dos vías de contacto, en el azul de la marca. */
export function CtaFinal() {
  const c = site.cta
  return (
    <section aria-labelledby="cta-title" className="bg-primary py-section text-on-primary">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div className="reveal on-dark">
          <p className="kicker">{c.kicker}</p>
          <h2 id="cta-title" className="mt-4 text-4xl font-semibold">{c.title}</h2>
          <p className="mt-4 text-lg">{c.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink(site.whatsapp, site.waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-lift">
              <Icon name="whatsapp" /> {site.hero.cta}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
            <a href={`tel:+1${site.phone.replace(/\D/g, '')}`} className="btn bg-surface text-primary-ink hover:bg-surface-2">
              <Icon name="phone" /> Llamar al {site.phone}
            </a>
          </div>
        </div>
        <ol className="stagger grid gap-4 sm:grid-cols-3">
          {c.steps.map((s, i) => (
            <li key={s.title} className="reveal border-t-2 border-accent pt-5" style={idx(i)}>
              <span className="font-display text-sm font-semibold">Paso {i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
