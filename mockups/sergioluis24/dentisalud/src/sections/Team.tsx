import type { ImageRef } from './types'
import { Pic, SectionHead, idx } from './ui'

/**
 * Equipo (sección propia de Dentisalud, no está en el catálogo).
 * La marca se vende con personas: las dos directoras con foto y el resto del equipo
 * en una lista con su especialidad. Sin mayúsculas sostenidas (hallazgo P1 del sitio actual).
 */
interface Lead { name: string; role: string; since: string; image: ImageRef }
interface Member { name: string; role: string }

interface TeamProps {
  id?: string
  eyebrow?: string
  title?: string
  intro?: string
  leads: Lead[]
  others: readonly Member[]
  note?: string
}

export function Team({ id = 'equipo', eyebrow, title, intro, leads, others, note }: TeamProps) {
  return (
    <section id={id} className="border-y border-border bg-surface py-section">
      <div className="container-page">
        <SectionHead eyebrow={eyebrow} title={title} intro={intro} />
        <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
          <ul className="stagger grid gap-6 sm:grid-cols-2">
            {leads.map((p, i) => (
              <li key={p.name} className="reveal overflow-hidden rounded-md border border-border bg-bg" style={idx(i)}>
                <Pic image={p.image} sizes="220px" className="aspect-4/5 w-full object-cover object-top" />
                <div className="p-6">
                  <h3 className="text-xl">{p.name}</h3>
                  <p className="mt-1 font-semibold text-primary">{p.role}</p>
                  <p className="mt-2 text-sm text-muted">{p.since}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="reveal">
            <h3 className="text-xl">Y el resto del equipo</h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {others.map((m) => (
                <li key={m.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4">
                  <span className="font-semibold">{m.name}</span>
                  <span className="text-sm text-muted">{m.role}</span>
                </li>
              ))}
            </ul>
            {note && <p className="mt-4 text-sm text-muted">{note}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
