import atendiendo from '../assets/doctor-atendiendo.jpg?as=picture'
import firma from '../assets/doctor-firma.jpg?w=192&as=picture'
import { site } from '../content'
import { Head } from './Head'
import { ToothPortrait } from './Tooth'
import { Pic, idx } from './ui'

/**
 * "Le atiende el Dr. Pichardo": sustituye al equipo de stock de la plantilla (P0) por la verdad,
 * un consultorio de autor. Foto real atendiendo + datos dentro del texto + firma con el segundo
 * (y último) retrato en silueta de diente.
 */
export function Doctor() {
  const d = site.doctor
  return (
    <section id="doctor" aria-labelledby="doctor-title" className="bg-surface py-section">
      <div className="container-page grid items-start gap-12 md:grid-cols-[1fr_1.1fr] lg:gap-20">
        <figure className="reveal md:sticky md:top-28">
          <Pic image={{ src: atendiendo, alt: d.photoAlt }} sizes="(min-width: 768px) 42vw, 92vw" className="aspect-4/5 w-full rounded-md object-cover" />
        </figure>
        <div>
          <Head kicker={d.kicker} title={d.title} id="doctor-title" className="mb-8 md:mb-8" />
          <div className="reveal max-w-narrow space-y-5 text-lg text-muted">
            {d.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="text-base">{d.formacion}</p>
          </div>
          <dl className="stagger mt-10 max-w-narrow border-t border-border">
            {d.facts.map((f, i) => (
              <div key={f.value} className="reveal flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border py-4" style={idx(i)}>
                <dt className="font-display text-2xl text-text">{f.value}</dt>
                <dd className="text-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 flex items-center gap-5">
            <ToothPortrait small className="aspect-17/20 w-24 shrink-0">
              <Pic image={{ src: firma, alt: d.firmaAlt }} sizes="96px" />
            </ToothPortrait>
            <p className="reveal">
              <span className="block font-display text-3xl italic leading-tight text-text">{d.firma}</span>
              <span className="mt-1 block text-sm text-muted">{d.firmaRol}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
