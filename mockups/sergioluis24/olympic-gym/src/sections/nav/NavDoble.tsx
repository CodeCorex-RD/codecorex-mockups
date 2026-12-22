import type React from 'react'
import type { Link } from '../types'
import { A, Icon, cn } from '../ui'
import { useActiveSection, useMenu, useScrolled } from './useNav'

type Dato = { icon: 'phone' | 'pin' | 'clock' | 'mail' | 'whatsapp'; texto: string; href?: string; /** Punto verde de «Abierto ahora» (Olympic Gym) */ abierto?: boolean }

/**
 * Barra doble: una franja de datos prácticos (horario, sucursal, teléfono) que se queda arriba al bajar,
 * y la barra principal que sí se fija. Los enlaces se marcan con un subrayado grueso en la sección activa.
 * Encaja con negocios de varias sedes, horario amplio o urgencias, donde el dato práctico vende más que el menú.
 * En móvil la franja muestra solo el primer dato (normalmente el teléfono).
 */
export function NavDoble({ brand, logo, logoSrc, links, cta, datos }: { brand: string; /** Logotipo propio en JSX (Olympic Gym: provisional tipográfico) */ logo?: React.ReactNode; logoSrc?: string; links: Link[]; cta: Link; datos: Dato[] }) {
  const { open, close, toggle, btn, panel } = useMenu()
  const scrolled = useScrolled(40)
  const active = useActiveSection(links.map((l) => l.href))

  return (
    <>
      <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50">
        Saltar al contenido
      </a>
      <div className="bg-primary text-on-primary">
        <ul className="container-page flex items-center justify-center gap-6 py-2 text-xs md:justify-end">
          {datos.map((d, i) => (
            <li key={d.texto} className={cn('items-center gap-2', i === 0 ? 'flex' : 'hidden md:flex')}>
              {d.abierto !== undefined ? <span className={cn('dot', d.abierto ? 'text-success-on-dark' : 'opacity-60')} aria-hidden="true" /> : <Icon name={d.icon} className="size-4" />}
              {d.href ? (
                <a href={d.href} className="inline-block py-1 underline-offset-4 hover:underline">
                  {d.texto}
                </a>
              ) : (
                <span>{d.texto}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <header className={cn('sticky top-0 z-50 border-b bg-bg transition-[border-color,box-shadow] duration-(--dur-base)', scrolled ? 'border-border shadow-sm' : 'border-transparent')}>
        <nav aria-label="Principal" className="container-page flex h-16 items-center gap-8 md:h-20">
          <a href="#top" className="mr-auto flex items-center gap-2 font-display text-xl font-semibold" aria-label={`${brand}, inicio`}>
            {logo ?? (logoSrc ? <img src={logoSrc} alt="" className="h-10 w-auto md:h-12" /> : null)}
            <span className={logo || logoSrc ? 'sr-only' : undefined}>{brand}</span>
          </a>
          <ul className="hidden h-full items-stretch gap-6 lg:flex">
            {links.map((l) => (
              <li key={l.href} className="flex">
                <a
                  href={l.href}
                  aria-current={active === l.href ? 'true' : undefined}
                  className="flex items-center border-b-4 border-transparent pt-1 text-sm font-semibold text-muted transition-colors duration-(--dur-fast) hover:text-text aria-[current]:border-primary aria-[current]:text-text"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <A link={cta} className="btn btn-accent hidden sm:inline-flex" />
          <button ref={btn} type="button" className="btn btn-ghost px-3 lg:hidden" aria-expanded={open} aria-controls="menu-doble" onClick={toggle}>
            <Icon name={open ? 'close' : 'menu'} />
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </nav>
        <div id="menu-doble" ref={panel} hidden={!open} className="border-t border-border bg-bg lg:hidden">
          <ul className="container-page grid grid-cols-2 gap-2 py-6">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={close} className="block rounded-md bg-surface-2 px-4 py-4 font-semibold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="container-page flex flex-col gap-3 pb-6 text-sm">
            {datos.map((d) => (
              <li key={d.texto} className="flex items-center gap-2 text-muted">
                <Icon name={d.icon} className="size-4" />
                {d.texto}
              </li>
            ))}
          </ul>
        </div>
      </header>
    </>
  )
}
