import { useState } from 'react'
import type { CSSProperties } from 'react'
import { site } from '../content'
import { Head } from './Head'
import { cn } from './ui'

// Antes/después del sitio del cliente: la imagen original apila las dos fotos y se partió en dos.
const fotos = import.meta.glob<string>('../assets/caso-*.jpg', { eager: true, import: 'default' })
const foto = (key: string, cual: 'antes' | 'despues') => fotos[`../assets/caso-${key}-${cual}.jpg`]

/**
 * Comparador antes/después. El control es un <input type="range"> nativo sobre la imagen
 * (teclado y lectores de pantalla sin código extra); el CSS recorta la foto de "después".
 */
export function Casos() {
  const c = site.casos
  const [sel, setSel] = useState(0)
  const [pos, setPos] = useState(50)
  const caso = c.list[sel]

  return (
    <section id="casos" aria-labelledby="casos-title" className="bg-surface-2 py-section">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <div>
          <Head kicker={c.kicker} title={c.title} intro={c.intro} id="casos-title" />
          <div className="reveal flex flex-wrap gap-2 lg:flex-col lg:items-stretch" role="group" aria-label="Elige un caso">
            {c.list.map((k, i) => (
              <button
                key={k.key}
                type="button"
                aria-pressed={i === sel}
                onClick={() => {
                  setSel(i)
                  setPos(50)
                }}
                className={cn('btn justify-start', i === sel ? 'bg-primary text-on-primary' : 'bg-surface text-text hover:bg-border')}
              >
                {k.label}
              </button>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">{c.note}</p>
        </div>
        <figure className="reveal">
          <div className="frame frame--lg frame--photo">
            <div className="compare aspect-2/1 w-full bg-text" style={{ '--pos': `${pos}%` } as CSSProperties}>
              <img src={foto(caso.key, 'antes')} alt={`Antes: ${caso.text}`} width={960} height={460} loading="lazy" className="absolute inset-0 size-full object-cover" />
              <div className="compare__after">
                <img src={foto(caso.key, 'despues')} alt={`Después: ${caso.text}`} width={960} height={460} loading="lazy" className="size-full object-cover" />
              </div>
              <span aria-hidden="true" className="absolute left-14 top-4 rounded-sm bg-text px-2 py-1 text-xs font-semibold text-on-inverse">Antes</span>
              <span aria-hidden="true" className="absolute right-14 top-4 rounded-sm bg-accent px-2 py-1 text-xs font-semibold text-on-accent">Después</span>
              <span className="compare__line" />
              <span className="compare__knob">
                <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                  <path d="m9 6-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label={`Comparar antes y después: ${caso.label}`}
                aria-valuetext={`${100 - pos} % de la foto de después visible`}
              />
            </div>
          </div>
          <figcaption className="mt-4 text-muted">{caso.text}</figcaption>
        </figure>
      </div>
    </section>
  )
}
