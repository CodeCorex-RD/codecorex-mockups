import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { site } from '../content'
import { Head } from './Head'
import { Icon, cn, idx, waLink } from './ui'

/**
 * Los 14 servicios en pestañas por área (P2 del sitio actual: la portada mostraba 3 de 14).
 * Pestañas accesibles (patrón WAI-ARIA): flechas, Inicio y Fin; un solo panel visible.
 * Cada servicio lleva su CTA con el mensaje de WhatsApp ya escrito.
 */
export function Servicios() {
  const s = site.servicios
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = s.areas.length
    const to = e.key === 'ArrowRight' ? (active + 1) % n : e.key === 'ArrowLeft' ? (active - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1
    if (to < 0) return
    e.preventDefault()
    setActive(to)
    tabs.current[to]?.focus()
  }

  const area = s.areas[active]
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="bg-bg py-section">
      <div className="container-page">
        <Head kicker={s.kicker} title={s.title} intro={s.intro} id="servicios-title" />
        <div role="tablist" aria-label="Áreas de tratamiento" className="reveal -mx-gutter flex gap-2 overflow-x-auto px-gutter pb-2 md:mx-0 md:flex-wrap md:px-0">
          {s.areas.map((a, i) => (
            <button
              key={a.key}
              ref={(el) => {
                tabs.current[i] = el
              }}
              id={`tab-${a.key}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`panel-${a.key}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKey}
              className={cn(
                'btn shrink-0 whitespace-nowrap',
                i === active ? 'bg-primary text-on-primary' : 'bg-surface-2 text-text hover:bg-border',
              )}
            >
              {a.label}
              <span className={cn('text-sm', i === active ? 'text-on-primary' : 'text-muted')}>{a.items.length}</span>
            </button>
          ))}
        </div>
        <div id={`panel-${area.key}`} role="tabpanel" aria-labelledby={`tab-${area.key}`} tabIndex={0} className="mt-8">
          <ul className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {area.items.map((it, i) => (
              <li key={it.title} className="flex flex-col bg-surface p-6 md:p-8" style={idx(i)}>
                <h3 className="text-xl font-semibold text-text">{it.title}</h3>
                <p className="mt-3 flex-1 text-muted">{it.text}</p>
                <a
                  href={waLink(site.whatsapp, `Hola, quiero información sobre ${it.title.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 self-start py-2 font-semibold text-primary-ink link-underline"
                >
                  {s.cta}
                  <Icon name="arrow" className="size-4" />
                  <span className="sr-only"> sobre {it.title} (se abre en otra pestaña)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
