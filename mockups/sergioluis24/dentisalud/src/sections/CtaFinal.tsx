import type { CtaFinalProps } from './types'
import { A, Icon, SmileDivider } from './ui'

/**
 * CTA final.
 * - band: franja de color de marca a todo el ancho con el CTA principal.
 * - split: titular grande a la izquierda y acciones a la derecha, sobre fondo inverso.
 */
export function CtaFinal({ variant = 'band', id = 'cta', eyebrow, title, intro, primaryCta, secondaryCta }: CtaFinalProps) {
  if (variant === 'split') {
    return (
      <section id={id} className="bg-inverse py-section text-on-inverse">
        <div className="container-page grid items-end gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="reveal">
            {eyebrow && <p className="eyebrow mb-4 text-on-inverse/70">{eyebrow}</p>}
            <h2 className="text-4xl">{title}</h2>
            {intro && <p className="mt-4 max-w-xl text-lg text-on-inverse/80">{intro}</p>}
          </div>
          <div className="reveal flex flex-col gap-3">
            <A link={primaryCta} className="btn btn-accent">
              {primaryCta.label} <Icon name="arrow" className="size-4" />
            </A>
            {secondaryCta && <A link={secondaryCta} className="btn btn-ghost text-on-inverse" />}
          </div>
        </div>
      </section>
    )
  }
  return (
    <section id={id} className="bg-primary py-section text-on-primary">
      <div className="container-page reveal text-center">
        <SmileDivider className="mx-auto mb-6" />
        {eyebrow && <p className="eyebrow mb-4 text-on-primary/80">{eyebrow}</p>}
        <h2 className="mx-auto max-w-3xl text-4xl">{title}</h2>
        {intro && <p className="mx-auto mt-4 max-w-xl text-lg opacity-90">{intro}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <A link={primaryCta} className="btn btn-accent" />
          {secondaryCta && <A link={secondaryCta} className="btn btn-ghost text-on-primary" />}
        </div>
      </div>
    </section>
  )
}
