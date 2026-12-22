import type { ServicesProps } from './types'
import { A, Icon, Pic, SectionHead, cn, idx } from './ui'

/**
 * Servicios o productos.
 * - grid: tarjetas con foto (2–3 columnas); el título es el enlace (toda la tarjeta clicable).
 * - rows: filas alternas imagen/texto, para 3–4 servicios con peso.
 * - menu: lista de precios tipo carta (restaurantes, barberías, talleres).
 */
export function Services({ variant = 'grid', id = 'servicios', eyebrow, title, intro, items }: ServicesProps) {
  return (
    <section id={id} className="py-section">
      <div className="container-page">
        <SectionHead eyebrow={eyebrow} title={title} intro={intro} />

        {variant === 'grid' && (
          <ul className="stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((s, i) => (
              <li key={s.title} className="reveal group relative flex flex-col overflow-hidden rounded-md border border-border bg-surface" style={idx(i)}>
                {s.image && (
                  <div className="overflow-hidden">
                    <Pic image={s.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-3/2 w-full object-cover transition-transform duration-(--dur-slow) ease-out group-hover:scale-103" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl">
                    {s.link ? (
                      <a href={s.link.href} className="after:absolute after:inset-0">
                        {s.title}
                      </a>
                    ) : (
                      s.title
                    )}
                  </h3>
                  <p className="mt-2 flex-1 text-muted">{s.text}</p>
                  {s.price && <p className="mt-4 font-semibold">{s.price}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}

        {variant === 'rows' && (
          <div className="grid gap-16 md:gap-24">
            {items.map((s, i) => (
              <article key={s.title} className="reveal grid items-center gap-8 md:grid-cols-2 md:gap-16">
                {s.image && <Pic image={s.image} sizes="(min-width: 768px) 50vw, 100vw" className={cn('aspect-4/3 w-full rounded-md object-cover', i % 2 === 1 && 'md:order-last')} />}
                <div>
                  <p className="font-display text-xl text-primary tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-2 text-2xl">{s.title}</h3>
                  <p className="mt-4 text-lg text-muted">{s.text}</p>
                  {s.price && <p className="mt-4 font-semibold">{s.price}</p>}
                  {s.link && (
                    <A link={s.link} className="mt-6 inline-flex items-center gap-2 font-semibold text-primary link-underline">
                      {s.link.label} <Icon name="arrow" className="size-4" />
                    </A>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {variant === 'menu' && (
          <ul className="max-w-narrow divide-y divide-border border-y border-border">
            {items.map((s) => (
              <li key={s.title} className="reveal grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5">
                <h3 className="text-lg font-semibold">{s.title}</h3>
                {s.price && <p className="font-display text-lg tabular-nums">{s.price}</p>}
                <p className="col-span-2 text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
