// Piezas propias de Dominican Barbershop02 (rasgo de brand.md: franja de poste de barbero).
import type { ReactNode } from 'react'
import { Icon, cn } from './ui'

/** Separador entre secciones: franja de poste a todo el ancho. Decorativa. */
export function Poste({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('poste', className)} />
}

/** Cabecera de sección: eyebrow + h2 en Antonio mayúsculas. */
export function Cabecera({ eyebrow, title, intro, className }: { eyebrow?: string; title: string; intro?: string; className?: string }) {
  return (
    <header className={cn('reveal mb-12 max-w-narrow', className)}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
    </header>
  )
}

/** CTA de reserva: mensaje directo de Instagram (el canal confirmado). Marco de poste al pasar. */
export function CtaReserva({ href, children = 'Reserva por Instagram', className }: { href: string; children?: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn('btn btn-accent btn-poste', className)}>
      <Icon name="arrow" className="size-5" />
      {children}
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  )
}

/**
 * Fondo provisional para lo que solo puede aportar el cliente (fotos del local, cortes, barberos).
 * Visible y marcado: se sustituye por la foto real cuando la envíen (docs/propuesta.md, sección 7).
 */
export function Provisional({ etiqueta, className }: { etiqueta: string; className?: string }) {
  return (
    <div role="img" aria-label={`Espacio reservado: ${etiqueta}`} className={cn('relative grid place-items-center overflow-hidden border border-border bg-surface', className)}>
      <span aria-hidden="true" className="poste absolute inset-x-0 top-0" />
      <p className="px-6 text-center text-sm font-semibold text-muted">
        {etiqueta}
        <span className="mt-1 block font-normal">Foto pendiente de la barbería</span>
      </p>
    </div>
  )
}
