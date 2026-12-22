import type { ReactNode } from 'react'
import { cn } from '../ui'

/**
 * Marquesina infinita de logos o palabras (0 KB: solo CSS, anima transform en el compositor).
 * Se pausa al pasar el ratón o al enfocar, y con reduced motion queda como fila estática con scroll.
 * El contenido se repite una vez para el bucle: la copia lleva aria-hidden, así los lectores leen la lista una vez.
 * Útil para seguros, marcas con las que trabaja o servicios en titulares. Velocidad: `segundos` por vuelta.
 * Necesita las reglas .marquesina de extras/extras.css.
 */
export function Marquesina({ items, etiqueta, segundos = 40, className }: { items: ReactNode[]; etiqueta: string; segundos?: number; className?: string }) {
  const fila = (copia: boolean) => (
    <ul className="marquesina-fila flex shrink-0 items-center gap-12 pr-12" aria-hidden={copia || undefined}>
      {items.map((it, i) => (
        <li key={i} className="shrink-0">
          {it}
        </li>
      ))}
    </ul>
  )
  return (
    <div
      role="region"
      aria-label={etiqueta}
      tabIndex={0}
      className={cn('marquesina flex overflow-hidden focus-visible:ring-2 focus-visible:ring-ring', className)}
      style={{ '--marquesina-dur': `${segundos}s` } as React.CSSProperties}
    >
      {fila(false)}
      {fila(true)}
    </div>
  )
}
