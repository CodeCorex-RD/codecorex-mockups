import type { ReactNode } from 'react'
import { cn } from './ui'

/*
 * Silueta del diente del logo (corona con dos lóbulos arriba, dos raíces abajo), en unidades
 * objectBoundingBox (0–1): escala con cualquier retrato. Aproximación a mano a partir del logo
 * bordado en el uniforme; cuando el cliente envíe el vector, se sustituye este path.
 */
const TOOTH =
  'M0.5,0.085 C0.41,0.02 0.24,0 0.13,0.055 C0.03,0.105 0,0.23 0.012,0.36 C0.025,0.5 0.09,0.6 0.13,0.7 C0.17,0.81 0.19,0.94 0.26,0.985 C0.33,1.02 0.38,0.95 0.405,0.87 C0.43,0.8 0.455,0.765 0.5,0.765 C0.545,0.765 0.57,0.8 0.595,0.87 C0.62,0.95 0.67,1.02 0.74,0.985 C0.81,0.94 0.83,0.81 0.87,0.7 C0.91,0.6 0.975,0.5 0.988,0.36 C1,0.23 0.97,0.105 0.87,0.055 C0.76,0 0.59,0.02 0.5,0.085 Z'

/** Definición única del clipPath. Se monta una vez en App. */
export function ToothDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <defs>
        <clipPath id="silueta-diente" clipPathUnits="objectBoundingBox">
          <path d={TOOTH} />
        </clipPath>
      </defs>
    </svg>
  )
}

interface Props {
  children: ReactNode
  className?: string
  small?: boolean
  /** Fundido al entrar. false en el hero: es la imagen LCP y no debe esperar a una animación. */
  reveal?: boolean
}

/** Retrato recortado con la silueta del diente + el mismo contorno desplazado detrás. */
export function ToothPortrait({ children, className, small, reveal = true }: Props) {
  return (
    <div className={cn('tooth', reveal && 'reveal', small && 'tooth--sm', className)}>
      <svg className="tooth__trace" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={TOOTH} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="tooth__img size-full">{children}</div>
    </div>
  )
}
