// Notificaciones breves (toasts) para confirmar acciones o avisar de errores.
import { CheckCircle2, X, XCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { create } from 'zustand'

interface Notificacion {
  id: number
  tipo: 'exito' | 'error'
  titulo: string
  detalle?: ReactNode
}

interface EstadoNotificaciones {
  lista: Notificacion[]
  mostrar: (n: Omit<Notificacion, 'id'>) => void
  cerrar: (id: number) => void
}

let siguiente = 1

export const useNotificaciones = create<EstadoNotificaciones>((set, get) => ({
  lista: [],
  mostrar: (n) => {
    const id = siguiente++
    set((s) => ({ lista: [...s.lista, { ...n, id }] }))
    // Los éxitos se van solos; los errores se quedan hasta que los cierres.
    if (n.tipo === 'exito') setTimeout(() => get().cerrar(id), 8000)
  },
  cerrar: (id) => set((s) => ({ lista: s.lista.filter((n) => n.id !== id) })),
}))

export function ZonaNotificaciones() {
  const { lista, cerrar } = useNotificaciones()
  return (
    <div className="pointer-events-none fixed inset-x-4 top-4 z-50 flex flex-col items-end gap-2 sm:left-auto" aria-live="polite">
      {lista.map((n) => (
        <div
          key={n.id}
          role={n.tipo === 'error' ? 'alert' : 'status'}
          className="pointer-events-auto flex w-full max-w-sm gap-3 rounded-xl border border-linea bg-superficie p-3.5 text-sm shadow-lg"
        >
          {n.tipo === 'exito' ? <CheckCircle2 className="size-5 shrink-0 text-exito" aria-hidden="true" /> : <XCircle className="size-5 shrink-0 text-peligro" aria-hidden="true" />}
          <div className="min-w-0 flex-1">
            <p className="font-medium">{n.titulo}</p>
            {n.detalle && <div className="mt-0.5 text-tenue">{n.detalle}</div>}
          </div>
          <button type="button" onClick={() => cerrar(n.id)} className="-m-1 h-fit rounded p-1 text-tenue hover:text-tinta" aria-label="Cerrar notificación">
            <X className="size-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
