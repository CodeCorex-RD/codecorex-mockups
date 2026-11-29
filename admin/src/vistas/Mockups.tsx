import { CheckCheck, Columns2, ExternalLink, FolderPlus, Hourglass, Pencil, Plus, Search, Trash2, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { useEquipo, useMockups, usePulls, useYo } from '../datos/consultas.ts'
import { aplicarOperaciones, idsAfectados, useBorrador } from '../estado/borrador.ts'
import { useSesion } from '../estado/sesion.ts'
import { mockupsMencionados } from '../lib/actividad.ts'
import { cn } from '../lib/cn.ts'
import { idMockup, versionesDeEmpresa } from '../lib/manifiesto.ts'
import { puedeEditarMockup } from '../lib/permisos.ts'
import type { Estado, Mockup } from '../lib/tipos.ts'
import { useNotificaciones } from '../ui/avisos.tsx'
import { Boton } from '../ui/Boton.tsx'
import { claseEntrada } from '../ui/Campo.tsx'
import { Aviso, CabeceraVista, colorSocio, ErrorCarga, Insignia, InsigniaEstado, ListaCargando, PuntoSocio, Tarjeta, Vacio } from '../ui/piezas.tsx'
import { DialogoEditarMockup, DialogoEliminarMockups, DialogoNuevoMockup } from './mockups/DialogosMockup.tsx'

export function Mockups() {
  const repo = useSesion((s) => s.repo)
  const mockups = useMockups()
  const equipo = useEquipo()
  const pulls = usePulls()
  const { yo } = useYo()
  const { ops, actualizar } = useBorrador()
  const mostrar = useNotificaciones((s) => s.mostrar)
  const [params, setParams] = useSearchParams()
  const [seleccion, setSeleccion] = useState<Set<string>>(new Set())
  const [nuevoAbierto, setNuevoAbierto] = useState(false)
  const [editando, setEditando] = useState<Mockup | null>(null)
  const [eliminando, setEliminando] = useState<Mockup[]>([])

  const q = params.get('q') ?? ''
  const socioFiltro = params.get('socio') ?? ''
  const estadoFiltro = params.get('estado') ?? ''
  const soloMios = params.get('mios') === '1'

  function filtrar(clave: string, valor: string) {
    const p = new URLSearchParams(params)
    if (valor) p.set(clave, valor)
    else p.delete(clave)
    setParams(p, { replace: true })
  }

  const miembros = equipo.data ?? []
  const socios = miembros.map((m) => m.socio)
  const sitio = repo ? `https://${repo.owner.toLowerCase()}.github.io/${repo.nombre}/` : ''

  // Lo que verás cuando se mergee el borrador: main + tus operaciones pendientes.
  const { vista, errorBorrador } = useMemo(() => {
    const base = mockups.data ?? []
    try {
      return { vista: aplicarOperaciones(base, ops), errorBorrador: null }
    } catch (e) {
      return { vista: base, errorBorrador: e instanceof Error ? e.message : String(e) }
    }
  }, [mockups.data, ops])

  const pendientes = useMemo(() => new Set(idsAfectados(ops)), [ops])

  // PR abiertos que mencionan cada mockup (por la rama o el título).
  const prsPorMockup = useMemo(() => {
    const ids = vista.map(idMockup)
    const mapa = new Map<string, number[]>()
    for (const pr of pulls.data ?? []) {
      if (pr.state !== 'open') continue
      for (const id of mockupsMencionados(`${pr.head.ref} ${pr.title}`, ids)) mapa.set(id, [...(mapa.get(id) ?? []), pr.number])
    }
    return mapa
  }, [pulls.data, vista])

  const filtrados = vista.filter((m) => {
    const texto = `${m.titulo} ${m.rubro} ${m.empresa} ${m.socio}`.toLowerCase()
    return (
      (!q || texto.includes(q.toLowerCase())) &&
      (!socioFiltro || m.socio === socioFiltro) &&
      (!estadoFiltro || m.estado === estadoFiltro) &&
      (!soloMios || m.socio === yo?.socio)
    )
  })

  const editables = filtrados.filter((m) => puedeEditarMockup(yo, m))
  const seleccionados = filtrados.filter((m) => seleccion.has(idMockup(m)))
  const todosMarcados = editables.length > 0 && editables.every((m) => seleccion.has(idMockup(m)))
  const paraCrear = yo?.activo ? (yo.rol === 'admin' ? miembros.filter((m) => m.activo) : [yo]) : []

  function alternar(id: string) {
    setSeleccion((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  }

  function marcarEstado(estado: Estado) {
    const cambiar = seleccionados.filter((m) => m.estado !== estado)
    for (const m of cambiar) actualizar({ socio: m.socio, empresa: m.empresa }, { estado })
    setSeleccion(new Set())
    mostrar({
      tipo: 'exito',
      titulo: cambiar.length === 0 ? `Ya estaban como "${estado}"` : `${cambiar.length} ${cambiar.length === 1 ? 'mockup marcado' : 'mockups marcados'} como "${estado}"`,
      detalle: 'Quedan en "cambios sin enviar" hasta que abras el PR.',
    })
  }

  const hayFiltros = Boolean(q || socioFiltro || estadoFiltro || soloMios)

  return (
    <>
      <CabeceraVista
        titulo="Mockups"
        descripcion="Edita, crea o elimina mockups. Los cambios se juntan en un borrador y se envían como un PR para que otro socio los revise."
        acciones={
          paraCrear.length > 0 && (
            <Boton variante="primario" icono={<Plus className="size-4" />} onClick={() => setNuevoAbierto(true)}>
              Nuevo mockup
            </Boton>
          )
        }
      />

      {yo === null && !equipo.isPending && (
        <Aviso tipo="aviso" className="mb-4">
          Tu usuario no está en equipo.json: puedes ver los mockups pero no proponer cambios.
        </Aviso>
      )}
      {errorBorrador && (
        <Aviso tipo="error" className="mb-4" titulo="Tu borrador ya no encaja con main">
          {errorBorrador} Quita ese cambio desde «Revisar y enviar» o descarta el borrador.
        </Aviso>
      )}

      {/* Filtros */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="relative min-w-56 flex-1">
          <span className="sr-only">Buscar</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-tenue" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => filtrar('q', e.target.value)}
            placeholder="Buscar por título, rubro o empresa"
            className={cn(claseEntrada, 'pl-9')}
          />
        </label>
        <label>
          <span className="sr-only">Socio</span>
          <select value={socioFiltro} onChange={(e) => filtrar('socio', e.target.value)} className={cn(claseEntrada, 'w-auto')}>
            <option value="">Todos los socios</option>
            {miembros.map((m) => (
              <option key={m.socio} value={m.socio}>
                {m.nombre}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Estado</span>
          <select value={estadoFiltro} onChange={(e) => filtrar('estado', e.target.value)} className={cn(claseEntrada, 'w-auto')}>
            <option value="">Todos los estados</option>
            <option value="en progreso">En progreso</option>
            <option value="listo">Listo</option>
          </select>
        </label>
        {yo && (
          <label className="flex h-10 items-center gap-2 rounded-lg border border-linea bg-superficie px-3 text-sm">
            <input type="checkbox" checked={soloMios} onChange={(e) => filtrar('mios', e.target.checked ? '1' : '')} className="size-4 accent-acento" />
            Solo los míos
          </label>
        )}
        {hayFiltros && (
          <Boton variante="fantasma" icono={<X className="size-4" />} onClick={() => setParams({}, { replace: true })}>
            Quitar filtros
          </Boton>
        )}
      </div>

      {/* Acciones en lote */}
      {seleccionados.length > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-2 rounded-lg border border-acento/30 bg-acento-suave px-3 py-2 text-sm">
          <span className="mr-auto font-medium">
            {seleccionados.length} {seleccionados.length === 1 ? 'seleccionado' : 'seleccionados'}
          </span>
          <Boton tamano="sm" icono={<CheckCheck className="size-4" />} onClick={() => marcarEstado('listo')}>
            Marcar como listos
          </Boton>
          <Boton tamano="sm" icono={<Hourglass className="size-4" />} onClick={() => marcarEstado('en progreso')}>
            Marcar en progreso
          </Boton>
          <Boton tamano="sm" icono={<Trash2 className="size-4" />} onClick={() => setEliminando(seleccionados)}>
            Eliminar
          </Boton>
          <Boton tamano="sm" variante="fantasma" onClick={() => setSeleccion(new Set())}>
            Deseleccionar
          </Boton>
        </div>
      )}

      <Tarjeta>
        <ErrorCarga error={mockups.error} reintentar={() => void mockups.refetch()} />
        {mockups.isPending ? (
          <ListaCargando filas={6} />
        ) : vista.length === 0 ? (
          <Vacio
            icono={<FolderPlus className="size-7" />}
            titulo="Todavía no hay mockups"
            accion={
              paraCrear.length > 0 && (
                <Boton variante="primario" icono={<Plus className="size-4" />} onClick={() => setNuevoAbierto(true)}>
                  Crear el primero
                </Boton>
              )
            }
          >
            Cada mockup es una carpeta mockups/&lt;socio&gt;/&lt;empresa&gt;/ creada desde una plantilla HTML o Vite.
          </Vacio>
        ) : filtrados.length === 0 ? (
          <Vacio titulo="Ningún mockup coincide con estos filtros" accion={<Boton onClick={() => setParams({}, { replace: true })}>Quitar filtros</Boton>} />
        ) : (
          <>
            <div className="hidden grid-cols-12 items-center gap-3 border-b border-linea px-4 py-2 text-xs font-medium text-tenue md:grid">
              <label className="col-span-6 flex items-center gap-3">
                <input
                  type="checkbox"
                  className="size-4 accent-acento"
                  checked={todosMarcados}
                  disabled={editables.length === 0}
                  onChange={() => setSeleccion(todosMarcados ? new Set() : new Set(editables.map(idMockup)))}
                  aria-label="Seleccionar todos los que puedes editar"
                />
                Mockup
              </label>
              <span className="col-span-2">Socio</span>
              <span className="col-span-2">Estado</span>
              <span className="col-span-2 text-right">Acciones</span>
            </div>
            <ul className="divide-y divide-linea">
              {filtrados.map((m) => {
                const id = idMockup(m)
                const editable = puedeEditarMockup(yo, m)
                const pendiente = pendientes.has(id)
                const esNuevo = ops.some((op) => op.tipo === 'agregar' && idMockup(op.datos) === id)
                const prs = prsPorMockup.get(id) ?? []
                const versiones = versionesDeEmpresa(vista, m.empresa).length
                const autor = miembros.find((x) => x.socio === m.socio)
                return (
                  <li key={id} className={cn('grid grid-cols-12 items-center gap-x-3 gap-y-2 px-4 py-3', seleccion.has(id) && 'bg-acento-suave/50')}>
                    <div className="col-span-12 flex min-w-0 items-start gap-3 md:col-span-6">
                      <input
                        type="checkbox"
                        className="mt-1 size-4 shrink-0 accent-acento disabled:opacity-30"
                        checked={seleccion.has(id)}
                        disabled={!editable}
                        onChange={() => alternar(id)}
                        aria-label={`Seleccionar ${m.titulo}`}
                        title={editable ? undefined : 'Solo puedes editar tus propios mockups'}
                      />
                      <div className="min-w-0">
                        <p className="truncate font-medium">{m.titulo}</p>
                        <p className="truncate text-sm text-tenue">
                          {m.empresa} · {m.rubro}
                        </p>
                        {(pendiente || prs.length > 0) && (
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {pendiente && <Insignia tono="aviso">{esNuevo ? 'Nuevo, sin enviar' : 'Cambio sin enviar'}</Insignia>}
                            {prs.map((n) => (
                              <a key={n} href={`https://github.com/${repo?.owner}/${repo?.nombre}/pull/${n}`} target="_blank" rel="noopener noreferrer">
                                <Insignia tono="acento">PR #{n} abierto</Insignia>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="col-span-6 flex min-w-0 items-center gap-2 pl-7 text-sm md:col-span-2 md:pl-0">
                      <PuntoSocio color={colorSocio(m.socio, socios)} />
                      <span className="truncate">{autor?.nombre ?? m.socio}</span>
                    </div>
                    <div className="col-span-6 text-right md:col-span-2 md:text-left">
                      <InsigniaEstado estado={m.estado} />
                    </div>
                    <div className="col-span-12 flex justify-end gap-1 md:col-span-2">
                      {!esNuevo && (
                        <a
                          href={`${sitio}${m.ruta}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md p-2 text-tenue hover:bg-superficie-2 hover:text-tinta"
                          title="Abrir el mockup publicado"
                        >
                          <ExternalLink className="size-4" />
                          <span className="sr-only">Abrir {m.titulo} publicado</span>
                        </a>
                      )}
                      {versiones > 1 && (
                        <a
                          href={`${sitio}#comparar=${m.empresa}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md p-2 text-tenue hover:bg-superficie-2 hover:text-tinta"
                          title={`Comparar las ${versiones} versiones en la galería`}
                        >
                          <Columns2 className="size-4" />
                          <span className="sr-only">Comparar las {versiones} versiones de {m.empresa}</span>
                        </a>
                      )}
                      {editable && (
                        <>
                          <button type="button" onClick={() => setEditando(m)} className="rounded-md p-2 text-tenue hover:bg-superficie-2 hover:text-tinta" title="Editar">
                            <Pencil className="size-4" />
                            <span className="sr-only">Editar {m.titulo}</span>
                          </button>
                          <button type="button" onClick={() => setEliminando([m])} className="rounded-md p-2 text-tenue hover:bg-peligro-suave hover:text-peligro" title="Eliminar">
                            <Trash2 className="size-4" />
                            <span className="sr-only">Eliminar {m.titulo}</span>
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </Tarjeta>

      {nuevoAbierto && <DialogoNuevoMockup abierto alCerrar={() => setNuevoAbierto(false)} vista={vista} miembros={paraCrear} />}
      {editando && <DialogoEditarMockup key={idMockup(editando)} mockup={editando} alCerrar={() => setEditando(null)} />}
      <DialogoEliminarMockups
        mockups={eliminando}
        alCerrar={() => setEliminando([])}
        alConfirmar={() => {
          setEliminando([])
          setSeleccion(new Set())
        }}
      />
    </>
  )
}
