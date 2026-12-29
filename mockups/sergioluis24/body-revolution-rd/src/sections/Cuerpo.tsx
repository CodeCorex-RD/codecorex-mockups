// Secciones del cuerpo: punto de partida, gimnasio (bento), primera visita, preguntas, contacto y pie.
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { fotos, site } from '../content'
import { initAcordeon } from '../lib/acordeon'
import { Bento } from './extras/Bento'
import { TarjetasApiladas } from './extras/TarjetasApiladas'
import { Cabecera, Casillas, Sello } from './marca'
import { Icon, UnsplashPic, cn, waLink } from './ui'

/** Elige tu punto de partida: radios nativos con aspecto de casilla. La opción elegida muestra su primera semana. */
export function Empieza() {
  const { empieza } = site
  const [elegida, setElegida] = useState(empieza.opciones[0].id)
  const op = empieza.opciones.find((o) => o.id === elegida) ?? empieza.opciones[0]
  return (
    <section id="empieza" aria-labelledby="empieza-titulo" className="py-section">
      <div className="container-page">
        <Cabecera id="empieza-titulo" eyebrow={empieza.eyebrow} titulo={empieza.titulo} intro={empieza.intro} />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <fieldset>
            <legend className="sr-only">{empieza.titulo}</legend>
            <ul className="grid gap-3">
              {empieza.opciones.map((o) => {
                const activa = o.id === elegida
                return (
                  <li key={o.id}>
                    <label
                      className={cn(
                        'flex cursor-pointer items-start gap-4 rounded-md border bg-surface p-5 transition-colors duration-(--dur-fast) has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring',
                        activa ? 'border-primary' : 'border-border hover:border-primary',
                      )}
                    >
                      <input type="radio" name="punto" value={o.id} checked={activa} onChange={() => setElegida(o.id)} className="sr-only" />
                      <Casillas total={1} activa={activa} className="mt-1" />
                      <span>
                        <span className="block text-lg font-semibold">{o.titulo}</span>
                        <span className="mt-1 block text-muted">{o.texto}</span>
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </fieldset>

          {/* La ficha de la opción elegida: cambia al elegir y se anuncia (aria-live) */}
          <div className="ficha self-start p-6 md:p-8" aria-live="polite">
            <p className="flex items-baseline justify-between gap-4">
              <span className="font-display text-xl md:text-2xl">Tu primera semana</span>
              <span className="whitespace-nowrap text-sm font-semibold text-primary-ink">{op.corto}</span>
            </p>
            <ol className="mt-5">
              {op.semana.map((d) => (
                <li key={d} className="flex h-9 items-center gap-3">
                  <Casillas total={1} activa className="[&_.casilla]:size-4" />
                  <span>{d}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={site.tel} className="btn btn-accent">
                <Icon name="phone" /> {empieza.cta}
              </a>
              <a
                href={waLink(site.whatsapp, `Hola, quiero empezar en Body Revolution RD. Mi caso: ${op.titulo.toLowerCase()}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Icon name="whatsapp" /> WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Gimnasio() {
  const { gimnasio } = site
  const areas = gimnasio.areas.map((a, i) =>
    i === 0 ? { ...a, media: <UnsplashPic photo={fotos.nave} sizes="(min-width: 1024px) 50vw, 100vw" /> } : a,
  )
  return (
    <section id="gimnasio" aria-labelledby="gimnasio-titulo" className="bg-surface-2 py-section">
      <div className="container-page">
        <Cabecera id="gimnasio-titulo" eyebrow={gimnasio.eyebrow} titulo={gimnasio.titulo} intro={gimnasio.intro} />
        <div className="mt-12">
          <Bento items={areas} />
        </div>
      </div>
    </section>
  )
}

export function Visita() {
  const { visita } = site
  return (
    <section id="visita" aria-labelledby="visita-titulo" className="py-section">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Cabecera id="visita-titulo" eyebrow={visita.eyebrow} titulo={visita.titulo} />
          <a href={site.tel} className="btn btn-accent mt-8">
            <Icon name="phone" /> Llamar ahora
          </a>
        </div>
        <TarjetasApiladas pasos={visita.pasos} />
      </div>
    </section>
  )
}

export function Preguntas() {
  const { faq } = site
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => (ref.current ? initAcordeon(ref.current) : undefined), [])
  return (
    <section id="preguntas" aria-labelledby="preguntas-titulo" className="bg-surface-2 py-section">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <Cabecera id="preguntas-titulo" eyebrow={faq.eyebrow} titulo={faq.titulo} />
        <div ref={ref} className="divide-y divide-border border-y border-border">
          {faq.items.map((it) => (
            <details key={it.q} data-acordeon className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {it.q}
                <span aria-hidden="true" className="grid size-8 flex-none place-items-center rounded-full border border-border text-primary-ink transition-transform duration-(--dur-base) group-open:rotate-45">
                  +
                </span>
              </summary>
              <div data-acordeon-cuerpo>
                <p className="pb-5 text-muted">{it.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Cierre: formulario de tres campos que arma la llamada o el WhatsApp. No envía nada a ningún servidor. */
export function Contacto() {
  const { contacto, empieza } = site
  const [error, setError] = useState<string | null>(null)
  const [listo, setListo] = useState<string | null>(null)

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const nombre = String(f.get('nombre') ?? '').trim()
    const objetivo = String(f.get('objetivo') ?? '')
    const hora = String(f.get('hora') ?? '')
    if (!nombre) {
      setError('Escribe tu nombre para saber cómo llamarte.')
      ;(e.currentTarget.elements.namedItem('nombre') as HTMLInputElement | null)?.focus()
      return
    }
    setError(null)
    setListo(`Hola, soy ${nombre}. Quiero empezar en Body Revolution RD (${objetivo.toLowerCase()}). Me viene bien ${hora.toLowerCase()}.`)
  }

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="py-section">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <div>
          <Cabecera id="contacto-titulo" eyebrow={contacto.eyebrow} titulo={contacto.titulo} intro={contacto.intro} />
          <div className="mt-10 flex items-center gap-6">
            <Sello className="hidden w-22 flex-none sm:inline-grid" />
            <div>
              <a href={site.tel} className="telefono-grande inline-block py-1 text-primary-ink">
                {site.telefono}
              </a>
              <p className="mt-3 text-muted">
                {site.direccion}, {site.ciudad}.
              </p>
              <p className="mt-1 text-muted">Horario: {site.horario}</p>
              <a href={site.mapa} target="_blank" rel="noopener noreferrer" className="enlace mt-2 inline-block py-2 font-semibold text-primary-ink">
                Cómo llegar<span className="sr-only"> (se abre en otra pestaña)</span>
              </a>
            </div>
          </div>
        </div>

        <form noValidate onSubmit={enviar} className="ficha self-start p-6 md:p-8" aria-describedby="form-nota">
          <p className="font-display text-2xl">Tu ficha de inscripción</p>
          <p id="form-nota" className="mt-2 text-sm text-muted">
            Tres datos. No se envía nada: preparamos el mensaje y tú eliges cómo mandarlo.
          </p>
          <div className="mt-6 grid gap-5">
            <label className="grid gap-2">
              <span className="font-semibold">Tu nombre</span>
              <input
                name="nombre"
                autoComplete="given-name"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'form-error' : undefined}
                className="min-h-11 rounded-md border border-border bg-surface px-4 text-base focus-visible:border-primary"
              />
            </label>
            {error ? (
              <p id="form-error" role="alert" className="-mt-3 text-sm font-semibold text-danger">
                {error}
              </p>
            ) : null}
            <label className="grid gap-2">
              <span className="font-semibold">Tu punto de partida</span>
              <select name="objetivo" className="min-h-11 rounded-md border border-border bg-surface px-3 text-base">
                {empieza.opciones.map((o) => (
                  <option key={o.id}>{o.titulo}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2">
              <span className="font-semibold">¿Cuándo te viene bien venir?</span>
              <select name="hora" className="min-h-11 rounded-md border border-border bg-surface px-3 text-base">
                {contacto.horas.map((h) => (
                  <option key={h}>{h}</option>
                ))}
              </select>
            </label>
            <button type="submit" className="btn btn-primary justify-self-start">
              Preparar mi mensaje
            </button>
          </div>
          <div aria-live="polite">
            {listo ? (
              <div className="mt-6 rounded-md border border-border bg-surface-2 p-4">
                <p className="text-sm">{listo}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={waLink(site.whatsapp, listo)} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
                    <Icon name="whatsapp" /> Enviar por WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                  <a href={site.tel} className="btn btn-ghost">
                    <Icon name="phone" /> O llamar
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  )
}

export function Pie() {
  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="marca-nombre text-2xl">{site.name}</p>
          <p className="mt-1 text-sm text-muted">
            Antes {site.antes} · {site.direccion}, Santiago
          </p>
        </div>
        <nav aria-label="Pie" className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {site.nav.map((l) => (
            <a key={l.href} href={l.href} className="enlace inline-block py-2">
              {l.label}
            </a>
          ))}
          <a href="./CREDITS.md" className="enlace inline-block py-2">
            Créditos de fotos
          </a>
        </nav>
      </div>
      <p className="container-page pb-10 text-xs text-muted">{site.footer.nota}</p>
    </footer>
  )
}
