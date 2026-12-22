import type { Picture } from './ui'
import { Pic } from './ui'
import { CarrilHead, Provisional } from './carril'
import { CarruselSnap } from './extras/CarruselSnap'

type Area = { title: string; text: string; image?: { src: Picture; alt: string } }

/** 02 · Áreas: tarjetas horizontales con scroll-snap en móvil (extras/CarruselSnap del catálogo). */
export function Areas({ items }: { items: Area[] }) {
  const tarjetas = items.map((a, i) => (
    <article key={a.title} className="flex h-full flex-col border border-border bg-surface">
      {a.image ? (
        <Pic image={a.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw" className="aspect-4/3 w-full object-cover" />
      ) : (
        <Provisional etiqueta={`Área de ${a.title.toLowerCase()}`} className="aspect-4/3 w-full" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p aria-hidden="true" className="display text-lg text-accent-ink">Carril {i + 1}</p>
        <h3 className="mt-1 text-xl">{a.title}</h3>
        <p className="mt-2 text-muted">{a.text}</p>
      </div>
    </article>
  ))
  return (
    <section id="areas" className="bg-surface-2 py-section">
      <div className="container-page">
        <CarrilHead num={2} title="El gimnasio por dentro" intro="Tres zonas para entrenar fuerza, aprender con máquinas o subir el pulso." />
        {/* Excepción de valor arbitrario: 3 tarjetas exactas en escritorio (gap-4 = 1rem × 2) */}
        <CarruselSnap etiqueta="Áreas del gimnasio" items={tarjetas} ancho="w-4/5 sm:w-1/2 lg:w-[calc((100%-2rem)/3)]" />
      </div>
    </section>
  )
}
