import { Cabecera, Provisional } from './piezas'
import { idx } from './ui'

type Barbero = { name: string; role: string; note: string; instagram: string; handle: string }

/** Los barberos (se sigue al barbero, no a la barbería): retrato provisional, oficio y su Instagram. */
export function Barberos({ items }: { items: readonly Barbero[] }) {
  return (
    <section id="barberos" className="py-section">
      <div className="container-page">
        <Cabecera eyebrow="Los barberos" title="Pide tu barbero" intro="Cada uno tiene su mano. Mira su trabajo en su Instagram y dinos con quién quieres sentarte." />
        <ul className="stagger grid gap-6 sm:grid-cols-2">
          {items.map((b, i) => (
            <li key={b.name} className="reveal flex flex-col border border-border bg-surface" style={idx(i)}>
              <span aria-hidden="true" className="poste" />
              <div className="grid gap-6 p-6 sm:grid-cols-[10rem_1fr]">
                <Provisional etiqueta={`Retrato de ${b.name}`} className="aspect-4/5 w-full" />
                <div>
                  <h3 className="text-3xl">{b.name}</h3>
                  <p className="mt-2 text-muted">{b.role}</p>
                  <p className="mt-1 text-sm text-muted">{b.note}</p>
                  <a href={b.instagram} target="_blank" rel="noopener noreferrer" className="link-underline mt-4 inline-block py-2 font-semibold text-primary">
                    {b.handle}<span className="sr-only"> en Instagram (se abre en otra pestaña)</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
