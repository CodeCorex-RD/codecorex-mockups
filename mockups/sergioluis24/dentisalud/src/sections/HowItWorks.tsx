import type { HowItWorksProps } from './types'
import { SectionHead, UnsplashPic, idx } from './ui'
import type { UnsplashPhoto } from './ui'

/**
 * Cómo funciona (3–5 pasos).
 * - steps: fila horizontal en escritorio con línea que une los pasos.
 * - timeline: línea vertical con los pasos a la derecha (mejor con textos largos).
 */
export function HowItWorks({ variant = 'steps', id = 'como-funciona', eyebrow, title, intro, steps, photo }: HowItWorksProps & { photo?: UnsplashPhoto }) {
  return (
    <section id={id} className="py-section">
      <div className="container-page">
        <SectionHead eyebrow={eyebrow} title={title} intro={intro} />
        {/* Foto libre (Unsplash) a todo el ancho: ilustra el paso "Le evaluamos" */}
        {photo && (
          <UnsplashPic photo={photo} sizes="(min-width: 1152px) 72rem, 100vw" figureClassName="reveal mb-12" className="aspect-16/9 w-full rounded-md object-cover md:aspect-21/9" />
        )}
        {variant === 'steps' ? (
          <ol className="stagger grid gap-10 md:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal relative" style={idx(i)}>
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary font-display text-lg text-on-primary tabular-nums" aria-hidden="true">
                    {i + 1}
                  </span>
                  {i < steps.length - 1 && <span className="hidden h-px flex-1 bg-border md:block" aria-hidden="true" />}
                </div>
                <h3 className="mt-5 text-xl">
                  <span className="sr-only">Paso {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        ) : (
          <ol className="relative ml-6 max-w-narrow border-l border-border">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal relative pb-12 pl-10 last:pb-0">
                <span className="absolute -left-6 top-0 grid size-12 place-items-center rounded-full border border-border bg-bg font-display text-lg tabular-nums" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="pt-2 text-xl">
                  <span className="sr-only">Paso {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}
