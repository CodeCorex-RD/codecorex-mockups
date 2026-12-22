import type { Link } from './types'
import { Poste } from './piezas'

/** Pie oscuro con la franja de poste arriba. */
export function Pie({ links, instagram, handle, creditsHref }: { links: readonly Link[]; instagram: string; handle: string; creditsHref: string }) {
  return (
    <footer className="bg-surface">
      <Poste />
      <div className="container-page py-12">
        <p className="font-display text-3xl font-bold uppercase">Dominican Barbershop02</p>
        <nav aria-label="Secciones" className="mt-6">
          <ul className="flex flex-wrap gap-x-8 gap-y-1 text-sm font-semibold">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="inline-block py-2 text-muted hover:text-text">{l.label}</a></li>
            ))}
            <li>
              <a href={instagram} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-muted hover:text-text">
                {handle}<span className="sr-only"> en Instagram (se abre en otra pestaña)</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>Propuesta de página para Dominican Barbershop02 preparada por CodeCorex. Fotos pendientes de la barbería.</p>
          <a href={creditsHref} className="link-underline inline-block py-2">Créditos</a>
        </div>
      </div>
    </footer>
  )
}
