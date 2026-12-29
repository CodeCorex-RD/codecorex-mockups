import { useEffect, useRef } from 'react'
import { initAcordeon } from '../lib/acordeon'
import type { FaqProps } from './types'
import { SectionHead, cn } from './ui'
import { CarrilHead } from './carril'

/**
 * FAQ accesible con <details>/<summary> nativos: teclado, lector de pantalla y
 * búsqueda en página funcionan sin JS. lib/acordeon.ts añade el despliegue animado y deja
 * solo uno abierto (sin `name`, que cerraría los demás de golpe y cortaría su animación).
 * - accordion: centrado, ancho de lectura.
 * - twocol: título fijo a la izquierda, preguntas a la derecha.
 */
// Olympic Gym: `num` muestra la cabecera numerada como carril (rasgo de brand.md).
export function Faq({ variant = 'accordion', id = 'preguntas', eyebrow, title = 'Preguntas frecuentes', intro, items, num }: FaqProps & { num?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => (ref.current ? initAcordeon(ref.current) : undefined), [])
  const lista = (
    <div ref={ref} className="divide-y divide-border border-y border-border">
      {items.map((f) => (
        <details key={f.q} data-acordeon className="group reveal">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="relative size-4 shrink-0" aria-hidden="true">
              <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current transition-[scale] duration-(--dur-slow) group-open:scale-y-0 faq-icono-v" />
            </span>
          </summary>
          <div data-acordeon-cuerpo>
            <p className="pb-6 pr-10 text-muted">{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  )

  return (
    <section id={id} className="py-section">
      <div className={cn('container-page', variant === 'twocol' && 'grid gap-10 lg:grid-cols-[1fr_2fr]')}>
        <div className={cn(variant === 'twocol' && 'lg:sticky lg:top-28 lg:self-start')}>
          {num ? (
            <CarrilHead num={num} title={title} intro={intro} className="mb-0 md:grid-cols-1" />
          ) : (
            <SectionHead eyebrow={eyebrow} title={title} intro={intro} className={variant === 'twocol' ? 'mb-0' : undefined} />
          )}
        </div>
        <div className={cn(variant === 'accordion' && 'max-w-narrow')}>{lista}</div>
      </div>
    </section>
  )
}
