import { X } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { cn } from '../lib/cn.ts'

interface DialogoProps {
  abierto: boolean
  alCerrar: () => void
  titulo: string
  descripcion?: ReactNode
  children: ReactNode
  pie?: ReactNode
  ancho?: 'md' | 'lg'
}

/** Diálogo modal sobre <dialog> nativo: foco atrapado, Escape y fondo inerte gratis. */
export function Dialogo({ abierto, alCerrar, titulo, descripcion, children, pie, ancho = 'md' }: DialogoProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (abierto && !d.open) d.showModal()
    if (!abierto && d.open) d.close()
  }, [abierto])

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-titulo`}
      onClose={alCerrar}
      onClick={(e) => {
        if (e.target === ref.current) alCerrar()
      }}
      className={cn(
        'dialogo m-auto rounded-xl border border-linea bg-superficie p-0 text-tinta shadow-xl',
        ancho === 'md' ? 'max-w-lg' : 'max-w-2xl',
      )}
    >
      {abierto && (
        <div className="dialogo-cuerpo flex flex-col">
          <header className="flex items-start justify-between gap-4 border-b border-linea px-5 py-4">
            <div>
              <h2 id={`${id}-titulo`} className="text-lg font-semibold">
                {titulo}
              </h2>
              {descripcion && <div className="mt-1 text-sm text-tenue">{descripcion}</div>}
            </div>
            <button type="button" onClick={alCerrar} className="-m-1 rounded-md p-1 text-tenue hover:bg-superficie-2 hover:text-tinta" aria-label="Cerrar">
              <X className="size-5" />
            </button>
          </header>
          <div className="overflow-y-auto px-5 py-4">{children}</div>
          {pie && <footer className="flex flex-wrap justify-end gap-2 border-t border-linea px-5 py-3">{pie}</footer>}
        </div>
      )}
    </dialog>
  )
}
