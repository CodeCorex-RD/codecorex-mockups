import type { Step } from '../types'
import { idx } from '../ui'
import { Casillas } from '../marca'

/**
 * Pasos como tarjetas que se apilan al bajar (0 KB: position: sticky). Cada tarjeta se queda fija un poco
 * más abajo que la anterior y la siguiente la cubre. Alternativa a la lista de pasos de los 3 primeros mockups.
 * Sin JavaScript ni escucha de scroll; con reduced motion funciona igual (no hay animación, solo posición).
 * En móvil se apilan igual; si hay más de 5 pasos, usa una lista normal (la pila se hace larga).
 * Necesita las reglas .pila de extras/extras.css.
 */
export function TarjetasApiladas({ pasos }: { pasos: Step[] }) {
  return (
    <ol className="pila">
      {pasos.map((p, i) => (
        <li key={p.title} className="pila-tarjeta reveal" style={idx(i)}>
          <div className="grid gap-4 rounded-lg border border-border bg-surface p-8 shadow-md md:grid-cols-[auto_1fr] md:gap-10 md:p-12">
            <div className="flex flex-col gap-3">
              <span className="font-display text-5xl tabular-nums text-primary-ink" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              {/* Copia del proyecto: casillas de rutina, una más por paso */}
              <Casillas total={pasos.length} marcadas={i + 1} />
            </div>
            <div>
              <h3 className="text-2xl">{p.title}</h3>
              <p className="mt-3 max-w-prose text-muted">{p.text}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}
