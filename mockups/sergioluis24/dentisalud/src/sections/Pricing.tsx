import type { ImageRef, PricingProps } from './types'
import { A, Icon, Pic, SectionHead, cn, idx } from './ui'

/**
 * Precios.
 * - cards: 2–3 planes; el `featured` se distingue por color, no por tamaño (no rompe la rejilla).
 * - table: tabla de precios simple (servicios sueltos), accesible con <table>.
 */
interface Seguros {
  /** Aseguradoras aceptadas, en texto (siempre, por accesibilidad). */
  insurers?: readonly string[]
  /** Panel con los logos oficiales, si el cliente lo aporta (excepción pedida a la regla de no usar logos de terceros). */
  insurersImage?: ImageRef
  insurersNote?: string
}

export function Pricing({ variant = 'cards', id = 'precios', eyebrow, title, intro, plans, note, insurers = [], insurersImage, insurersNote }: PricingProps & Seguros) {
  return (
    <section id={id} className="border-y border-border bg-surface py-section">
      <div className="container-page">
        <SectionHead eyebrow={eyebrow} title={title} intro={intro} />
        {variant === 'cards' ? (
          <ul className="stagger grid gap-6 md:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">
            {plans.map((p, i) => (
              <li
                key={p.name}
                className={cn('reveal flex flex-col rounded-md border p-8', p.featured ? 'border-primary bg-primary text-on-primary' : 'border-border bg-surface')}
                style={idx(i)}
              >
                <h3 className="text-xl">{p.name}</h3>
                <p className="mt-4">
                  <span className="font-display text-4xl tabular-nums">{p.price}</span>
                  {p.period && <span className={cn('ml-1 text-sm', p.featured ? 'opacity-80' : 'text-muted')}>{p.period}</span>}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Icon name="check" className={cn('mt-0.5 size-5 shrink-0', p.featured ? '' : 'text-primary')} />
                      {f}
                    </li>
                  ))}
                </ul>
                <A link={p.cta} className={cn('btn mt-8', p.featured ? 'btn-accent' : 'btn-primary')} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="reveal overflow-x-auto">
            <table className="w-full max-w-narrow border-collapse text-left">
              <caption className="sr-only">{title ?? 'Precios'}</caption>
              <thead>
                <tr className="border-b border-border text-sm text-muted">
                  <th scope="col" className="py-3 font-medium">Servicio</th>
                  <th scope="col" className="py-3 text-right font-medium">Precio</th>
                </tr>
              </thead>
              <tbody>
                {plans.map((p) => (
                  <tr key={p.name} className="border-b border-border">
                    <th scope="row" className="py-4 font-semibold">
                      {p.name}
                      {p.features[0] && <span className="block text-sm font-normal text-muted">{p.features.join(' · ')}</span>}
                    </th>
                    <td className="whitespace-nowrap py-4 pl-4 text-right font-display text-lg tabular-nums">
                      {p.price}
                      {p.period && <span className="text-sm text-muted"> {p.period}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {note && <p className="mt-6 text-sm text-muted">{note}</p>}
        {insurers.length > 0 && (
          <div id="seguros" className={cn('reveal mt-16', insurersImage && 'text-center')}>
            <h3 className="text-2xl">Aceptamos {insurers.length} seguros ARS</h3>
            {/* Logos oficiales de las aseguradoras (panel publicado por la clínica). La lista en texto
                queda para lectores de pantalla y para buscar en la página. */}
            {insurersImage ? (
              <Pic image={insurersImage} sizes="(min-width: 1152px) 72rem, 100vw" className="mx-auto mt-8 w-full max-w-5xl rounded-md border border-border bg-surface object-contain" />
            ) : null}
            <ul className={cn('mt-6 flex flex-wrap gap-2', insurersImage && 'sr-only')}>
              {insurers.map((s) => (
                <li key={s} className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-sm font-medium">
                  <Icon name="check" className="size-4 text-primary" />
                  {s}
                </li>
              ))}
            </ul>
            {insurersNote && <p className="mt-4 text-sm text-muted">{insurersNote}</p>}
          </div>
        )}
      </div>
    </section>
  )
}
