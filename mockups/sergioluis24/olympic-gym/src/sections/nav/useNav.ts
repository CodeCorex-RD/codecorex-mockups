import { useEffect, useRef, useState } from 'react'

/**
 * Estado de un menú desplegable accesible, común a todos los arquetipos de nav/:
 * Escape cierra y devuelve el foco al botón, foco inicial en el primer enlace del panel
 * y bloqueo de scroll del body (atributo data-menu-open, ver sections.css).
 */
export function useMenu() {
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.body.toggleAttribute('data-menu-open', open)
    if (!open) return
    panel.current?.querySelector<HTMLElement>('a, button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  const toggle = () => setOpen((o) => !o)
  return { open, close, toggle, btn, panel }
}

/**
 * true cuando la página ha bajado más de `px`. Usa un centinela con IntersectionObserver:
 * no lee scrollY ni medidas al montar (eso forzaba una maquetación completa, ~650 ms con CPU 4×).
 */
export function useScrolled(px = 8) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const s = document.createElement('div')
    s.setAttribute('aria-hidden', 'true')
    s.style.cssText = `position:absolute;top:${px}px;left:0;width:1px;height:1px;pointer-events:none`
    document.body.prepend(s)
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting))
    io.observe(s)
    return () => {
      io.disconnect()
      s.remove()
    }
  }, [px])
  return scrolled
}

/**
 * id de la sección visible (scrollspy) para marcar el enlace activo con aria-current.
 * Observa las secciones de los enlaces "#id"; la activa es la que cruza la franja central de la pantalla.
 */
export function useActiveSection(hrefs: string[]) {
  const [active, setActive] = useState<string | null>(null)
  const key = hrefs.join('|')
  useEffect(() => {
    const els = hrefs
      .filter((h) => h.startsWith('#') && h.length > 1)
      .map((h) => document.getElementById(h.slice(1)))
      .filter((e): e is HTMLElement => !!e)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return active
}
