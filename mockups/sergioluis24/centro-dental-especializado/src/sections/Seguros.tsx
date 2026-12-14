import { site } from '../content'
import { Head } from './Head'
import { idx, waLink } from './ui'

// Logos de las aseguradoras tomados del sitio del cliente: uso nominativo (indican qué seguros acepta),
// excepción anotada en CREDITS.md. Pendiente de confirmar la lista (propuesta, punto 3).
type Meta = { src: string; width: number; height: number }
// WebP a 96px de alto (2× de lo que se muestra) y con medidas: evita saltos de maquetación.
const logos = import.meta.glob<Meta>('../assets/seguro-*.png', { eager: true, import: 'default', query: { h: '96', format: 'webp', as: 'metadata' } })
const logo = (key: string) => logos[`../assets/seguro-${key}.png`]

/** Seguros al principio: es la primera pregunta del paciente afiliado. */
export function Seguros() {
  const s = site.seguros
  return (
    <section aria-labelledby="seguros-title" className="border-y border-border bg-surface py-14 md:py-16">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-center">
        <div className="reveal">
          <Head kicker={s.kicker} title={s.title} id="seguros-title" compact />
          <p className="mt-4 text-muted">{s.text}</p>
          <a href={waLink(site.whatsapp, 'Hola, quiero saber si mi seguro cubre un tratamiento.')} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block py-2 font-semibold text-primary-ink link-underline">
            {s.note}
            <span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
        </div>
        <ul className="stagger grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3 md:grid-cols-4">
          {s.list.map((seg, i) => (
            <li key={seg.key} className="reveal grid h-24 place-items-center bg-surface p-4" style={idx(i)}>
              <img src={logo(seg.key).src} width={logo(seg.key).width} height={logo(seg.key).height} alt={seg.name} loading="lazy" decoding="async" className="max-h-12 w-auto max-w-full object-contain" />
            </li>
          ))}
          <li className="grid h-24 place-items-center bg-surface-2 p-4 text-center text-sm font-semibold text-muted">y la tuya, pregúntanos</li>
        </ul>
      </div>
    </section>
  )
}
