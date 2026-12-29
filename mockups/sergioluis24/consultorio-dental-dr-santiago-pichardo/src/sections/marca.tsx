// Piezas propias de la marca (brand.md, dirección A · Consulta de autor).
import { Fragment, useId } from 'react'
import type { ReactNode } from 'react'
import { cn } from './ui'

/** Silueta de diente en unidades relativas (0–1): corona redondeada y dos raíces. Forma propia, no el logo. */
const DIENTE =
  'M0.5,0.09 C0.4,0.02 0.2,0 0.1,0.08 C0,0.17 0,0.36 0.06,0.5 C0.11,0.62 0.14,0.75 0.18,0.88 C0.21,0.98 0.32,1 0.35,0.9 C0.38,0.8 0.41,0.7 0.5,0.68 C0.59,0.7 0.62,0.8 0.65,0.9 C0.68,1 0.79,0.98 0.82,0.88 C0.86,0.75 0.89,0.62 0.94,0.5 C1,0.36 1,0.17 0.9,0.08 C0.8,0 0.6,0.02 0.5,0.09 Z'

/** Rasgo distintivo: el retrato recortado con la silueta de diente y su contorno turquesa desplazado detrás. */
export function Diente({ children, className, relleno = false }: { children: ReactNode; className?: string; relleno?: boolean }) {
  const id = `diente-${useId().replace(/:/g, '')}`
  return (
    <div className={cn('diente', relleno && 'diente--relleno', className)}>
      <svg className="diente__contorno" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={id} clipPathUnits="objectBoundingBox">
            <path d={DIENTE} />
          </clipPath>
        </defs>
        <path d={DIENTE} />
      </svg>
      <div className="size-full" style={{ clipPath: `url(#${id})` }}>
        {children}
      </div>
    </div>
  )
}

/** Titular serif: el texto entre *asteriscos* sale en cursiva (palabra clave de la sección). */
export function Titular({ as: Tag = 'h2', text, id, className }: { as?: 'h1' | 'h2'; text: string; id?: string; className?: string }) {
  const partes = text.split('*')
  return (
    <Tag id={id} className={cn('titular font-display font-normal', className)}>
      {partes.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : <Fragment key={i}>{p}</Fragment>))}
    </Tag>
  )
}

/** Cabecera de sección: etiqueta en cursiva + titular + entrada opcional. */
export function Cabecera({ etiqueta, title, intro, id, dark, center, className }: { etiqueta: string; title: string; intro?: string; id: string; dark?: boolean; center?: boolean; className?: string }) {
  return (
    <header className={cn('reveal mb-10 max-w-narrow md:mb-14', center && 'mx-auto text-center', dark && 'on-dark', className)}>
      <p className="etiqueta">{etiqueta}</p>
      <Titular text={title} id={id} className={cn('mt-3 text-3xl', dark ? 'text-on-inverse' : 'text-text')} />
      {intro && <p className={cn('mt-5 text-lg', dark ? 'text-on-inverse' : 'text-muted')}>{intro}</p>}
    </header>
  )
}
