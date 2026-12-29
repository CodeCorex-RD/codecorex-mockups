import { useEffect, useRef, useState } from 'react'
import retrato from '../assets/doctor-bata.jpg?w=480;720;1000&as=picture'
import { site } from '../content'
import { Diente, Titular } from './marca'
import { Icon, Pic, waLink } from './ui'

const wa = waLink(site.whatsapp, site.waMessage)

/** Barra: el nombre en texto (como su sitio actual) hasta tener el logo en vector; WhatsApp siempre visible. */
export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    // Sin lectura inicial de scrollY: al montar forzaba una maquetación completa (~650 ms con CPU 4×).
    const onScroll = () => setScrolled(window.scrollY > 8)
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

  return (
    <header className="navbar sticky top-0 z-50 border-b border-border bg-surface transition-shadow" data-scrolled={scrolled}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:min-h-11 focus:bg-surface focus:p-3">
        Saltar al contenido
      </a>
      <nav aria-label="Principal" className="container-page flex h-18 items-center justify-between gap-6">
        <a href="#top" className="leading-none">
          <span className="block font-display text-2xl text-text">{site.name}</span>
          <span className="mt-1 block text-xs font-bold text-muted">{site.tagline}</span>
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          {site.nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="nav-link text-sm font-bold text-text">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-lift hidden sm:inline-flex">
            <Icon name="whatsapp" /> Escribir al doctor
            <span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
          <button ref={btn} type="button" className="btn btn-ghost px-3 lg:hidden" aria-expanded={open} aria-controls="menu-movil" onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? 'close' : 'menu'} className="size-6" />
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </nav>
      <div id="menu-movil" className="menu-panel border-t border-border bg-surface lg:hidden" hidden={!open}>
        <ul className="container-page flex flex-col py-4">
          {site.nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block py-3 font-display text-2xl" onClick={() => setOpen(false)}>{l.label}</a>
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

/**
 * Hero: titular serif en texto real (P1: el actual es una imagen y sale cortado) y el retrato del doctor
 * en la silueta de diente. Sin fila de cifras (Dentisalud) ni foto a sangre con esquinas (Centro Dental).
 */
export function Hero() {
  const h = site.hero
  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden bg-bg">
      <div className="container-page grid items-center gap-10 py-10 md:grid-cols-[1.2fr_1fr] md:gap-14 md:py-20">
        <div>
          <p className="etiqueta">{h.etiqueta}</p>
          <Titular as="h1" id="hero-title" text={h.title} className="mt-4 text-5xl text-text" />
          <p className="mt-6 max-w-narrow text-lg text-muted">{h.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-lift">
              <Icon name="whatsapp" /> {h.cta}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
            <a href={`tel:+1${site.phone.replace(/\D/g, '')}`} className="btn btn-ghost">
              <Icon name="phone" /> {site.phone}
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">
            Lunes a jueves · Plaza Corominas, suite 104 ·{' '}
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="inline-block py-2 font-bold text-primary-ink link-underline">
              100 % recomendado en Facebook
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </p>
        </div>
        <Diente className="mx-auto aspect-4/5 w-4/5 max-w-sm md:w-full md:max-w-md">
          <Pic image={{ src: retrato, alt: h.alt }} priority sizes="(min-width: 768px) 32vw, 75vw" className="object-top" />
        </Diente>
      </div>
    </section>
  )
}
