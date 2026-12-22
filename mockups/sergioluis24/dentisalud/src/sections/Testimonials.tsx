import type { Link, Testimonial, TestimonialsProps } from './types'
import { A, Icon, SectionHead, cn, idx } from './ui'

/**
 * Testimonios. Si vienen de reseñas públicas, `source` lo indica ("Reseña en Google").
 * - quotes: columnas tipo masonry con citas de distinto largo.
 * - featured: una cita grande y el resto en una fila debajo.
 */
function Quote({ t, big = false }: { t: Testimonial; big?: boolean }) {
  return (
    <figure className={cn('flex h-full flex-col', !big && 'rounded-md border border-border bg-surface p-6')}>
      <blockquote className={cn('flex-1', big ? 'font-display text-3xl leading-snug' : 'text-lg')}>
        <p>“{t.quote}”</p>
      </blockquote>
      {/* Nombre grande en display: da presencia a la persona que recomienda (pedido del equipo) */}
      <figcaption className="mt-6 border-t border-border pt-4">
        <span className="block font-display text-xl font-semibold leading-snug">{t.author}</span>
        {(t.role || t.source) && <span className="mt-1 block text-sm text-muted">{[t.role, t.source].filter(Boolean).join(' · ')}</span>}
      </figcaption>
    </figure>
  )
}

export function Testimonials({ variant = 'quotes', id = 'testimonios', eyebrow, title, intro, items, cta }: TestimonialsProps & { cta?: Link }) {
  return (
    <section id={id} className="py-section">
      <div className="container-page">
        <SectionHead eyebrow={eyebrow} title={title} intro={intro} />
        {variant === 'quotes' ? (
          <ul className="stagger columns-1 gap-6 md:columns-2 lg:columns-3">
            {items.map((t, i) => (
              <li key={t.author} className="reveal mb-6 break-inside-avoid" style={idx(i)}>
                <Quote t={t} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid gap-12">
            {items[0] && (
              <div className="reveal max-w-4xl border-l-4 border-accent pl-8">
                <Quote t={items[0]} big />
              </div>
            )}
            <ul className="stagger grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.slice(1).map((t, i) => (
                <li key={t.author} className="reveal" style={idx(i)}>
                  <Quote t={t} />
                </li>
              ))}
            </ul>
          </div>
        )}
        {/* Patrón hero-testimonials-cta (ui-ux-pro-max): el CTA se repite justo después de la prueba social */}
        {cta && (
          <div className="reveal mt-10">
            <A link={cta} className="btn btn-accent">
              <Icon name="whatsapp" /> {cta.label}
            </A>
          </div>
        )}
      </div>
    </section>
  )
}
