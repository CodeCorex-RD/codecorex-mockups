import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../ui'

/**
 * Carrusel nativo (0 KB): scroll horizontal con scroll-snap, que en móvil se desliza con el dedo, y
 * flechas en escritorio. Alternativa a Embla cuando no hacen falta puntos ni bucle.
 * Las flechas se activan/desactivan con dos centinelas observados (IntersectionObserver), sin leer scrollLeft.
 * Con reduced motion el desplazamiento de las flechas es instantáneo.
 * `ancho`: clases del ancho de cada tarjeta (p. ej. 'w-4/5 sm:w-1/2 lg:w-1/3').
 */
export function CarruselSnap({ etiqueta, items, ancho = 'w-4/5 sm:w-1/2 lg:w-1/3' }: { etiqueta: string; items: ReactNode[]; ancho?: string }) {
  const pista = useRef<HTMLUListElement>(null)
  const ini = useRef<HTMLLIElement>(null)
  const fin = useRef<HTMLLIElement>(null)
  const [bordes, setBordes] = useState({ ini: true, fin: false })

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) setBordes((b) => ({ ...b, [e.target === ini.current ? 'ini' : 'fin']: e.isIntersecting }))
      },
      { root: pista.current, threshold: 0.9 },
    )
    if (ini.current) io.observe(ini.current)
    if (fin.current) io.observe(fin.current)
    return () => io.disconnect()
  }, [])

  const mover = (dir: 1 | -1) => {
    const el = pista.current
    if (!el) return
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: suave ? 'smooth' : 'auto' })
  }

  return (
    <div role="region" aria-label={etiqueta}>
      <ul ref={pista} tabIndex={0} className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 focus-visible:ring-2 focus-visible:ring-ring">
        <li ref={ini} aria-hidden="true" className="w-px shrink-0" />
        {items.map((it, i) => (
          <li key={i} className={`${ancho} shrink-0 snap-start`}>
            {it}
          </li>
        ))}
        <li ref={fin} aria-hidden="true" className="w-px shrink-0" />
      </ul>
      <div className="mt-2 hidden justify-end gap-2 sm:flex">
        <button type="button" className="btn btn-ghost px-3" onClick={() => mover(-1)} disabled={bordes.ini} aria-label="Anterior">
          <Icon name="arrow" className="size-5 rotate-180" />
        </button>
        <button type="button" className="btn btn-ghost px-3" onClick={() => mover(1)} disabled={bordes.fin} aria-label="Siguiente">
          <Icon name="arrow" className="size-5" />
        </button>
      </div>
    </div>
  )
}
