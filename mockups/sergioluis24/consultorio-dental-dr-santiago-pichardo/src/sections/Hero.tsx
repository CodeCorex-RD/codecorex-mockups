import retrato from '../assets/doctor-retrato.jpg?w=480;800;1200&as=picture'
import { site } from '../content'
import { ToothPortrait } from './Tooth'
import { Icon, Pic, waLink } from './ui'

/**
 * Hero partido: titular en texto real (P1: hoy es una imagen cortada a 1440px) y WhatsApp en el
 * primer pantallazo también en móvil. A la derecha, el rasgo: el retrato con la silueta del diente.
 * Sin animación de entrada en el texto: el LCP no espera.
 */
export function Hero() {
  const h = site.hero
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-bg pb-section pt-8 md:pt-12">
      <div className="container-page grid items-center gap-12 md:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <p className="kicker">{h.kicker}</p>
          <h1 id="hero-title" className="mt-5 text-4xl text-text">
            {h.title} <span className="display-em">{h.titleEm}</span>
          </h1>
          <p className="mt-6 max-w-narrow text-lg text-muted">{h.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={waLink(site.whatsapp, site.waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
              <Icon name="whatsapp" /> {site.cta}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
            <a href={`tel:+1${site.phone.replace(/\D/g, '')}`} className="btn btn-ghost">
              <Icon name="phone" className="size-4" /> {h.secondary}
            </a>
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-muted">
            <Icon name="star" className="size-4 text-primary" />
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="inline-block py-2 link-underline">
              {h.trust}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </p>
        </div>
        <ToothPortrait reveal={false} className="mx-auto aspect-17/20 w-full max-w-md md:max-w-none">
          <Pic image={{ src: retrato, alt: h.alt }} priority sizes="(min-width: 768px) 42vw, 90vw" />
        </ToothPortrait>
      </div>
    </section>
  )
}
