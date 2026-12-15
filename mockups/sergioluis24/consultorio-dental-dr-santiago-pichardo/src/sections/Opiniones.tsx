import { site } from '../content'
import { Head } from './Head'
import { Icon } from './ui'

/**
 * Prueba social solo verificable (anti-patrón "No testimonials" y P0 de los testimonios inventados):
 * la recomendación de Facebook con enlace y la nota de Google pendiente de confirmar. Sin citas
 * hasta que el cliente autorice reseñas reales.
 */
export function Opiniones() {
  const o = site.opiniones
  return (
    <section id="opiniones" aria-labelledby="opiniones-title" className="bg-bg py-section">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-16">
        <Head kicker={o.kicker} title={o.title} intro={o.intro} id="opiniones-title" />
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="reveal rounded-md border border-border bg-surface p-8">
            <p className="font-display text-5xl text-text">{o.facebook.value}</p>
            <p className="mt-3 text-lg font-bold text-text">{o.facebook.label}</p>
            <p className="mt-1 text-muted">{o.facebook.detail}</p>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 py-2 font-bold text-primary link-underline">
              {o.facebook.cta} <Icon name="arrow" className="size-4" />
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </div>
          <div className="reveal rounded-md border border-dashed border-border bg-surface p-8">
            <p className="font-display text-5xl text-muted">{o.google.value}</p>
            <p className="mt-3 text-lg font-bold text-text">{o.google.label}</p>
            <p className="mt-1 text-muted">{o.google.detail}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
