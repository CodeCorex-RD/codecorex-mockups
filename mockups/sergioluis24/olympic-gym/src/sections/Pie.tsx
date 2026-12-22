import type { Link } from './types'
import { Logo } from './Logo'

/** Pie claro con la marca en grande como cierre tipográfico (brand.md). */
export function Pie({ links, creditsHref }: { links: readonly Link[]; creditsHref: string }) {
  return (
    <footer className="border-t border-border bg-surface pb-24 pt-16 md:pb-12">
      <div className="container-page">
        <Logo grande />
        <p className="sr-only">Olympic Gym</p>
        <nav aria-label="Secciones" className="mt-10">
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-block py-2 text-muted hover:text-text">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>Propuesta de página para Olympic Gym preparada por CodeCorex. Logotipo y fotos provisionales.</p>
          <a href={creditsHref} className="link-underline inline-block py-2">Créditos de imágenes</a>
        </div>
      </div>
    </footer>
  )
}
