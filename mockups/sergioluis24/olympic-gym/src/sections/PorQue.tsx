import { CarrilHead } from './carril'
import { idx } from './ui'

/** 01 · Por qué: lista en dos columnas, sin tarjetas con icono (anti-genérico). */
export function PorQue({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <section id="por-que" className="py-section">
      <div className="container-page">
        <CarrilHead num={1} title="Por qué entrenar aquí" intro="Lo que buscas en un gimnasio, a una cuadra de donde ya estás." />
        <ul className="stagger grid gap-x-12 gap-y-10 md:grid-cols-2">
          {items.map((b, i) => (
            <li key={b.title} className="reveal border-l-2 border-accent pl-6" style={idx(i)}>
              <h3 className="text-xl">{b.title}</h3>
              <p className="mt-2 text-muted">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
