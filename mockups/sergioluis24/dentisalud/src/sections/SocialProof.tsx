import type { SocialProofProps } from './types'
import { Icon, SectionHead, idx } from './ui'

/**
 * Prueba social. Solo datos reales (✅ en el brief).
 * - stats: fila de 3–4 cifras grandes.
 * - rating: nota de reseñas públicas + cita corta.
 * - badges: garantías o certificaciones en texto (sin logos de terceros).
 */
export function SocialProof({ variant = 'stats', id, eyebrow, title, intro, stats = [], rating, badges = [] }: SocialProofProps) {
  return (
    <section id={id} aria-label={title ?? 'Prueba social'} className="border-y border-border bg-surface py-12 md:py-16">
      <div className="container-page">
        <SectionHead eyebrow={eyebrow} title={title} intro={intro} />
        {variant === 'stats' && (
          <dl className="stagger grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className="reveal flex flex-col" style={idx(i)}>
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className="order-first font-display text-4xl tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {variant === 'rating' && rating && (
          <figure className="reveal grid items-center gap-6 md:grid-cols-[auto_1fr] md:gap-12">
            <div>
              <p className="font-display text-5xl tabular-nums">{rating.score}</p>
              <p className="mt-1 flex gap-0.5 text-accent" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" className="size-5" />)}
              </p>
              <p className="mt-2 text-sm text-muted">
                {rating.count} reseñas en {rating.source}
              </p>
            </div>
            {rating.quote && (
              <blockquote className="border-l-2 border-accent pl-6">
                <p className="font-display text-xl">“{rating.quote}”</p>
                {rating.author && <figcaption className="mt-3 text-sm text-muted">{rating.author}</figcaption>}
              </blockquote>
            )}
          </figure>
        )}
        {variant === 'badges' && (
          <ul className="stagger flex flex-wrap gap-3">
            {badges.map((b, i) => (
              <li key={b} className="reveal inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium" style={idx(i)}>
                <Icon name="check" className="size-4 text-primary" />
                {b}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
