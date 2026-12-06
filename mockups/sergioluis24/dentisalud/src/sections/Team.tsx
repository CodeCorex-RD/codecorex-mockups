import type { ImageRef } from './types'
import { Pic, SectionHead, cn, idx } from './ui'

/**
 * Equipo (sección propia de Dentisalud, no está en el catálogo).
 * La marca se vende con personas: las siete doctoras con foto, nombre y especialidad.
 * Las dos directoras van primero y llevan su cargo destacado. Sin mayúsculas sostenidas
 * (hallazgo P1 del sitio actual).
 */
interface Member {
  name: string
  role: string
  /** Cargo en la clínica (directoras); se resalta en color de marca. */
  title?: string
  since?: string
  /** Frase personal de la doctora (de su ficha en el sitio de la clínica). */
  quote?: string
  image: ImageRef
}

interface TeamProps {
  id?: string
  eyebrow?: string
  title?: string
  intro?: string
  members: Member[]
  note?: string
}

export function Team({ id = 'equipo', eyebrow, title, intro, members, note }: TeamProps) {
  return (
    <section id={id} className="border-y border-border bg-surface py-section">
      <div className="container-page">
        <SectionHead eyebrow={eyebrow} title={title} intro={intro} />
        <ul className="stagger grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {members.map((p, i) => (
            <li key={p.name} className={cn('reveal flex flex-col overflow-hidden rounded-md border bg-bg', p.title ? 'border-primary' : 'border-border')} style={idx(i)}>
              <Pic image={p.image} sizes="(min-width: 1024px) 220px, 45vw" className="aspect-4/5 w-full object-cover object-top" />
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <h3 className="text-lg leading-snug">{p.name}</h3>
                {p.title && <p className="mt-1 text-sm font-semibold text-primary">{p.title}</p>}
                <p className="mt-1 text-sm text-muted">{p.role}</p>
                {p.quote && (
                  <blockquote className="mt-3 border-l-2 border-accent pl-3 text-sm leading-snug text-text">
                    <p>“{p.quote}”</p>
                  </blockquote>
                )}
                {p.since && <p className="mt-auto pt-3 text-xs text-muted">{p.since}</p>}
              </div>
            </li>
          ))}
        </ul>
        {note && <p className="mt-6 text-sm text-muted">{note}</p>}
      </div>
    </section>
  )
}
