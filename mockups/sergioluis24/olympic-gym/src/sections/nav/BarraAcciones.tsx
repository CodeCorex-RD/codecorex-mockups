import type { Link } from '../types'
import { Icon } from '../ui'

type Accion = Link & { icon: 'whatsapp' | 'phone' | 'pin' | 'mail' | 'clock'; destacada?: boolean }

/**
 * Barra de acciones fija abajo, solo en móvil: 2–3 accesos directos (WhatsApp, Llamar, Cómo llegar).
 * Complementa a cualquier navbar; con ella la navbar móvil puede quedarse en marca + menú, sin CTA.
 * Encaja con negocios de contacto inmediato (salud, urgencias, restauración, talleres).
 * Añade `pb-20 md:pb-0` al footer para que la barra no tape su final.
 */
export function BarraAcciones({ acciones }: { acciones: Accion[] }) {
  return (
    <nav
      aria-label="Acciones rápidas"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="grid" style={{ gridTemplateColumns: `repeat(${acciones.length}, minmax(0, 1fr))` }}>
        {acciones.map((a) => (
          <li key={a.href}>
            <a
              href={a.href}
              {...(a.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={
                a.destacada
                  ? 'flex min-h-16 flex-col items-center justify-center gap-1 bg-accent text-xs font-semibold text-on-accent'
                  : 'flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-text'
              }
            >
              <Icon name={a.icon} className="size-5" />
              {a.label}
              {a.external ? <span className="sr-only"> (se abre en otra pestaña)</span> : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
