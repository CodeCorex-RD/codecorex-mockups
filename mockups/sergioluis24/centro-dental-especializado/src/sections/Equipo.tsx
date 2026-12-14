import { useState } from 'react'
import { site } from '../content'
import type { EspKey } from '../content'
import { Head } from './Head'
import { cn } from './ui'

// Retratos del sitio del cliente, recortados a 4:5 (640px). imagetools genera 320 y 640 en AVIF/WebP/JPG.
type Pict = { sources: Record<string, string>; img: { src: string; w: number; h: number } }
const retratos = import.meta.glob<Pict>('../assets/equipo-*.jpg', { eager: true, import: 'default', query: { w: '320;640', as: 'picture' } })
const retrato = (key: string) => retratos[`../assets/equipo-${key}.jpg`]

/** Los 16 especialistas con nombre y especialidad, filtrables (P2: estaban en una página aparte). */
export function Equipo() {
  const e = site.equipo
  const [filtro, setFiltro] = useState<'todos' | EspKey>('todos')
  const visibles = e.personas.filter((p) => filtro === 'todos' || p.esp.includes(filtro))

  return (
    <section id="equipo" aria-labelledby="equipo-title" className="bg-bg py-section">
      <div className="container-page">
        <Head kicker={e.kicker} title={e.title} intro={e.intro} id="equipo-title" />
        <div className="reveal -mx-gutter flex gap-2 overflow-x-auto px-gutter pb-2 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filtrar por especialidad">
          {e.filtros.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={filtro === f.key}
              onClick={() => setFiltro(f.key as 'todos' | EspKey)}
              className={cn(
                'btn shrink-0 whitespace-nowrap rounded-full px-4 text-sm',
                filtro === f.key ? 'bg-text text-on-inverse' : 'btn-ghost',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {visibles.length} especialistas
        </p>
        {/* Móvil: carrusel horizontal con snap (16 retratos en columna alargaban la página ~2.000px). sm+: rejilla. */}
        <ul className="-mx-gutter mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-gutter pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-x-4 sm:gap-y-8 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4" aria-label="Especialistas (desliza para ver más)" tabIndex={0}>
          {visibles.map((p) => {
            const r = retrato(p.key)
            return (
              <li key={p.key} className="w-3/5 shrink-0 snap-start sm:w-auto">
                <div className="frame frame--photo bg-surface-2">
                  <picture>
                    {Object.entries(r.sources).map(([fmt, set]) => (
                      <source key={fmt} type={`image/${fmt}`} srcSet={set} sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw" />
                    ))}
                    <img src={r.img.src} width={r.img.w} height={r.img.h} alt={`${p.name}, ${p.role}`} loading="lazy" decoding="async" className="aspect-4/5 w-full object-cover object-top" />
                  </picture>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-text">{p.name}</h3>
                <p className="text-sm text-muted">{p.role}</p>
              </li>
            )
          })}
        </ul>
        <p className="mt-10 text-sm text-muted">{e.note}</p>
      </div>
    </section>
  )
}
