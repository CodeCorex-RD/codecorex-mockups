import type { Link } from './types'
import type { Picture } from './ui'
import { A, Icon, Pic, cn } from './ui'
import { CtaSalida } from './carril'

/**
 * Hero de Olympic Gym (brand.md → Estructura): titular a todo el ancho y, debajo, la foto en banda
 * horizontal cruzada por las líneas de carril. Indicador «Abierto ahora» con la hora de Santo Domingo.
 * Sin animación de entrada en el titular (LCP).
 */
export function Hero({ eyebrow, title, subtitle, cta, llamar, estado, image }: {
  eyebrow: string
  title: string
  subtitle: string
  cta: Link
  llamar: Link
  estado: { abierto: boolean; texto: string }
  image: { src: Picture; alt: string }
}) {
  return (
    <section id="top" className="pt-10 md:pt-16">
      <div className="container-page">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="max-w-5xl text-5xl">{title}</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-narrow text-lg text-muted">{subtitle}</p>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-3">
              <CtaSalida link={cta} />
              <A link={llamar} className="btn btn-ghost">
                <Icon name="phone" className="size-5" />
                {llamar.label}
              </A>
            </div>
            <p className="flex items-center gap-2 text-sm font-semibold" aria-live="polite">
              <span className={cn('dot', estado.abierto ? 'text-success' : 'text-muted')} aria-hidden="true" />
              <span className={estado.abierto ? 'text-success' : 'text-muted'}>{estado.texto}</span>
            </p>
          </div>
        </div>
      </div>
      <div className="relative mt-12 md:mt-16">
        <Pic image={image} priority sizes="100vw" className="aspect-4/3 w-full object-cover sm:aspect-21/9" />
        <span aria-hidden="true" className="lane lane-wide reveal absolute inset-x-0 bottom-8 md:bottom-12" />
      </div>
    </section>
  )
}
