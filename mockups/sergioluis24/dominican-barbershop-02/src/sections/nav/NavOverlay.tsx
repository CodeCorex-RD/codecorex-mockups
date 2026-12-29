import type { Link } from '../types'
import { A, Icon, cn } from '../ui'
import { useMenu, useScrolled } from './useNav'

/**
 * Menú a pantalla completa: una barra mínima (marca + CTA + botón «Menú» con texto, también en escritorio)
 * que abre una capa en el color oscuro de la marca con los enlaces en tipografía display grande y
 * los datos de contacto al lado. Transparente sobre el hero y sólida al bajar.
 * Encaja con marcas premium, editoriales o de estética, con pocas secciones (≤ 6). Con muchas, usa NavDoble.
 * Dominican Barbershop02: adaptado al tema oscuro (inverse es claro): capa en surface y texto en text.
 * Requiere un hero con fondo oscuro o foto (la barra empieza transparente con texto claro): si no, pasa `solida`.
 */
export function NavOverlay({
  brand,
  logoSrc,
  links,
  cta,
  contacto = [],
  solida = false,
}: {
  brand: string
  logoSrc?: string
  links: Link[]
  cta: Link
  contacto?: Link[]
  solida?: boolean
}) {
  const { open, close, toggle, btn, panel } = useMenu()
  const scrolled = useScrolled(48)
  const claro = !solida && !scrolled && !open

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-colors duration-(--dur-base)', claro || open ? 'bg-transparent text-text' : 'border-b border-border bg-bg text-text')}>
      <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3">
        Saltar al contenido
      </a>
      <nav aria-label="Principal" className="container-page relative z-10 flex h-16 items-center justify-between gap-4 md:h-20">
        <a href="#top" className="font-display text-xl" aria-label={`${brand}, inicio`}>
          {logoSrc ? <img src={logoSrc} alt="" className="h-10 w-auto" /> : null}
          <span className={logoSrc ? 'sr-only' : undefined}>{brand}</span>
        </a>
        <div className="flex items-center gap-2">
          <A link={cta} className={cn('btn btn-accent hidden sm:inline-flex', open && 'invisible')} />
          <button
            ref={btn}
            type="button"
            className={cn('btn gap-2 px-4', open ? 'text-text' : 'btn-ghost')}
            aria-expanded={open}
            aria-controls="menu-overlay"
            onClick={toggle}
          >
            <span className="text-sm font-semibold">{open ? 'Cerrar' : 'Menú'}</span>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>
      <div
        id="menu-overlay"
        ref={panel}
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        className="fixed inset-0 overflow-y-auto bg-surface pt-24 text-text md:pt-32"
      >
        <div className="container-page grid gap-12 pb-12 md:grid-cols-[2fr_1fr]">
          <ol className="flex flex-col">
            {links.map((l, i) => (
              <li key={l.href}>
                <a href={l.href} onClick={close} className="group flex items-baseline gap-4 py-2 font-display text-4xl md:text-5xl">
                  <span className="text-sm tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="underline-offset-8 group-hover:underline">{l.label}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-4 self-end text-sm">
            {contacto.map((c) => (
              <A key={c.href} link={c} className="inline-block py-1 underline-offset-4 hover:underline" />
            ))}
            <div onClick={close}>
              <A link={cta} className="btn btn-accent mt-4 w-full" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
