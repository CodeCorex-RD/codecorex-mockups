interface Props { title: string; text: string; franjas: readonly { cuando: string; hora: string }[] }

/** Duchas y horario según el momento del día. Bloque oscuro, para cambiar el ritmo. */
export function Dia({ title, text, franjas }: Props) {
  return (
    <section className="bg-inverse py-section text-on-inverse">
      <div className="container-page grid gap-12 xl:grid-cols-2">
        <div className="reveal max-w-narrow">
          <h2 className="text-3xl">{title}</h2>
          <p className="mt-5 text-lg">{text}</p>
        </div>
        <dl className="reveal divide-y divide-inverse-2 self-center">
          {franjas.map((f) => (
            <div key={f.cuando} className="flex flex-wrap items-baseline justify-between gap-x-6 py-4">
              <dt>{f.cuando}</dt>
              <dd className="display text-lg text-accent">{f.hora}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
