import type { Link } from '../types'
import { A, Icon } from '../ui'
import { useActiveSection, useMenu } from './useNav'

export interface Planta { nombre: string; links: readonly Link[] }

/**
 * Índice lateral del catálogo (nav/NavRail) convertido en indicador de planta: los enlaces se agrupan
 * por niveles, separados por la losa, y se marca la planta en la que estás.
 * En móvil, barra compacta con WhatsApp. <main> y el pie llevan `lg:pl-64`.
 */
export function NavRail({ brand, plantas, cta }: { brand: string; plantas: readonly Planta[]; cta: Link }) {
  const { open, close, toggle, btn, panel } = useMenu()
  const active = useActiveSection(plantas.flatMap((p) => p.links.map((l) => l.href)))
  const marca = (
    <a href="#main" className="display inline-flex min-h-11 items-center text-xl" aria-label={`${brand}, inicio`}>
      {brand}
    </a>
  )
  const lista = (movil: boolean) =>
    plantas.map((p) => {
      const aqui = p.links.some((l) => l.href === active)
      return (
        <li key={p.nombre}>
          <span className="losa-fina" aria-hidden="true" />
          <div className="py-4">
            <p className="flex items-center gap-2 px-6 text-sm font-semibold text-muted">
              {p.nombre}
              {aqui && !movil ? <span className="rounded-sm bg-accent px-2 text-xs text-on-accent">Estás aquí</span> : null}
            </p>
            <ul>
              {p.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={movil ? close : undefined}
                    aria-current={active === l.href ? 'true' : undefined}
                    className="flex min-h-11 items-center px-6 font-semibold transition-colors duration-(--dur-fast) hover:text-primary-ink aria-[current]:text-primary-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </li>
      )
    })

  return (
    <>
      <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50">
        Saltar al contenido
      </a>
      <header className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col overflow-y-auto border-r border-border bg-surface lg:flex">
        <div className="px-6 pb-6 pt-8">{marca}</div>
        <nav aria-label="Principal" className="flex-1">
          <ol>{lista(false)}</ol>
        </nav>
        <div className="p-6">
          <A link={cta} className="btn btn-accent w-full"><Icon name="whatsapp" />Escríbenos</A>
        </div>
      </header>
      <header className="sticky top-0 z-50 border-b border-border bg-surface lg:hidden">
        <nav aria-label="Principal" className="container-page flex h-16 items-center justify-between gap-3">
          {marca}
          <div className="flex gap-2">
            <A link={cta} className="btn btn-accent px-4"><Icon name="whatsapp" />Escríbenos</A>
            <button ref={btn} type="button" className="btn btn-ghost px-3" aria-expanded={open} aria-controls="menu-rail" onClick={toggle}>
              <Icon name={open ? 'close' : 'menu'} />
              <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
            </button>
          </div>
        </nav>
        <div id="menu-rail" ref={panel} hidden={!open} className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-surface text-lg">
          <ol>{lista(true)}</ol>
        </div>
      </header>
    </>
  )
}
