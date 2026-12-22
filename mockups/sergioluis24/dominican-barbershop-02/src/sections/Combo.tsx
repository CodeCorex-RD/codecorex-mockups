import { Cabecera } from './piezas'
import { idx } from './ui'

/** El combo (diferencial del brief): carro, corte y comida en una parada. Tres pasos en fila. */
export function Combo({ pasos }: { pasos: readonly { lugar: string; title: string; text: string }[] }) {
  return (
    <section id="combo" className="bg-surface py-section">
      <div className="container-page">
        <Cabecera eyebrow="El combo" title="Tu carro, tu corte y algo de comer" intro="Deja el carro, siéntate en el sillón y espera en el lounge. Sales recortado y con el carro como nuevo, en una sola parada." />
        <ol className="stagger grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {pasos.map((p, i) => (
            <li key={p.title} className="reveal bg-bg p-8" style={idx(i)}>
              <p aria-hidden="true" className="font-display text-5xl font-bold text-primary tabular-nums">{i + 1}</p>
              <h3 className="mt-4 text-2xl">
                <span className="sr-only">Paso {i + 1}: </span>
                {p.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-muted">{p.lugar}</p>
              <p className="mt-3 text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
