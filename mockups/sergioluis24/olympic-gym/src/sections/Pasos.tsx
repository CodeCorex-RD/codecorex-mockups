import { CarrilHead } from './carril'
import { idx } from './ui'

/** 04 · Empieza: tres pasos como salida de carriles (cada paso arranca con su línea). */
export function Pasos({ pasos }: { pasos: readonly { title: string; text: string }[] }) {
  return (
    <section id="empieza" className="bg-surface py-section">
      <div className="container-page">
        <CarrilHead num={4} title="Tu primera semana" intro="Si nunca has entrenado, este es el sitio para empezar. Así de simple:" />
        <ol className="stagger grid gap-10 md:grid-cols-3">
          {pasos.map((s, i) => (
            <li key={s.title} className="reveal" style={idx(i)}>
              <span aria-hidden="true" className="lane reveal block" />
              <p aria-hidden="true" className="display mt-5 text-3xl text-primary tabular-nums">{i + 1}</p>
              <h3 className="mt-2 text-xl">
                <span className="sr-only">Paso {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
