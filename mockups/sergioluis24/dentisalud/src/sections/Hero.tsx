import type { HeroProps } from './types'
import { A, Icon, Pic, cn, withSmile } from './ui'

/**
 * Hero. La imagen es la candidata a LCP: priority=true (eager + fetchpriority high).
 * - split: texto a la izquierda, imagen a la derecha que sangra hasta el borde en escritorio.
 * - fullbleed: imagen a pantalla completa, texto abajo a la izquierda sobre un degradado de legibilidad.
 * - statement: tipografía enorme, el dato `highlight` (p. ej. el teléfono) como protagonista; imagen secundaria.
 */
export function Hero({ variant = 'split', id = 'top', eyebrow, title, subtitle, primaryCta, secondaryCta, image, highlight, chips = [] }: HeroProps & { chips?: readonly string[] }) {
  const ctas = (
    <div className="mt-8 flex flex-wrap gap-3">
      <A link={primaryCta} className="btn btn-accent" />
      {secondaryCta && <A link={secondaryCta} className={cn('btn', variant === 'fullbleed' ? 'btn-ghost text-on-inverse' : 'btn-ghost')} />}
    </div>
  )

  if (variant === 'fullbleed') {
    return (
      <section id={id} className="relative isolate flex min-h-svh items-end overflow-hidden bg-inverse text-on-inverse">
        {image && <Pic image={image} priority sizes="100vw" className="absolute inset-0 -z-10 size-full object-cover" />}
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-inverse via-inverse/60 to-transparent" aria-hidden="true" />
        <div className="container-page pb-16 pt-32 md:pb-24">
          <div className="max-w-3xl">
            {eyebrow && <p className="eyebrow mb-4 text-on-inverse/80">{eyebrow}</p>}
            <h1 className="text-5xl">{title}</h1>
            <p className="mt-6 max-w-xl text-lg text-on-inverse/85">{subtitle}</p>
            {ctas}
          </div>
        </div>
      </section>
    )
  }

  if (variant === 'statement') {
    return (
      <section id={id} className="pb-section pt-32 md:pt-40">
        <div className="container-page grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            <h1 className="text-5xl">{title}</h1>
            <p className="mt-6 max-w-xl text-lg text-muted">{subtitle}</p>
            {ctas}
          </div>
          <div className="lg:col-span-4">
            {highlight && (
              <p className="whitespace-nowrap font-display text-2xl leading-none text-primary tabular-nums" aria-label={highlight}>
                {highlight}
              </p>
            )}
            {image && <Pic image={image} priority sizes="(min-width: 1024px) 30vw, 100vw" className="mt-6 aspect-4/5 w-full rounded-md object-cover" />}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id={id} className="overflow-hidden pb-section pt-28 md:pt-32">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[3fr_2fr]">
        <div>
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className="text-5xl">{withSmile(title)}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{subtitle}</p>
          {ctas}
          {/* Prueba social en el hero: ui-ux-pro-max marca "Hidden reviews" como anti-patrón del sector */}
          {chips.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Datos de la clínica">
              {chips.map((c) => (
                <li key={c} className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium">
                  <Icon name="check" className="size-4 text-primary" />
                  {c}
                </li>
              ))}
            </ul>
          )}
          {highlight && <p className="mt-6 text-sm text-muted">{highlight}</p>}
        </div>
        {image && (
          // Panel con el turquesa de la clínica detrás de la foto (que tiene fondo transparente) y un
          // degradado de transparente a negro abajo: funde el corte inferior de la foto con la ropa
          // negra de las doctoras. Es decorativo (aria-hidden) y no tapa caras.
          <div className="relative isolate overflow-hidden rounded-lg bg-linear-to-br from-accent to-primary">
            <Pic image={image} priority sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-square w-full object-contain object-bottom pt-6" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/75 via-black/30 to-transparent" aria-hidden="true" />
          </div>
        )}
      </div>
    </section>
  )
}
