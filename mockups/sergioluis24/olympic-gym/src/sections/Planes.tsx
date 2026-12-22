import { useId, useState } from 'react'
import { Icon, cn, waLink } from './ui'
import { CarrilHead } from './carril'

type Plan = { id: string; name: string; price: string; period: string; nota: string; features: readonly string[] }

/**
 * 03 · Planes (interactividad media del brief): selector de periodo como grupo de radios
 * (teclado nativo con flechas) y una sola tarjeta con el plan elegido. El CTA abre WhatsApp
 * con el nombre del plan ya escrito.
 */
export function Planes({ planes, nota, whatsapp }: { planes: readonly Plan[]; nota: string; whatsapp: string }) {
  const [sel, setSel] = useState(planes[0].id)
  const name = useId()
  const p = planes.find((x) => x.id === sel) ?? planes[0]
  const href = waLink(whatsapp, `Hola, quiero información del plan ${p.name} de Olympic Gym.`)
  return (
    <section id="planes" className="py-section">
      <div className="container-page">
        <CarrilHead num={3} title="Planes claros, sin letra pequeña" intro="Elige cuánto tiempo quieres entrenar y te contamos el resto por WhatsApp." />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <fieldset className="reveal">
            <legend className="mb-4 text-sm font-semibold text-muted">Elige tu plan</legend>
            <div className="grid gap-3">
              {planes.map((x) => (
                <label
                  key={x.id}
                  className={cn(
                    'flex min-h-16 cursor-pointer items-center justify-between gap-4 border bg-surface px-5 py-4 transition-colors duration-(--dur-fast)',
                    sel === x.id ? 'border-2 border-primary' : 'border-border hover:border-text',
                  )}
                >
                  <span className="flex items-center gap-3">
                    <input type="radio" name={name} value={x.id} checked={sel === x.id} onChange={() => setSel(x.id)} className="size-5 accent-primary" />
                    <span className="display text-xl">{x.name}</span>
                  </span>
                  <span className="text-sm text-muted">{x.nota}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="reveal border border-border bg-surface" aria-live="polite">
            <span aria-hidden="true" className="lane block" />
            <div className="p-8 md:p-10">
              <p className="eyebrow">Plan {p.name.toLowerCase()}</p>
              <p className="mt-3">
                <span className="display text-4xl tabular-nums">{p.price}</span>
                <span className="ml-2 text-muted">{p.period}</span>
              </p>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Icon name="check" className="mt-0.5 size-5 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-start mt-8">
                <span className="btn-txt flex items-center gap-2">
                  <Icon name="whatsapp" className="size-5" />
                  Quiero el plan {p.name.toLowerCase()}
                </span>
                <span className="sr-only"> (se abre en otra pestaña)</span>
              </a>
            </div>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted">{nota}</p>
      </div>
    </section>
  )
}
