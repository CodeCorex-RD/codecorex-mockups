// Piezas del rasgo distintivo (brand.md · líneas de carril) compartidas por las secciones de Olympic Gym.
import type { ReactNode } from 'react'
import type { Link } from './types'
import { Icon, cn } from './ui'

/** Separador entre secciones: banda de tartán con dos líneas blancas que se traza al entrar. */
export function Carril({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('lane reveal', className)} />
}

/** Cabecera de sección numerada como un carril (01 Por qué, 02 Áreas…). El número es decorativo. */
export function CarrilHead({ num, title, intro, className, inverse = false }: { num: number; title: string; intro?: string; className?: string; inverse?: boolean }) {
  return (
    <header className={cn('reveal mb-12 grid gap-x-8 gap-y-4 md:grid-cols-[auto_1fr] md:items-end', className)}>
      <span aria-hidden="true" className="lane-num border-b-2 border-current pb-2">
        {String(num).padStart(2, '0')}
      </span>
      <div className="max-w-narrow">
        <h2 className="text-3xl">{title}</h2>
        {intro && <p className={cn('mt-4 text-lg', inverse ? 'opacity-90' : 'text-muted')}>{intro}</p>}
      </div>
    </header>
  )
}

/** CTA principal con la línea de salida a la izquierda (btn-start). */
export function CtaSalida({ link, className }: { link: Link; className?: string }) {
  return (
    <a
      href={link.href}
      className={cn('btn btn-accent btn-start', className)}
      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className="btn-txt flex items-center gap-2">
        <Icon name="whatsapp" className="size-5" />
        {link.label}
      </span>
      {link.external && <span className="sr-only"> (se abre en otra pestaña)</span>}
    </a>
  )
}

/**
 * Fondo provisional para lo que solo puede aportar el cliente (fotos del local, fachada).
 * Visible y marcado: se sustituye por la foto real cuando la envíen (docs/propuesta.md, sección 7).
 */
export function Provisional({ etiqueta, className, children }: { etiqueta: string; className?: string; children?: ReactNode }) {
  return (
    <div role="img" aria-label={`Espacio reservado: ${etiqueta}`} className={cn('relative grid place-items-center overflow-hidden bg-surface-2', className)}>
      <span aria-hidden="true" className="lane absolute inset-x-0 bottom-6" />
      <p className="relative z-10 max-w-60 px-6 text-center text-sm font-semibold text-muted">
        {etiqueta}
        <span className="mt-1 block font-normal">Foto pendiente del gimnasio</span>
      </p>
      {children}
    </div>
  )
}
