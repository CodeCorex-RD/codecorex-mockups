import type { Estado } from '../lib/horario'
import type { ImageRef, Link } from './types'
import { FotoAngulo, Muro } from './Angulo'
import { A, Icon, cn } from './ui'

/** Escena a sangre con el titular en una tarjeta coral que pisa la losa (docs/brand.md). */
export function Hero({ title, subtitle, image, cta, llamar, estado }: { image: ImageRef; title: string; subtitle: string; cta: Link; llamar: Link; estado: Estado }) {
  return (
    <section className="relative bg-inverse">
      <div className="relative overflow-hidden lg:min-h-[92svh]">
        <Muro />
        <FotoAngulo
          image={image}
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          ancho={1040}
          alto={1200}
          vertice={[630, 775]}
          a={[440, 1030]}
          b={[430, 760]}
          radio={125}
          className="aspect-5/4 lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2"
        />
      </div>
      <span className="block h-1.5 bg-accent" aria-hidden="true" />
      <div className="bg-primary text-on-primary lg:absolute lg:bottom-0 lg:left-0 lg:w-1/2">
        <div className="px-gutter py-10 lg:p-12">
          <h1 className="text-4xl">{title}</h1>
          <p className="mt-5 max-w-narrow text-lg">{subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <A link={cta} className="btn btn-accent"><Icon name="whatsapp" />{cta.label}</A>
            <A link={llamar} className="btn border border-current hover:bg-primary-hover"><Icon name="phone" />{llamar.label}</A>
          </div>
          <p className="mt-6 flex items-center gap-2 font-semibold">
            <span className={cn('size-2.5 rounded-full', estado.abierto ? 'bg-accent' : 'border-2 border-current')} aria-hidden="true" />
            {estado.texto}
          </p>
        </div>
      </div>
    </section>
  )
}
