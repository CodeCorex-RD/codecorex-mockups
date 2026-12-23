import { useRef, useState } from 'react'
import type { ImageRef } from './types'
import { Pic, SectionHead, cn } from './ui'

interface Nivel { id: number; nombre: string; titulo: string; items: readonly string[]; nota: string; image: ImageRef }

/**
 * Selector de nivel: el edificio en corte, con una planta por pestaña (patrón ARIA tabs vertical,
 * a partir de extras/Pestanas del catálogo). La losa se desliza bajo la planta elegida.
 */
export function Niveles({ title, intro, niveles }: { title: string; intro: string; niveles: readonly Nivel[] }) {
  const [activo, setActivo] = useState(0)
  const botones = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = niveles.length
    const mapa: Record<string, number> = { ArrowDown: (i + 1) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 }
    const sig = mapa[e.key]
    if (sig === undefined) return
    e.preventDefault()
    setActivo(sig)
    botones.current[sig]?.focus()
  }

  return (
    <section id="local" className="border-t border-border bg-surface py-section">
      <div className="container-page">
        <SectionHead title={title} intro={intro} />
        <div className="grid gap-8 md:grid-cols-2 md:gap-0">
          <div role="tablist" aria-label="Niveles del local" aria-orientation="vertical" className="relative grid grid-rows-2">
            {niveles.map((n, i) => (
              <button
                key={n.id}
                ref={(el) => {
                  botones.current[i] = el
                }}
                type="button"
                role="tab"
                id={`tab-nivel-${n.id}`}
                aria-selected={i === activo}
                aria-controls={`panel-nivel-${n.id}`}
                tabIndex={i === activo ? 0 : -1}
                onClick={() => setActivo(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  'flex min-h-36 items-center gap-5 px-6 pb-3 text-left transition-colors duration-(--dur-fast) md:px-8',
                  i === activo ? 'bg-inverse text-on-inverse' : 'bg-surface-2 text-text hover:bg-border',
                )}
              >
                <span className={cn('display text-5xl', i === activo && 'text-accent')} aria-hidden="true">{n.id}</span>
                <span>
                  <span className="block text-sm font-semibold">{n.nombre}</span>
                  <span className="display block text-xl">{n.titulo}</span>
                </span>
              </button>
            ))}
            <span className={cn('desliza pointer-events-none absolute inset-x-0 top-0 flex h-1/2 items-end', activo === 1 && 'translate-y-full')} aria-hidden="true">
              <span className="losa-fina w-full" />
            </span>
          </div>
          {niveles.map((n, i) => (
            <div
              key={n.id}
              role="tabpanel"
              id={`panel-nivel-${n.id}`}
              aria-labelledby={`tab-nivel-${n.id}`}
              hidden={i !== activo}
              tabIndex={0}
              className="border border-border"
            >
              <figure>
                <Pic image={n.image} sizes="(min-width: 768px) 36rem, 100vw" className="aspect-video w-full object-cover" />
                <figcaption className="px-6 pt-3 text-sm text-muted md:px-10">Foto de referencia, pendiente de la del local</figcaption>
              </figure>
              <div className="px-6 pb-6 pt-6 md:px-10">
              <p className="text-muted">En el {n.nombre.toLowerCase()} encuentras:</p>
              <ul className="mt-4 divide-y divide-border">
                {n.items.map((it) => (
                  <li key={it} className="display py-4 text-xl">{it}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">{n.nota}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
