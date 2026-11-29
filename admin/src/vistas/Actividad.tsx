// Línea de tiempo de commits y PRs del repo, agrupada por día y filtrable por persona, carpeta y tipo.
import { useQueryClient } from '@tanstack/react-query'
import { GitCommitHorizontal, GitMerge, GitPullRequestArrow, GitPullRequestClosed, History, SearchX, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { useActividad, useConexion, useEquipo, useMockups } from '../datos/consultas.ts'
import { filtrarActividad } from '../lib/actividad.ts'
import { fechaHora, haceCuanto } from '../lib/fechas.ts'
import { miembroDe } from '../lib/permisos.ts'
import type { EventoActividad, Miembro, TipoEvento } from '../lib/tipos.ts'
import { compararEs } from '../lib/validacion.ts'
import { Boton } from '../ui/Boton.tsx'
import { CampoSelect } from '../ui/Campo.tsx'
import { Avatar, CabeceraVista, EnlaceExterno, ErrorCarga, ListaCargando, Tarjeta, Vacio } from '../ui/piezas.tsx'
import { Chip } from './compartido/controles.tsx'
import { partirId, rutaMockups, urlGitHub } from './compartido/enlaces.ts'

const TIPOS: ReadonlyArray<{ valor: TipoEvento; texto: string }> = [
  { valor: 'commit', texto: 'Commits' },
  { valor: 'pr-abierto', texto: 'PRs abiertos' },
  { valor: 'pr-mergeado', texto: 'Mergeados' },
  { valor: 'pr-cerrado', texto: 'Cerrados' },
]

const ICONOS: Record<TipoEvento, ReactNode> = {
  commit: <GitCommitHorizontal className="size-3.5" aria-hidden="true" />,
  'pr-abierto': <GitPullRequestArrow className="size-3.5" aria-hidden="true" />,
  'pr-mergeado': <GitMerge className="size-3.5" aria-hidden="true" />,
  'pr-cerrado': <GitPullRequestClosed className="size-3.5" aria-hidden="true" />,
}

const esTipo = (v: string): v is TipoEvento => TIPOS.some((t) => t.valor === v)

/** "pr:12" → "#12". */
const numeroPR = (e: EventoActividad): string => `#${e.id.replace(/^pr:/, '')}`

function accion(e: EventoActividad): string {
  switch (e.tipo) {
    case 'commit':
      return 'hizo commit'
    case 'pr-abierto':
      return `abrió el PR ${numeroPR(e)}`
    case 'pr-mergeado':
      return `mergeó el PR ${numeroPR(e)}`
    case 'pr-cerrado':
      return `cerró sin mergear el PR ${numeroPR(e)}`
  }
}

// ── Agrupación por día ────────────────────────────────────────────────────────

const fechaLarga = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' })
const fechaLargaConAnio = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

const inicioDelDia = (d: Date): number => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()

function etiquetaDia(fecha: Date, ahora: Date = new Date()): string {
  const dias = Math.round((inicioDelDia(ahora) - inicioDelDia(fecha)) / 86_400_000)
  if (dias === 0) return 'Hoy'
  if (dias === 1) return 'Ayer'
  const texto = (fecha.getFullYear() === ahora.getFullYear() ? fechaLarga : fechaLargaConAnio).format(fecha)
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

interface GrupoDia {
  clave: number
  etiqueta: string
  eventos: EventoActividad[]
}

/** Los eventos ya vienen ordenados de más reciente a más antiguo. */
function agruparPorDia(eventos: EventoActividad[]): GrupoDia[] {
  const grupos: GrupoDia[] = []
  for (const e of eventos) {
    const clave = inicioDelDia(e.fecha)
    const ultimo = grupos.at(-1)
    if (ultimo?.clave === clave) ultimo.eventos.push(e)
    else grupos.push({ clave, etiqueta: etiquetaDia(e.fecha), eventos: [e] })
  }
  return grupos
}

// ── Vista ─────────────────────────────────────────────────────────────────────

export function Actividad() {
  const { eventos, cargando, error } = useActividad()
  const equipo = useEquipo()
  const mockups = useMockups()
  const { repo, clave } = useConexion()
  const qc = useQueryClient()
  const [params, setParams] = useSearchParams()

  const persona = params.get('persona') ?? ''
  const socio = params.get('socio') ?? ''
  const tipos = params.getAll('tipo').filter(esTipo)
  const hayFiltros = persona !== '' || socio !== '' || tipos.length > 0

  const miembros = equipo.data ?? []
  const carpetas = [...new Set([...miembros.map((m) => m.socio), ...(mockups.data ?? []).map((m) => m.socio), ...(socio ? [socio] : [])])].sort(compararEs)
  const visibles = filtrarActividad(eventos, { usuario: persona, socio, tipos })

  function cambiar(clave: 'persona' | 'socio', valor: string) {
    const p = new URLSearchParams(params)
    if (valor) p.set(clave, valor)
    else p.delete(clave)
    setParams(p, { replace: true })
  }

  function alternarTipo(tipo: TipoEvento, activo: boolean) {
    const p = new URLSearchParams(params)
    const siguientes = activo ? [...tipos, tipo] : tipos.filter((t) => t !== tipo)
    p.delete('tipo')
    // Se conserva el orden de TIPOS para que la URL sea estable.
    for (const t of TIPOS) if (siguientes.includes(t.valor)) p.append('tipo', t.valor)
    setParams(p, { replace: true })
  }

  function reintentar() {
    void qc.invalidateQueries({ queryKey: ['commits', clave] })
    void qc.invalidateQueries({ queryKey: ['pulls', clave] })
  }

  const quitarFiltros = (
    <Boton icono={<X className="size-4" />} onClick={() => setParams({}, { replace: true })}>
      Quitar filtros
    </Boton>
  )

  return (
    <>
      <CabeceraVista titulo="Actividad" descripcion="Commits y PRs recientes del repo. Pulsa un mockup para verlo en la lista de mockups." />

      <div className="mb-4 space-y-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:max-w-2xl">
          <CampoSelect etiqueta="Persona" value={persona} onChange={(e) => cambiar('persona', e.target.value)}>
            <option value="">Todas las personas</option>
            {miembros.map((m) => (
              <option key={m.usuario} value={m.usuario}>
                {m.nombre} (@{m.usuario})
              </option>
            ))}
            {/* Un enlace compartido puede filtrar por alguien que no está en equipo.json. */}
            {persona && !miembros.some((m) => m.usuario === persona) && <option value={persona}>@{persona}</option>}
          </CampoSelect>
          <CampoSelect etiqueta="Carpeta" value={socio} onChange={(e) => cambiar('socio', e.target.value)}>
            <option value="">Todas las carpetas</option>
            {carpetas.map((s) => (
              <option key={s} value={s}>
                mockups/{s}/
              </option>
            ))}
          </CampoSelect>
        </div>
        <div role="group" aria-labelledby="actividad-tipo" className="flex flex-wrap items-center gap-2">
          <span id="actividad-tipo" className="mr-1 text-sm font-medium">
            Tipo
          </span>
          {TIPOS.map((t) => (
            <Chip key={t.valor} activo={tipos.includes(t.valor)} alCambiar={(activo) => alternarTipo(t.valor, activo)}>
              {t.texto}
            </Chip>
          ))}
          {hayFiltros && (
            <Boton variante="fantasma" tamano="sm" className="h-10 sm:h-8" icono={<X className="size-4" />} onClick={() => setParams({}, { replace: true })}>
              Quitar filtros
            </Boton>
          )}
        </div>
      </div>

      {cargando ? (
        <Tarjeta>
          <ListaCargando filas={6} />
        </Tarjeta>
      ) : error ? (
        <Tarjeta>
          <ErrorCarga error={error} reintentar={reintentar} />
        </Tarjeta>
      ) : eventos.length === 0 ? (
        <Tarjeta>
          <Vacio
            icono={<History className="size-6" />}
            titulo="Aún no hay actividad"
            accion={
              <EnlaceExterno href={urlGitHub(repo, 'pulls')} className="text-sm">
                Abrir los PRs en GitHub
              </EnlaceExterno>
            }
          >
            Aquí aparecen los commits y PRs del repo en cuanto alguien haga el primero.
          </Vacio>
        </Tarjeta>
      ) : visibles.length === 0 ? (
        <Tarjeta>
          <Vacio icono={<SearchX className="size-6" />} titulo="Nada con estos filtros" accion={quitarFiltros} />
        </Tarjeta>
      ) : (
        <div className="space-y-6">
          {agruparPorDia(visibles).map((g) => (
            <section key={g.clave} aria-labelledby={`dia-${g.clave}`}>
              <h2 id={`dia-${g.clave}`} className="mb-2 text-sm font-semibold text-tenue">
                {g.etiqueta}
              </h2>
              <Tarjeta>
                <ol className="divide-y divide-linea">
                  {g.eventos.map((e) => (
                    <FilaEvento key={e.id} evento={e} equipo={miembros} />
                  ))}
                </ol>
              </Tarjeta>
            </section>
          ))}
        </div>
      )}
    </>
  )
}

function FilaEvento({ evento, equipo }: { evento: EventoActividad; equipo: Miembro[] }) {
  const nombre = evento.usuario ? (miembroDe(equipo, evento.usuario)?.nombre ?? evento.usuario) : 'Alguien sin cuenta de GitHub'

  return (
    <li className="flex gap-3 px-4 py-3">
      <Avatar login={evento.usuario} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <p className="flex min-w-0 items-center gap-1.5 text-sm">
            <span className="shrink-0 text-tenue">{ICONOS[evento.tipo]}</span>
            <span className="min-w-0">
              <strong className="font-semibold">{nombre}</strong> {accion(evento)}
            </span>
          </p>
          <p className="flex shrink-0 items-center gap-3 text-xs text-tenue">
            <time dateTime={evento.fecha.toISOString()} title={fechaHora(evento.fecha)}>
              {haceCuanto(evento.fecha)}
            </time>
            <EnlaceExterno href={evento.url} className="min-h-10 sm:min-h-0">
              Ver en GitHub
            </EnlaceExterno>
          </p>
        </div>
        <p className="mt-0.5 text-sm break-words text-tenue">{evento.titulo}</p>
        {evento.mockups.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Mockups mencionados">
            {evento.mockups.map((id) => {
              const partes = partirId(id)
              return (
                <li key={id}>
                  <Link
                    to={partes ? rutaMockups({ socio: partes.socio, q: partes.empresa }) : rutaMockups({ q: id })}
                    className="inline-flex h-10 items-center rounded-full border border-linea bg-superficie-2 px-3 font-mono text-xs text-tinta hover:border-acento hover:text-acento sm:h-6 sm:px-2.5"
                  >
                    {id}
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </li>
  )
}
