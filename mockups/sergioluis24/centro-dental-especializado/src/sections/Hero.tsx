import hero from '../assets/hero-doctoras.jpg?w=480;720;1024&as=picture'
import { site } from '../content'
import { Icon, Pic, waLink } from './ui'

/**
 * Hero partido: titular sobre fondo sólido (P0 del sitio actual: texto blanco sobre foto clara)
 * y foto real del equipo con el encuadre clínico. Los datos van en el texto, sin fila de cifras
 * (recurso de Dentisalud). El hero no se revela con animación: es el LCP.
 */
export function Hero() {
  const h = site.hero
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-surface-2">
      <div className="container-page grid items-center gap-10 py-12 md:grid-cols-[1.15fr_1fr] md:gap-16 md:py-20">
        <div>
          <p className="kicker">{h.kicker}</p>
          <h1 id="hero-title" className="mt-5 text-4xl font-semibold text-text md:text-5xl">
            {h.title}
          </h1>
          <p className="mt-6 max-w-narrow text-lg text-muted">{h.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink(site.whatsapp, site.waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-lift">
              <Icon name="whatsapp" /> {h.cta}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
            <a href="#servicios" className="btn btn-ghost">
              {h.secondary}
            </a>
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span className="flex text-accent-ink" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" className="size-4" />
              ))}
            </span>
            <span>
              <strong className="font-semibold text-text">{site.rating.value} en Google</strong> · {site.rating.count} reseñas ({site.rating.where})
            </span>
          </p>
        </div>
        <div className="frame frame--lg frame--photo mx-auto w-full max-w-md md:max-w-none">
          <Pic image={{ src: hero, alt: h.alt }} priority sizes="(min-width: 768px) 40vw, 90vw" className="aspect-4/5 w-full object-cover object-top" />
        </div>
      </div>
    </section>
  )
}
