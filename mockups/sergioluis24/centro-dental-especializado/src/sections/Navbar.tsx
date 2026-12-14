import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo-cde.png?w=360&format=webp'
import { site } from '../content'
import { Icon, waLink } from './ui'

/** Barra fija: logo real, anclas y WhatsApp siempre a la vista. Menú móvil accesible (Escape, foco). */
export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) document.body.setAttribute('data-menu-open', '')
    else document.body.removeAttribute('data-menu-open')
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const wa = waLink(site.whatsapp, site.waMessage)

  return (
    <header className="navbar sticky top-0 z-50 border-b border-border bg-surface transition-shadow" data-scrolled={scrolled}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:p-3 focus:min-h-11">
        Saltar al contenido
      </a>
      <nav aria-label="Principal" className="container-page flex h-18 items-center justify-between gap-6">
        <a href="#top" className="shrink-0">
          <img src={logo} alt={site.name} width={608} height={164} className="h-10 w-auto md:h-11" />
        </a>
        <ul className="hidden items-center gap-6 lg:flex">
          {site.nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="nav-link text-sm font-semibold text-text">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-lift hidden sm:inline-flex">
            <Icon name="whatsapp" />
            Agenda tu cita
            <span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
          <button
            ref={btn}
            type="button"
            className="btn btn-ghost px-3 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} className="size-6" />
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </nav>
      <div id="menu-movil" className="menu-panel border-t border-border bg-surface lg:hidden" hidden={!open}>
        <ul className="container-page flex flex-col py-4">
          {site.nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block py-3 text-lg font-semibold" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-accent w-full">
              <Icon name="whatsapp" /> {site.hero.cta}
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
