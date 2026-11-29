// Controles pequeños que usan varias vistas: grupo segmentado, chip conmutable e interruptor.
import { Check } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

interface OpcionSegmento<T extends string> {
  valor: T
  texto: string
  icono?: ReactNode
}

interface SegmentadoProps<T extends string> {
  etiqueta: string
  opciones: ReadonlyArray<OpcionSegmento<T>>
  valor: T
  alCambiar: (valor: T) => void
  className?: string
}

/** Botones excluyentes con aria-pressed. 40px de alto en móvil, 32px desde sm. */
export function Segmentado<T extends string>({ etiqueta, opciones, valor, alCambiar, className }: SegmentadoProps<T>) {
  return (
    <div role="group" aria-label={etiqueta} className={cn('inline-flex rounded-lg border border-linea bg-superficie p-0.5', className)}>
      {opciones.map((o) => {
        const activo = o.valor === valor
        return (
          <button
            key={o.valor}
            type="button"
            aria-pressed={activo}
            onClick={() => alCambiar(o.valor)}
            className={cn(
              'inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md px-3 text-sm whitespace-nowrap text-tenue transition-colors hover:text-tinta sm:h-7',
              activo && 'bg-acento-suave font-medium text-acento hover:text-acento',
            )}
          >
            {o.icono}
            {o.texto}
          </button>
        )
      })}
    </div>
  )
}

interface ChipProps {
  activo: boolean
  alCambiar: (activo: boolean) => void
  children: ReactNode
}

/** Filtro conmutable. El estado se ve por el icono de check, no solo por el color. */
export function Chip({ activo, alCambiar, children }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={() => alCambiar(!activo)}
      className={cn(
        'inline-flex h-10 items-center gap-1.5 rounded-full border border-linea bg-superficie px-3 text-sm text-tenue transition-colors hover:text-tinta sm:h-8',
        activo && 'border-acento bg-acento-suave font-medium text-acento hover:text-acento',
      )}
    >
      {activo && <Check className="size-3.5" aria-hidden="true" />}
      {children}
    </button>
  )
}

interface InterruptorProps {
  etiqueta: string
  activo: boolean
  alCambiar: (activo: boolean) => void
  ayuda?: ReactNode
  disabled?: boolean
}

/** Interruptor accesible (role="switch") con etiqueta visible y texto del estado. */
export function Interruptor({ etiqueta, activo, alCambiar, ayuda, disabled = false }: InterruptorProps) {
  const id = useId()
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <label htmlFor={id} className="block text-sm font-medium">
          {etiqueta}
        </label>
        {ayuda && (
          <p id={`${id}-ayuda`} className="mt-0.5 text-xs text-tenue">
            {ayuda}
          </p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="text-sm text-tenue" aria-hidden="true">
          {activo ? 'Sí' : 'No'}
        </span>
        {/* El botón mide 40px de alto (zona de toque); la pista visible, 24px. */}
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={activo}
          aria-describedby={ayuda ? `${id}-ayuda` : undefined}
          disabled={disabled}
          onClick={() => alCambiar(!activo)}
          className="inline-flex h-10 items-center rounded-full px-0.5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className={cn('inline-flex h-6 w-11 items-center rounded-full border border-linea transition-colors', activo ? 'bg-acento' : 'bg-superficie-2')}>
            <span className={cn('size-4.5 rounded-full border border-linea bg-superficie transition-transform', activo ? 'translate-x-5.5' : 'translate-x-0.5')} />
          </span>
        </button>
      </div>
    </div>
  )
}
