import type { Link } from './types'
import { A, Icon } from './ui'
import { CarrilHead, CtaSalida, Provisional } from './carril'

/**
 * 07 · Visítanos: cierre con mapa y datos de contacto (brand.md → Estructura), sin banda de color.
 * El mapa (OpenStreetMap) se carga en diferido; «Cómo llegar» abre Google Maps.
 */
export function Visitanos({ title, text, address, phone, phoneHref, cta, mapsUrl, mapEmbed }: {
  title: string; text: string; address: string; phone: string; phoneHref: string; cta: Link; mapsUrl: string; mapEmbed: string
}) {
  return (
    <section id="visitanos" className="py-section">
      <div className="container-page">
        <CarrilHead num={7} title={title} intro={text} />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="reveal flex flex-col gap-6">
            <ul className="space-y-4 text-lg">
              <li className="flex gap-3">
                <Icon name="pin" className="mt-1 size-5 shrink-0 text-primary" />
                <span>
                  {address}
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline ml-2 inline-block py-2 text-base font-semibold text-primary-ink">
                    Cómo llegar<span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Icon name="phone" className="mt-1 size-5 shrink-0 text-primary" />
                <a href={phoneHref} className="link-underline inline-block">{phone}</a>
              </li>
              <li className="flex gap-3">
                <Icon name="clock" className="mt-1 size-5 shrink-0 text-primary" />
                <span>Lunes a viernes 6:00 a. m. – 10:00 p. m. · Sábado 8:00 a. m. – 12:00 m.</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <CtaSalida link={cta} />
              <A link={{ label: 'Llamar', href: phoneHref }} className="btn btn-ghost">
                <Icon name="phone" className="size-5" />
                Llamar
              </A>
            </div>
            <Provisional etiqueta="Fachada de Olympic Gym" className="aspect-16/9 w-full" />
          </div>
          <div className="reveal min-h-80 overflow-hidden rounded-lg border border-border bg-surface-2">
            <iframe
              title="Mapa: Olympic Gym en la Av. Las Carreras 94, Santiago"
              src={mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="size-full min-h-80"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
