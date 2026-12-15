import { useEffect, useRef, useState } from 'react'
import { site } from '../content'
import { Icon, waLink } from './ui'

/** Nombre del consultorio en texto: sin logo en vector todavía (pedido al cliente). */
export function Wordmark({ dark }: { dark?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span className={dark ? 'text-xs font-bold text-muted-inverse' : 'text-xs font-bold text-muted'}>Consultorio Dental</span>
      <span className="mt-1 font-display text-xl">Dr. Santiago Pichardo</span>
    </span>
  )
}

/** Barra fija: nombre, anclas y WhatsApp siempre a la vista. Menú móvil accesible (Escape, foco). */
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
    <header className="navbar sticky top-0 z-50 bg-bg" data-scrolled={scrolled || open}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:min-h-11 focus:bg-surface focus:p-3">
        Saltar al contenido
      </a>
      <nav aria-label="Principal" className="container-page flex h-18 items-center justify-between gap-6">
        <a href="#top" className="shrink-0 text-text" aria-label={`${site.name}, inicio`}>
          <Wordmark />
        </a>
        <ul className="hidden items-center gap-5 xl:flex">
          {site.nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="nav-link whitespace-nowrap text-sm font-bold text-text">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-accent hidden whitespace-nowrap sm:inline-flex">
            <Icon name="whatsapp" />
            {site.cta}
            <span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
          <button
            ref={btn}
            type="button"
            className="btn btn-ghost px-3 xl:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} className="size-6" />
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </nav>
      <div id="menu-movil" className="menu-panel border-t border-border bg-surface xl:hidden" hidden={!open}>
        <ul className="container-page flex flex-col py-4">
          {site.nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block py-3 text-lg font-bold" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-accent w-full">
              <Icon name="whatsapp" /> {site.cta}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
