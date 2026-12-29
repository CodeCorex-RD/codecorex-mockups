import type { Link } from '../types'
import { A, Icon, cn } from '../ui'
import { useActiveSection, useMenu, useScrolled } from './useNav'

/**
 * Isla flotante: una píldora separada del borde superior y centrada, que se compacta al bajar.
 * El menú móvil cae como una tarjeta bajo la isla (no a pantalla completa).
 * Encaja con marcas serenas, cercanas o de estética suave (radios grandes). Evítala si brand.md pide esquinas rectas.
 * El hero necesita aire arriba (pt-28 o más): la isla flota encima, sin barra que lo empuje.
 */
export function NavIsla({ brand, logoSrc, links, cta }: { brand: string; logoSrc?: string; links: Link[]; cta: Link }) {
  const { open, close, toggle, btn, panel } = useMenu()
  const scrolled = useScrolled(24)
  const active = useActiveSection(links.map((l) => l.href))

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 md:pt-4">
      <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3">
        Saltar al contenido
      </a>
      <nav
        aria-label="Principal"
        className={cn(
          'mx-auto flex w-full max-w-page items-center whitespace-nowrap lg:w-fit justify-between gap-4 rounded-full border border-border bg-surface pl-5 pr-2 shadow-md transition-[padding] duration-(--dur-base) ease-out',
          scrolled ? 'py-1' : 'py-2',
        )}
      >
        <a href="#top" className="mr-4 flex items-center gap-2 font-display text-lg font-semibold" aria-label={`${brand}, inicio`}>
          {logoSrc ? <img src={logoSrc} alt="" className="h-8 w-auto" /> : null}
          <span className={logoSrc ? 'sr-only' : undefined}>{brand}</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors duration-(--dur-fast) hover:text-text aria-[current]:bg-surface-2 aria-[current]:text-text"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <A link={cta} className="btn btn-accent hidden rounded-full sm:inline-flex" />
          <button ref={btn} type="button" className="btn btn-ghost rounded-full px-3 lg:hidden" aria-expanded={open} aria-controls="menu-isla" onClick={toggle}>
            <Icon name={open ? 'close' : 'menu'} />
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </nav>
      <div id="menu-isla" ref={panel} hidden={!open} className="mx-auto mt-2 max-w-page rounded-lg border border-border bg-surface p-4 shadow-lg lg:hidden">
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close} className="block rounded-md px-3 py-3 text-lg font-medium hover:bg-surface-2">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-3 border-t border-border pt-4" onClick={close}>
          <A link={cta} className="btn btn-accent w-full rounded-full" />
        </div>
      </div>
    </header>
  )
}
