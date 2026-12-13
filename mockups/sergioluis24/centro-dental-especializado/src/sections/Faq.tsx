import { useEffect, useRef } from 'react'
import { initAcordeon } from '../lib/acordeon'
import { site } from '../content'
import { Head } from './Head'
import { Icon } from './ui'

/** Preguntas frecuentes con <details> nativo + despliegue animado (lib/acordeon.ts). */
export function Faq() {
  const f = site.faq
  const lista = useRef<HTMLDivElement>(null)
  useEffect(() => (lista.current ? initAcordeon(lista.current) : undefined), [])
  return (
    <section id="preguntas" aria-labelledby="faq-title" className="bg-bg py-section">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <Head kicker={f.kicker} title={f.title} id="faq-title" />
        <div ref={lista} className="reveal border-t border-border">
          {f.list.map((it) => (
            <details key={it.q} data-acordeon className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-text [&::-webkit-details-marker]:hidden">
                {it.q}
                <span aria-hidden="true" className="faq-icono grid size-8 shrink-0 place-items-center rounded-full bg-surface-2 text-primary-ink transition-[rotate] duration-(--dur-slow) group-open:rotate-45">
                  <svg viewBox="0 0 24 24" className="size-4">
                    <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <div data-acordeon-cuerpo>
                <p className="max-w-narrow pb-6 text-muted">{it.a}</p>
              </div>
            </details>
          ))}
          <p className="mt-8 flex items-center gap-2 text-muted">
            <Icon name="whatsapp" className="size-5 text-accent-ink" />
            ¿Otra pregunta? Escríbenos al{' '}
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-block py-2 font-semibold text-primary-ink link-underline">
              {site.whatsappDisplay}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
