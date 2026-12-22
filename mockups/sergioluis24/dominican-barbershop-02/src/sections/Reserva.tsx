import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { Icon, cn } from './ui'
import { Cabecera, CtaReserva } from './piezas'

/**
 * Cierre: formulario corto que arma el mensaje de reserva (brand.md → Estructura).
 * Validación en cliente (patrón de Contact.tsx del catálogo: error junto al campo, foco al primero con error).
 * Sin WhatsApp publicado (❓): el mensaje se muestra listo para copiar y se abre el mensaje directo de Instagram.
 * Cuando el cliente dé su WhatsApp, el botón lo enviará directo con waLink().
 */
type Campo = 'nombre' | 'servicio' | 'barbero' | 'dia'
const ETIQ: Record<Campo, string> = { nombre: 'Tu nombre', servicio: 'Servicio', barbero: 'Barbero', dia: 'Día y hora que prefieres' }

export function Reserva({ title, text, servicios, barberos, dm, address, mapsUrl, horario }: {
  title: string; text: string; servicios: readonly string[]; barberos: readonly string[]; dm: string; address: string; mapsUrl: string; horario: string
}) {
  const uid = useId()
  const [err, setErr] = useState<Partial<Record<Campo, string>>>({})
  const [mensaje, setMensaje] = useState('')
  const [copiado, setCopiado] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const v = (c: Campo) => String(d.get(c) ?? '').trim()
    const nuevos: Partial<Record<Campo, string>> = {}
    if (!v('nombre')) nuevos.nombre = 'Escribe tu nombre.'
    if (!v('servicio')) nuevos.servicio = 'Elige un servicio.'
    if (!v('dia')) nuevos.dia = 'Dinos qué día y a qué hora te viene bien.'
    setErr(nuevos)
    const primero = (Object.keys(ETIQ) as Campo[]).find((c) => nuevos[c])
    if (primero) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus()
      return
    }
    const barbero = v('barbero') || 'el que esté libre'
    setMensaje(`Hola, soy ${v('nombre')}. Quiero un ${v('servicio').toLowerCase()} con ${barbero} el ${v('dia')}. ¿Hay turno?`)
    setCopiado(false)
  }

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(mensaje)
      setCopiado(true)
    } catch {
      setCopiado(false)
    }
  }

  const campo = (c: Campo, control: (props: Record<string, unknown>) => React.ReactNode) => {
    const id = `${uid}-${c}`
    return (
      <div>
        <label htmlFor={id} className="text-sm font-semibold">
          {ETIQ[c]}
          {c === 'barbero' && <span className="font-normal text-muted"> (opcional)</span>}
        </label>
        {control({
          id,
          name: c,
          'aria-invalid': err[c] ? true : undefined,
          'aria-describedby': err[c] ? `${id}-err` : undefined,
          className: cn('mt-2 block min-h-11 w-full rounded-md border bg-bg px-4 py-3 text-base text-text', err[c] ? 'border-danger' : 'border-border'),
        })}
        {err[c] && <p id={`${id}-err`} className="mt-2 text-sm text-danger">{err[c]}</p>}
      </div>
    )
  }

  return (
    <section id="reserva" className="py-section">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <div>
          <Cabecera eyebrow="Reserva" title={title} intro={text} className="mb-8" />
          <ul className="space-y-4 text-muted">
            <li className="flex gap-3">
              <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-primary" />
              <span>
                {address}
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline ml-2 inline-block py-2 font-semibold text-primary">
                  Cómo llegar<span className="sr-only"> (se abre en otra pestaña)</span>
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="clock" className="mt-0.5 size-5 shrink-0 text-primary" />
              <span>{horario}</span>
            </li>
          </ul>
        </div>
        <form noValidate onSubmit={onSubmit} className="reveal grid gap-5 rounded-md border border-border bg-surface p-6 sm:grid-cols-2 md:p-8">
          {campo('nombre', (p) => <input {...p} type="text" autoComplete="name" />)}
          {campo('servicio', (p) => (
            <select {...p} defaultValue="">
              <option value="" disabled>Elige un servicio</option>
              {servicios.map((s) => <option key={s}>{s}</option>)}
            </select>
          ))}
          {campo('barbero', (p) => (
            <select {...p} defaultValue="">
              <option value="">El que esté libre</option>
              {barberos.map((b) => <option key={b}>{b}</option>)}
            </select>
          ))}
          {campo('dia', (p) => <input {...p} type="text" placeholder="Sábado por la mañana" />)}
          <div className="sm:col-span-2">
            <button type="submit" className="btn btn-primary w-full sm:w-auto">
              Armar mi mensaje <Icon name="arrow" className="size-4" />
            </button>
          </div>
          <div role="status" className="sm:col-span-2">
            {mensaje && (
              <div className="border-l-4 border-accent bg-bg p-5">
                <p className="text-sm font-semibold text-muted">Tu mensaje, listo para enviar:</p>
                <p className="mt-2 text-lg">{mensaje}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button type="button" onClick={copiar} className="btn btn-ghost">{copiado ? 'Copiado' : 'Copiar mensaje'}</button>
                  <CtaReserva href={dm}>Enviar por Instagram</CtaReserva>
                </div>
                <p className="mt-3 text-xs text-muted">Con su WhatsApp, este botón enviará el mensaje directo. [validar WhatsApp]</p>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
