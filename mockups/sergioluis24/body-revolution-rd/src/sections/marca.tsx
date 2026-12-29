// Rasgos de marca (docs/brand.md): casillas de rutina (principal) y sello giratorio (secundario, de la dirección B).
import { useEffect, useId, useRef, type CSSProperties } from 'react'
import { cn } from './ui'

/**
 * Casillas de seguimiento: fila de cuadritos como las series de una rutina. Las `marcadas` primeras llevan
 * un trazo de lápiz que se dibuja una a una cuando el contenedor recibe .is-visible (reveal.ts) o
 * cuando `activa` es true (selector). Decorativo: la información siempre está en texto.
 */
export function Casillas({ total = 3, marcadas = total, activa, className }: { total?: number; marcadas?: number; activa?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={cn('casillas', activa !== undefined && 'casillas-ctrl', activa && 'is-on', className)}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="casilla" style={{ '--n': i } as CSSProperties}>
          {i < marcadas ? (
            <svg viewBox="0 0 20 20" className="casilla-trazo">
              {/* Trazo de lápiz: sube un poco antes de bajar, como una marca a mano */}
              <path d="M3.5 10.5 7.8 15 16.5 4.5" pathLength={1} />
            </svg>
          ) : null}
        </span>
      ))}
    </span>
  )
}

/**
 * Sello giratorio: el nombre y la dirección en círculo, con tres casillas marcadas en el centro.
 * Gira solo cuando está en pantalla (data-gira) y nunca con reduced motion (global.css).
 */
export function Sello({ className }: { className?: string }) {
  const id = `sello-${useId().replace(/:/g, '')}`
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-gira', e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <span ref={ref} aria-hidden="true" className={cn('sello', className)}>
      <svg viewBox="0 0 120 120" className="sello-disco">
        <defs>
          <path id={id} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <circle cx="60" cy="60" r="58" className="sello-fondo" />
        <text className="sello-texto">
          <textPath href={`#${id}`} startOffset="0" textLength="272">
            BODY REVOLUTION RD · GENERAL CABRERA 37 · SANTIAGO ·
          </textPath>
        </text>
      </svg>
      <span className="sello-centro">
        <Casillas total={3} />
      </span>
    </span>
  )
}

/** Cabecera de sección: etiqueta tipo ficha («Día 2 · Elige tu punto de partida»), titular y entrada. */
export function Cabecera({ eyebrow, titulo, intro, id, className, centro = false }: { eyebrow: string; titulo: string; intro?: string; id: string; className?: string; centro?: boolean }) {
  return (
    <div className={cn('reveal max-w-narrow', centro && 'mx-auto text-center', className)}>
      <p className={cn('flex items-center gap-3 text-sm font-semibold text-primary-ink', centro && 'justify-center')}>
        <Casillas total={1} />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-3 text-3xl">
        {titulo}
      </h2>
      {intro ? <p className="mt-4 text-lg text-muted">{intro}</p> : null}
    </div>
  )
}
