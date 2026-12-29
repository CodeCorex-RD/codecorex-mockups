import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import retratoNegro from '../assets/doctor-retrato.jpg?w=320;640&as=picture'
import trabajo from '../assets/doctor-atendiendo.jpg?w=480;800;1200&as=picture'
import antes from '../assets/caso-antes.jpg?w=560;1100&as=picture'
import despues from '../assets/caso-despues.jpg?w=560;1100&as=picture'
import { initAcordeon } from '../lib/acordeon'
import { site } from '../content'
import { Cabecera, Diente, Titular } from './marca'
import { Icon, Pic, idx, waLink } from './ui'

/** "Le atiende el Dr. Pichardo": sustituye al equipo de stock del sitio actual (P0) por la verdad: consulta de autor. */
export function Doctor() {
  const d = site.doctor
  return (
    <section id="doctor" aria-labelledby="doctor-title" className="bg-surface py-section">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <div className="relative">
          <div className="reveal">
            <Pic image={{ src: trabajo, alt: d.altTrabajo }} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-4/5 w-full rounded-lg object-cover sm:aspect-4/3 lg:aspect-4/5" />
          </div>
          <div className="reveal absolute -bottom-8 right-4 w-36 sm:w-44 lg:-right-10 lg:w-52" style={idx(1)}>
            <Diente relleno className="aspect-4/5 drop-shadow-xl">
              <Pic image={{ src: retratoNegro, alt: d.altRetrato }} sizes="13rem" className="object-top" />
            </Diente>
          </div>
        </div>
        <div className="pt-6 lg:pt-0">
          <Cabecera etiqueta={d.etiqueta} title={d.title} intro={d.lead} id="doctor-title" className="mb-6 md:mb-8" />
          {d.parrafos.map((p) => (
            <p key={p} className="reveal mt-4 max-w-narrow text-muted">{p}</p>
          ))}
          <dl className="reveal mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
            {d.datos.map((x) => (
              <div key={x.k} className="bg-surface p-4">
                <dt className="text-xs font-bold text-muted">{x.k}</dt>
                <dd className="mt-1 font-display text-xl text-text">{x.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted">{d.note}</p>
        </div>
      </div>
    </section>
  )
}

/** Los 9 servicios como índice editorial (sin fotos de stock), en 3 grupos, cada uno con su pregunta al doctor. */
export function Servicios() {
  const s = site.servicios
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="bg-bg py-section">
      <div className="container-page">
        <Cabecera etiqueta={s.etiqueta} title={s.title} intro={s.intro} id="servicios-title" />
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
          {s.grupos.map((g, gi) => (
            <div key={g.title} className="reveal" style={idx(gi)}>
              <h3 className="border-b-2 border-accent pb-3 font-display text-2xl text-text">{g.title}</h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it.t} className="border-b border-border py-5">
                    <h4 className="text-lg font-bold text-text">{it.t}</h4>
                    <p className="mt-2 text-muted">{it.d}</p>
                    <a
                      href={waLink(site.whatsapp, `Hola, Dr. Pichardo, quisiera información sobre ${it.t.toLowerCase()}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 py-2 text-sm font-bold text-primary-ink link-underline"
                    >
                      {s.cta} <Icon name="arrow" className="size-4" />
                      <span className="sr-only"> sobre {it.t} (se abre en otra pestaña)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Un caso real con comparador (P0: los casos del sitio actual son de stock con nombres inventados). */
export function Caso() {
  const c = site.caso
  const [pos, setPos] = useState(50)
  return (
    <section id="caso" aria-labelledby="caso-title" className="bg-inverse py-section text-on-inverse">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,24rem)_1fr] lg:items-center lg:gap-16">
        <div>
          <Cabecera etiqueta={c.etiqueta} title={c.title} intro={c.text} id="caso-title" dark className="mb-0 md:mb-0" />
          <p className="mt-6 text-sm text-on-inverse">{c.note}</p>
        </div>
        <div className="reveal compare aspect-2/1 w-full overflow-hidden rounded-lg" style={{ '--pos': `${pos}%` } as CSSProperties}>
          <Pic image={{ src: antes, alt: c.altAntes }} sizes="(min-width: 1024px) 55vw, 100vw" className="absolute inset-0 size-full object-cover" />
          <div className="compare__after">
            <Pic image={{ src: despues, alt: c.altDespues }} sizes="(min-width: 1024px) 55vw, 100vw" className="size-full object-cover" />
          </div>
          <span aria-hidden="true" className="absolute left-3 top-3 rounded-sm bg-text px-2 py-1 text-xs font-bold text-on-inverse">Antes</span>
          <span aria-hidden="true" className="absolute right-3 top-3 rounded-sm bg-accent px-2 py-1 text-xs font-bold text-on-accent">Después</span>
          <span className="compare__line" />
          <span className="compare__knob">
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              <path d="m9 6-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Comparar antes y después" aria-valuetext={`${100 - pos} % de la foto de después visible`} />
        </div>
      </div>
    </section>
  )
}

/** Primera visita en 3 pasos + opiniones reales (sin citas inventadas). */
export function Confianza() {
  const p = site.pasos
  const o = site.opiniones
  return (
    <section aria-labelledby="pasos-title" className="bg-surface py-section">
      <div className="container-page grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <Cabecera etiqueta={p.etiqueta} title={p.title} id="pasos-title" />
          <ol className="grid gap-8 sm:grid-cols-3">
            {p.items.map((it, i) => (
              <li key={it.t} className="reveal" style={idx(i)}>
                <span className="font-display text-5xl italic text-accent-ink" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-2 font-body text-lg font-bold text-text">{it.t}</h3>
                <p className="mt-2 text-muted">{it.d}</p>
              </li>
            ))}
          </ol>
        </div>
        <aside aria-labelledby="opiniones-title" className="reveal self-start rounded-lg border border-border bg-bg p-8 shadow-md">
          <p className="etiqueta">{o.etiqueta}</p>
          <Titular id="opiniones-title" text={o.title} className="mt-3 text-2xl text-text" />
          <p className="mt-6 font-display text-5xl text-primary-ink">{o.stat}</p>
          <p className="mt-2 text-muted">{o.statText}</p>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6">
            {o.cta}
            <span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
          <p className="mt-4 text-sm text-muted">{o.note}</p>
        </aside>
      </div>
    </section>
  )
}

/** Ubicación con enlace a Maps (P2: "Como llegar" sin mapa), horario y seguros. */
export function Ubicacion() {
  const u = site.ubicacion
  return (
    <section id="ubicacion" aria-labelledby="ubicacion-title" className="bg-bg py-section">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Cabecera etiqueta={u.etiqueta} title={u.title} id="ubicacion-title" />
        <div className="reveal">
          <address className="flex gap-3 not-italic text-lg text-text">
            <Icon name="pin" className="mt-1 size-5 shrink-0 text-accent-ink" />
            <span>{u.address.map((l) => <span key={l} className="block">{l}</span>)}</span>
          </address>
          <table className="mt-8 w-full text-left">
            <caption className="sr-only">Horario de atención</caption>
            <tbody>
              {u.horario.map((h) => (
                <tr key={h.dias} className="border-t border-border">
                  <th scope="row" className="py-3 pr-4 font-bold text-text">{h.dias}</th>
                  <td className="py-3 text-muted">{h.horas}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 text-muted">{u.seguros}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={u.maps} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lift">
              <Icon name="pin" /> Cómo llegar
              <span className="sr-only"> en Google Maps (se abre en otra pestaña)</span>
            </a>
            <a href={`tel:+1${site.phone.replace(/\D/g, '')}`} className="btn btn-ghost">
              <Icon name="phone" /> {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/** FAQ con <details> nativo y despliegue animado (lib/acordeon.ts). */
export function Faq() {
  const f = site.faq
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => (ref.current ? initAcordeon(ref.current) : undefined), [])
  return (
    <section id="preguntas" aria-labelledby="faq-title" className="bg-surface py-section">
      <div className="container-page">
        <div className="mx-auto max-w-narrow">
        <Cabecera etiqueta={f.etiqueta} title={f.title} id="faq-title" center />
        <div ref={ref} className="reveal border-t border-border">
          {f.list.map((it) => (
            <details key={it.q} data-acordeon className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold text-text [&::-webkit-details-marker]:hidden">
                {it.q}
                <span aria-hidden="true" className="faq-icono grid size-8 shrink-0 place-items-center rounded-full border border-border text-primary-ink transition-[rotate] duration-(--dur-slow) group-open:rotate-45">
                  <svg viewBox="0 0 24 24" className="size-4">
                    <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <div data-acordeon-cuerpo>
                <p className="pb-6 text-muted">{it.a}</p>
              </div>
            </details>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}

/** Cierre en el azul de la marca + pie, todo en español (P1: interfaz mezclada con inglés). */
export function Cierre() {
  const year = new Date().getFullYear()
  const wa = waLink(site.whatsapp, site.waMessage)
  return (
    <>
      <section aria-labelledby="cta-title" className="bg-primary py-section text-on-primary">
        <div className="container-page text-center on-dark">
          <Titular id="cta-title" text={site.cta.title} className="reveal text-4xl" />
          <p className="reveal mx-auto mt-4 max-w-narrow text-lg">{site.cta.text}</p>
          <div className="reveal mt-8 flex flex-wrap justify-center gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-lift">
              <Icon name="whatsapp" /> {site.hero.cta}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
            <a href={`tel:+1${site.phone.replace(/\D/g, '')}`} className="btn bg-surface text-primary-ink hover:bg-surface-2">
              <Icon name="phone" /> Llamar al {site.phone}
            </a>
          </div>
        </div>
      </section>
      <footer className="bg-inverse text-on-inverse">
        <div className="container-page grid gap-10 py-14 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl">{site.name}</p>
            <p className="mt-1 text-sm">{site.tagline} · Plaza Corominas, Santiago</p>
          </div>
          <nav aria-label="Secciones">
            <ul className="grid grid-cols-2 gap-x-6 text-sm">
              {site.nav.map((l) => (
                <li key={l.href}><a href={l.href} className="inline-block py-1.5 link-underline">{l.label}</a></li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-1 text-sm">
            <li><a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1.5 link-underline"><Icon name="whatsapp" className="size-4" /> WhatsApp {site.phone}<span className="sr-only"> (se abre en otra pestaña)</span></a></li>
            <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all py-1.5 link-underline"><Icon name="mail" className="size-4" /> {site.email}</a></li>
            <li><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 link-underline">Facebook<span className="sr-only"> (se abre en otra pestaña)</span></a></li>
          </ul>
        </div>
        <div className="border-t border-muted">
          <div className="container-page flex flex-col gap-2 py-6 text-xs md:flex-row md:justify-between">
            <p>© {year} {site.name}. {site.footer.legal}</p>
            <a href="./CREDITS.md" className="inline-block py-2 link-underline">Créditos de imágenes</a>
          </div>
        </div>
      </footer>
    </>
  )
}
