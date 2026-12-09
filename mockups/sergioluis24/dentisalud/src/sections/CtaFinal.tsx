import type { CtaFinalProps } from './types'
import { A, BgVideo, Icon, SmileDivider } from './ui'

/**
 * CTA final.
 * - band: franja de color de marca a todo el ancho con el CTA principal.
 * - split: titular grande a la izquierda y acciones a la derecha, sobre fondo inverso.
 */
interface Fondo {
  /** Vídeo decorativo de fondo (solo variante band) y su imagen fija. */
  video?: { src: string; poster: string }
}

export function CtaFinal({ variant = 'band', id = 'cta', eyebrow, title, intro, primaryCta, secondaryCta, video }: CtaFinalProps & Fondo) {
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
    <section id={id} className="relative isolate overflow-hidden bg-primary py-section text-on-primary">
      {video && (
        <>
          <BgVideo src={video.src} poster={video.poster} className="absolute inset-0 -z-20 size-full object-cover" />
          {/* Capa oscura de marca al 75 %: el texto blanco mantiene ≥ 6:1 incluso sobre un fotograma blanco */}
          <div className="absolute inset-0 -z-10 bg-inverse/75" aria-hidden="true" />
        </>
      )}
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
