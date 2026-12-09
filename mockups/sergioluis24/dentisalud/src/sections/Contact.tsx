import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import type { ContactProps } from './types'
import { Icon, SectionHead, UnsplashPic, cn, waLink } from './ui'
import type { UnsplashPhoto } from './ui'

/**
 * Contacto: formulario con validación en cliente + WhatsApp y llamada.
 * Sin backend: al enviar, el mensaje se abre en WhatsApp con los datos (o se muestra el éxito simulado).
 * Accesible: etiquetas visibles, error junto al campo (aria-describedby + aria-invalid),
 * foco al primer campo con error y mensaje de estado con role="status".
 * - split: datos de contacto a la izquierda, formulario a la derecha.
 * - stacked: botones grandes arriba y formulario debajo (móvil primero).
 */
type Campo = NonNullable<ContactProps['fields']>[number]
const ETIQUETAS: Record<Campo, string> = { name: 'Nombre', phone: 'Teléfono', email: 'Correo electrónico', service: 'Servicio', message: 'Mensaje' }

function validar(campo: Campo, v: string): string | null {
  const t = v.trim()
  if (campo === 'email') return t && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t) ? 'Escriba un correo válido, por ejemplo nombre@correo.com.' : null
  if (!t) return `Escriba su ${ETIQUETAS[campo].toLowerCase()}.`
  if (campo === 'phone' && t.replace(/\D/g, '').length < 7) return 'El teléfono parece incompleto.'
  if (campo === 'message' && t.length < 10) return 'Cuéntenos un poco más (mínimo 10 caracteres).'
  return null
}

export function Contact({
  variant = 'split', id = 'contacto', eyebrow, title = 'Hablemos', intro,
  whatsapp, whatsappMessage = 'Hola, quiero información.', phone, email, address, hours, mapsUrl,
  fields = ['name', 'phone', 'message'], services = [], photo,
}: ContactProps & { photo?: UnsplashPhoto }) {
  const uid = useId()
  const [errores, setErrores] = useState<Partial<Record<Campo, string>>>({})
  const [estado, setEstado] = useState<'idle' | 'ok'>('idle')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const datos = new FormData(form)
    const nuevos: Partial<Record<Campo, string>> = {}
    for (const f of fields) {
      const err = validar(f, String(datos.get(f) ?? ''))
      if (err) nuevos[f] = err
    }
    setErrores(nuevos)
    const primero = fields.find((f) => nuevos[f])
    if (primero) {
      form.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus()
      return
    }
    setEstado('ok')
    if (whatsapp) {
      const texto = fields.map((f) => `${ETIQUETAS[f]}: ${String(datos.get(f) ?? '').trim()}`).join('\n')
      window.open(waLink(whatsapp, texto), '_blank', 'noopener')
    }
    form.reset()
  }

  const acciones = (
    <div className="flex flex-wrap gap-3">
      {whatsapp && (
        <a href={waLink(whatsapp, whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
          <Icon name="whatsapp" /> WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      )}
      {phone && (
        <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="btn btn-ghost">
          <Icon name="phone" /> {phone}
        </a>
      )}
    </div>
  )

  const datosContacto = (
    <ul className="mt-8 space-y-4 text-muted">
      {address && (
        <li className="flex gap-3">
          <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-primary" />
          <span>
            {address}
            {mapsUrl && (
              <>
                {' · '}
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-primary link-underline">
                  Cómo llegar<span className="sr-only"> (se abre en otra pestaña)</span>
                </a>
              </>
            )}
          </span>
        </li>
      )}
      {hours && hours.length > 0 && (
        <li className="flex gap-3">
          <Icon name="clock" className="mt-0.5 size-5 shrink-0 text-primary" />
          <span>{hours.map((h) => <span key={h} className="block">{h}</span>)}</span>
        </li>
      )}
      {email && (
        <li className="flex gap-3">
          <Icon name="mail" className="mt-0.5 size-5 shrink-0 text-primary" />
          <a href={`mailto:${email}`} className="link-underline">{email}</a>
        </li>
      )}
    </ul>
  )

  const campo = (f: Campo) => {
    const fid = `${uid}-${f}`
    const err = errores[f]
    const base = cn('mt-2 block w-full rounded-md border bg-surface px-4 py-3 text-base text-text outline-none transition-colors duration-(--dur-fast) focus-visible:border-ring', err ? 'border-danger' : 'border-border')
    const props = {
      id: fid, name: f, className: base,
      'aria-invalid': err ? true : undefined,
      'aria-describedby': err ? `${fid}-err` : undefined,
      onBlur: (e: { target: { value: string } }) => errores[f] !== undefined && setErrores((x) => ({ ...x, [f]: validar(f, e.target.value) ?? undefined })),
    }
    return (
      <div key={f} className={cn(f === 'message' && 'sm:col-span-2')}>
        <label htmlFor={fid} className="text-sm font-semibold">
          {ETIQUETAS[f]}
          {f === 'email' && <span className="font-normal text-muted"> (opcional)</span>}
        </label>
        {f === 'message' ? (
          <textarea {...props} rows={4} />
        ) : f === 'service' ? (
          <select {...props} defaultValue="">
            <option value="" disabled>Elija un servicio</option>
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
        ) : (
          <input {...props} type={f === 'email' ? 'email' : f === 'phone' ? 'tel' : 'text'} autoComplete={f === 'name' ? 'name' : f === 'phone' ? 'tel' : f === 'email' ? 'email' : undefined} inputMode={f === 'phone' ? 'tel' : undefined} />
        )}
        {err && (
          <p id={`${fid}-err`} className="mt-2 text-sm text-danger">
            {err}
          </p>
        )}
      </div>
    )
  }

  const form = (
    <form noValidate onSubmit={onSubmit} className="reveal grid gap-5 rounded-md border border-border bg-surface p-6 sm:grid-cols-2 md:p-8">
      {fields.map(campo)}
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          Enviar mensaje <Icon name="arrow" className="size-4" />
        </button>
        <p role="status" className="mt-4 text-sm text-success">
          {estado === 'ok' ? '¡Gracias! Le responderemos muy pronto.' : ''}
        </p>
      </div>
    </form>
  )

  return (
    <section id={id} className="py-section">
      <div className={cn('container-page', variant === 'split' && 'grid gap-12 lg:grid-cols-2')}>
        <div>
          <SectionHead eyebrow={eyebrow} title={title} intro={intro} className="mb-8" />
          {acciones}
          {datosContacto}
          {/* Foto libre (Unsplash): una sala de espera cálida invita a "venir a vernos" */}
          {photo && <UnsplashPic photo={photo} sizes="(min-width: 1024px) 36rem, 100vw" figureClassName="reveal mt-10" className="aspect-3/2 w-full rounded-md object-cover" />}
        </div>
        <div className={cn(variant === 'stacked' && 'mt-12 max-w-narrow')}>{form}</div>
      </div>
    </section>
  )
}
