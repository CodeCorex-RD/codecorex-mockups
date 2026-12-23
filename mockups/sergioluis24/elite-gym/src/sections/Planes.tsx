import { A, Icon, SectionHead, waLink } from './ui'

interface Props { title: string; intro: string; nota: string; whatsapp: string; items: readonly { name: string; text: string; price: string }[] }

/** Tarifas en lista, no en tarjetas: cada fila abre WhatsApp con el plan ya escrito. */
export function Planes({ title, intro, nota, whatsapp, items }: Props) {
  return (
    <section id="planes" className="border-y border-border bg-surface py-section">
      <div className="container-page">
        <SectionHead title={title} intro={intro} />
        <ul className="divide-y divide-border border-y border-border">
          {items.map((p) => (
            <li key={p.name} className="reveal grid items-center gap-x-8 gap-y-3 py-6 md:grid-cols-[1fr_auto_auto]">
              <div>
                <h3 className="text-xl">{p.name}</h3>
                <p className="mt-1 text-muted">{p.text}</p>
              </div>
              <p className="display text-2xl tabular-nums">{p.price}</p>
              <A
                link={{ label: '', href: waLink(whatsapp, `Hola, quiero información del plan «${p.name}» en Elite Gym.`), external: true }}
                className="btn btn-ghost w-fit"
              >
                <Icon name="whatsapp" />
                Pedir<span className="sr-only"> información del plan {p.name}</span>
              </A>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted">{nota}</p>
      </div>
    </section>
  )
}
