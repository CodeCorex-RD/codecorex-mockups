import { site } from '../content'
import { Icon, waLink } from './ui'

/** CTA final en el azul de la marca (bloque de color; el footer oscuro va separado por un borde). */
export function CtaFinal() {
  const f = site.final
  return (
    <section aria-labelledby="final-title" className="bg-primary py-section text-on-primary">
      <div className="container-page grid items-end gap-10 md:grid-cols-[1.3fr_1fr]">
        <div className="reveal">
          <h2 id="final-title" className="text-4xl">{f.title}</h2>
          <p className="mt-5 max-w-narrow text-lg">{f.text}</p>
        </div>
        <div className="reveal flex flex-col gap-3 md:items-end">
          <a href={waLink(site.whatsapp, site.waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-accent w-full md:w-auto">
            <Icon name="whatsapp" /> {site.cta}
            <span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
          <a href={`tel:+1${site.phone.replace(/\D/g, '')}`} className="inline-flex items-center gap-2 py-2 font-bold link-underline">
            <Icon name="phone" className="size-4" /> o llame al {site.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
