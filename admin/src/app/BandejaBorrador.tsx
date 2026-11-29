// Barra fija con los cambios de mockups sin enviar. Se envían todos juntos en un solo PR.
import { GitPullRequestArrow, Trash2, Undo2 } from 'lucide-react'
import { useState } from 'react'
import { useConexion } from '../datos/consultas.ts'
import { planDeBorrador, useEnviarPR } from '../datos/enviar.ts'
import { describirOperacion, useBorrador } from '../estado/borrador.ts'
import { Boton } from '../ui/Boton.tsx'
import { Dialogo } from '../ui/Dialogo.tsx'
import { useNotificaciones } from '../ui/avisos.tsx'
import { EnlaceExterno } from '../ui/piezas.tsx'

export function BandejaBorrador() {
  const { ops, quitar, descartar } = useBorrador()
  const { cliente, repo } = useConexion()
  const enviar = useEnviarPR()
  const mostrar = useNotificaciones((s) => s.mostrar)
  const [revisando, setRevisando] = useState(false)

  if (ops.length === 0) return null

  function confirmar() {
    enviar.mutate(({ base, login }) => planDeBorrador(cliente, repo, base, ops, login), {
      onSuccess: (pr) => {
        descartar()
        setRevisando(false)
        mostrar({
          tipo: 'exito',
          titulo: `PR #${pr.numero} abierto`,
          detalle: (
            <>
              Necesita la aprobación de otro socio y la validación en verde.{' '}
              <EnlaceExterno href={pr.url}>Ver PR</EnlaceExterno>
            </>
          ),
        })
      },
      onError: (e) => mostrar({ tipo: 'error', titulo: 'No se pudo abrir el PR', detalle: e.message }),
    })
  }

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-linea bg-superficie/95 backdrop-blur lg:left-64">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:px-10">
          <p className="mr-auto text-sm">
            <span className="font-semibold">{ops.length === 1 ? '1 cambio sin enviar' : `${ops.length} cambios sin enviar`}</span>
            <span className="hidden text-tenue sm:inline"> · se enviarán juntos como un PR</span>
          </p>
          <Boton variante="fantasma" tamano="sm" icono={<Undo2 className="size-4" />} onClick={descartar}>
            Descartar
          </Boton>
          <Boton variante="primario" tamano="sm" icono={<GitPullRequestArrow className="size-4" />} onClick={() => setRevisando(true)}>
            Revisar y enviar
          </Boton>
        </div>
      </div>

      <Dialogo
        abierto={revisando}
        alCerrar={() => setRevisando(false)}
        titulo="Enviar cambios como PR"
        descripcion="Se crea una rama nueva con estos cambios y se abre un PR hacia la rama principal. Nada se publica hasta que otro socio lo apruebe y se mergee."
        pie={
          <>
            <Boton variante="secundario" onClick={() => setRevisando(false)}>
              Seguir editando
            </Boton>
            <Boton variante="primario" cargando={enviar.isPending} onClick={confirmar} icono={<GitPullRequestArrow className="size-4" />}>
              Abrir PR
            </Boton>
          </>
        }
      >
        <ul className="divide-y divide-linea rounded-lg border border-linea">
          {ops.map((op, i) => (
            <li key={i} className="flex items-center gap-3 px-3 py-2.5 text-sm">
              <span className="flex-1">{describirOperacion(op)}</span>
              <button type="button" onClick={() => quitar(i)} className="rounded-md p-1.5 text-tenue hover:bg-superficie-2 hover:text-peligro" title="Quitar este cambio">
                <Trash2 className="size-4" />
                <span className="sr-only">Quitar este cambio</span>
              </button>
            </li>
          ))}
        </ul>
      </Dialogo>
    </>
  )
}
