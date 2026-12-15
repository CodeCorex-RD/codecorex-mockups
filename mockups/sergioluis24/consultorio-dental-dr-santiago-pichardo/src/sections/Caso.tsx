import { useState } from 'react'
import type { CSSProperties } from 'react'
import antes from '../assets/caso-antes.jpg?w=640;1280&format=webp&as=picture'
import despues from '../assets/caso-despues.jpg?w=640;1280&format=webp&as=picture'
import { site } from '../content'
import { Head } from './Head'

const srcSet = (p: { sources: Record<string, string> }) => Object.values(p.sources)[0]

/**
 * El caso real de la portada del sitio, con comparador (los casos de stock con nombres falsos se
 * retiran: P0). El control es un <input type="range"> nativo: teclado y lector de pantalla sin
 * código extra. Único bloque oscuro de la página.
 */
export function Caso() {
  const c = site.caso
  const [pos, setPos] = useState(50)
  return (
    <section id="caso" aria-labelledby="caso-title" className="bg-inverse py-section text-on-inverse">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-16">
        <div>
          <Head kicker={c.kicker} title={c.title} intro={c.intro} id="caso-title" dark className="mb-6 md:mb-6" />
          <p className="reveal text-sm text-muted-inverse">{c.note}</p>
        </div>
        <figure className="reveal">
          <div className="compare aspect-2/1 w-full overflow-hidden rounded-md" style={{ '--pos': `${pos}%` } as CSSProperties}>
            <img src={antes.img.src} srcSet={srcSet(antes)} sizes="(min-width: 1024px) 50vw, 92vw" alt={c.antesAlt} width={antes.img.w} height={antes.img.h} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            <div className="compare__after">
              <img src={despues.img.src} srcSet={srcSet(despues)} sizes="(min-width: 1024px) 50vw, 92vw" alt={c.despuesAlt} width={despues.img.w} height={despues.img.h} loading="lazy" decoding="async" className="size-full object-cover" />
            </div>
            <span aria-hidden="true" className="absolute left-3 top-3 rounded-sm bg-inverse px-2 py-1 text-xs font-bold text-on-inverse">Antes</span>
            <span aria-hidden="true" className="absolute right-3 top-3 rounded-sm bg-accent px-2 py-1 text-xs font-bold text-on-accent">Después</span>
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
              aria-label={`Comparar antes y después: ${c.label}`}
              aria-valuetext={`${100 - pos} % de la foto de después visible`}
            />
          </div>
          <figcaption className="mt-4 text-muted-inverse">{c.label}</figcaption>
        </figure>
      </div>
    </section>
  )
}
