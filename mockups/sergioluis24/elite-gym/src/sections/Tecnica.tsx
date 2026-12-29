import type { ImageRef } from './types'
import { FotoAngulo } from './Angulo'
import { SectionHead } from './ui'

interface Props { image: ImageRef; title: string; intro: string; ideas: readonly { title: string; text: string }[] }

export function Tecnica({ image, title, intro, ideas }: Props) {
  return (
    <section id="tecnica" className="py-section">
      <div className="container-page grid items-center gap-12 xl:grid-cols-2">
        <div>
          <SectionHead title={title} intro={intro} className="mb-8" />
          <dl className="divide-y divide-border border-y border-border">
            {ideas.map((i) => (
              <div key={i.title} className="reveal py-5">
                <dt className="display text-lg">{i.title}</dt>
                <dd className="mt-1 text-muted">{i.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="reveal">
          <FotoAngulo
            image={image}
            sizes="(min-width: 1280px) 34rem, 100vw"
            ancho={950}
            alto={800}
            vertice={[220, 570]}
            a={[410, 800]}
            b={[620, 410]}
            radio={150}
            cifra
            className="aspect-6/5"
          />
          <span className="losa-fina" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
