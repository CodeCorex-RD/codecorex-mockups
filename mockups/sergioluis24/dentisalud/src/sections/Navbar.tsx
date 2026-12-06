import { useEffect, useRef, useState } from 'react'
import type { NavbarProps } from './types'
import { A, Icon, cn } from './ui'

/**
 * Navbar fija con menú móvil accesible:
 * botón con aria-expanded/aria-controls, Escape cierra y devuelve el foco,
 * cerrar al elegir enlace, bloqueo de scroll y foco inicial en el primer enlace.
 * Fondo sólido a propósito: backdrop-filter encerraría el panel fixed (altura 0 con scroll).
 * Variantes: bar (logo | enlaces | CTA), centered (enlaces | logo | CTA), minimal (logo | CTA + menú siempre).
 */
export function Navbar({ variant = 'bar', brand, logoSrc, links, cta }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // Al bajar se esconde (deja ver el contenido); al subir reaparece. Transición con tokens:
  // con prefers-reduced-motion las duraciones son 0 y el cambio es inmediato.
  const [hidden, setHidden] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160)
        last = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.toggleAttribute('data-menu-open', open)
    if (!open) return
    panel.current?.querySelector<HTMLElement>('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const logo = (
    <a href="#top" className="flex items-center gap-2 font-display text-xl font-semibold" aria-label={`${brand}, inicio`}>
      {/* Logo del cliente (raster 300×156; pedir el vector). El nombre queda para lectores de pantalla. */}
      {logoSrc ? <img src={logoSrc} alt="" width={300} height={156} className="h-11 w-auto md:h-12" /> : null}
      <span className={logoSrc ? 'sr-only' : undefined}>{brand}</span>
    </a>
  )
  const desktopLinks = (
    <ul className={cn('hidden items-center gap-8 md:flex', variant === 'minimal' && 'md:hidden')}>
      {links.map((l) => (
        <li key={l.href}>
          <A link={l} className="text-sm font-medium text-muted transition-colors duration-(--dur-fast) hover:text-text" />
        </li>
      ))}
    </ul>
  )

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-(--dur-slow) ease-out',
        scrolled ? 'bg-surface shadow-md' : 'bg-bg',
        hidden && !open && '-translate-y-full',
      )}
    >
      <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3">
        Saltar al contenido
      </a>
      <nav aria-label="Principal" className={cn('container-page flex h-16 items-center justify-between gap-6 transition-[height] duration-(--dur-base) ease-out', !scrolled && 'md:h-20')}>
        {variant === 'centered' ? (
          <>
            <div className="hidden flex-1 md:block">{desktopLinks}</div>
            {logo}
            <div className="flex flex-1 justify-end">
              <A link={cta} className="btn btn-accent hidden md:inline-flex" />
            </div>
          </>
        ) : (
          <>
            {logo}
            {desktopLinks}
            <A link={cta} className={cn('btn btn-accent hidden', variant === 'minimal' ? 'ml-auto sm:inline-flex' : 'md:inline-flex')} />
          </>
        )}
        <button
          ref={btn}
          type="button"
          className={cn('btn btn-ghost px-3', variant !== 'minimal' && 'md:hidden')}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} />
          <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
        </button>
      </nav>
      <div
        id="menu-movil"
        ref={panel}
        hidden={!open}
        className="menu-panel fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-bg md:top-20"
      >
        <ul className="container-page flex flex-col gap-1 py-8">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-border py-4 font-display text-2xl">
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-6" onClick={() => setOpen(false)}>
            <A link={cta} className="btn btn-accent w-full" />
          </li>
        </ul>
      </div>
    </header>
  )
}
