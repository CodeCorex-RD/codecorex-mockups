import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react'
import { cn } from '../lib/cn.ts'

export const claseEntrada =
  'h-10 w-full rounded-lg border border-linea bg-superficie px-3 text-sm text-tinta placeholder:text-tenue/80 focus:border-acento focus:outline-none aria-[invalid=true]:border-peligro disabled:opacity-60'

interface BaseCampo {
  etiqueta: string
  ayuda?: ReactNode
  error?: string | null
  className?: string
}

/** Etiqueta visible + control + ayuda + error junto al campo, todo enlazado por aria. */
function Envoltorio({ id, etiqueta, ayuda, error, className, children }: BaseCampo & { id: string; children: ReactNode }) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <label htmlFor={id} className="block text-sm font-medium">
        {etiqueta}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-peligro">
          {error}
        </p>
      ) : (
        ayuda && (
          <p id={`${id}-ayuda`} className="text-xs text-tenue">
            {ayuda}
          </p>
        )
      )}
    </div>
  )
}

export function CampoTexto({ etiqueta, ayuda, error, className, ...props }: BaseCampo & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <Envoltorio id={id} etiqueta={etiqueta} ayuda={ayuda} error={error} className={className}>
      <input
        id={id}
        className={claseEntrada}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : ayuda ? `${id}-ayuda` : undefined}
        {...props}
      />
    </Envoltorio>
  )
}

export function CampoSelect({
  etiqueta,
  ayuda,
  error,
  className,
  children,
  ...props
}: BaseCampo & SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  const id = useId()
  return (
    <Envoltorio id={id} etiqueta={etiqueta} ayuda={ayuda} error={error} className={className}>
      <select
        id={id}
        className={claseEntrada}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : ayuda ? `${id}-ayuda` : undefined}
        {...props}
      >
        {children}
      </select>
    </Envoltorio>
  )
}
