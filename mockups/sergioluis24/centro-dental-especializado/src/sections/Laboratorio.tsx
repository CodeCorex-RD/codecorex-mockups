import micro from '../assets/endodoncia-microscopio.jpg?w=360;480;683&as=picture'
import consultorio from '../assets/consultorio.jpg?w=480;960&as=picture'
import { site } from '../content'
import { Head } from './Head'
import { Pic, idx } from './ui'

/** El diferencial enterrado del sitio actual (solo aparecía dentro de "Prótesis"), en una banda oscura. */
export function Laboratorio() {
  const l = site.laboratorio
  return (
    <section id="laboratorio" aria-labelledby="lab-title" className="bg-inverse py-section text-on-inverse">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <div className="grid grid-cols-[1.3fr_1fr] items-end gap-4">
          <div className="reveal frame frame--lg frame--photo">
            <Pic image={{ src: micro, alt: l.alt }} sizes="(min-width: 1024px) 28vw, 55vw" className="aspect-3/4 w-full object-cover" />
          </div>
          <div className="reveal" style={idx(1)}>
            <Pic image={{ src: consultorio, alt: l.altConsultorio }} sizes="(min-width: 1024px) 20vw, 40vw" className="aspect-square w-full object-cover" />
          </div>
        </div>
        <div>
          <Head kicker={l.kicker} title={l.title} id="lab-title" dark />
          <p className="reveal -mt-4 max-w-narrow text-lg text-on-inverse">{l.text}</p>
          <ul className="stagger mt-10 grid gap-px overflow-hidden rounded-md bg-text sm:grid-cols-2">
            {l.equipos.map((e, i) => (
              <li key={e.title} className="reveal bg-inverse p-5 sm:p-6" style={idx(i)}>
                <span aria-hidden="true" className="block h-0.5 w-8 bg-accent" />
                <h3 className="mt-4 text-lg font-semibold">{e.title}</h3>
                <p className="mt-2 text-sm text-on-inverse">{e.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
