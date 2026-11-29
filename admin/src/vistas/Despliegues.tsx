// Builds de cada PR (Validar PR) y publicaciones en GitHub Pages (Deploy), con los fallos de cada run.
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ArrowRight, ChevronDown, Clock, GitBranch, Rocket, SearchX, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { useAnotaciones, useConexion, useDespliegues, useRepo, useYo } from '../datos/consultas.ts'
import { lanzarDeploy } from '../github/api.ts'
import { cn } from '../lib/cn.ts'
import { extraerFallos, formatearDuracion, resumenDespliegues } from '../lib/despliegues.ts'
import { fechaHora, haceCuanto } from '../lib/fechas.ts'
import { puedeLanzarDeploy } from '../lib/permisos.ts'
import type { Despliegue, Fallo, Flujo } from '../lib/tipos.ts'
import { Boton, claseBoton } from '../ui/Boton.tsx'
import { useNotificaciones } from '../ui/avisos.tsx'
import { Aviso, Avatar, CabeceraVista, EnlaceExterno, ErrorCarga, Esqueleto, InsigniaRun, ListaCargando, Tarjeta, Vacio } from '../ui/piezas.tsx'
import { Chip, Segmentado } from './compartido/controles.tsx'
import { partirId, rutaMockups, urlGitHub, urlSitio } from './compartido/enlaces.ts'

type FiltroFlujo = 'todos' | Exclude<Flujo, 'otro'>

const OPCIONES_FLUJO = [
  { valor: 'todos', texto: 'Todos' },
  { valor: 'deploy', texto: 'Deploy' },
  { valor: 'validar', texto: 'Validar PR' },
] as const satisfies ReadonlyArray<{ valor: FiltroFlujo; texto: string }>

const TEXTO_FLUJO: Record<Flujo, string> = { deploy: 'Deploy', validar: 'Validar PR', otro: 'Otro flujo' }

const leerFlujo = (v: string | null): FiltroFlujo => (v === 'deploy' || v === 'validar' ? v : 'todos')

/** Tras lanzar el workflow, GitHub tarda unos segundos en crear el run: se vuelve a pedir la lista. */
const ESPERA_RUN_MS = 5000

export function Despliegues() {
  const despliegues = useDespliegues()
  const { yo } = useYo()
  const [params, setParams] = useSearchParams()
  const [abiertos, setAbiertos] = useState<ReadonlySet<number>>(new Set())

  const flujo = leerFlujo(params.get('flujo'))
  const soloFallidos = params.get('fallidos') === '1'

  function cambiarFiltro(clave: 'flujo' | 'fallidos', valor: string | null) {
    const p = new URLSearchParams(params)
    if (valor) p.set(clave, valor)
    else p.delete(clave)
    setParams(p, { replace: true })
  }

  function alternar(id: number) {
    setAbiertos((previos) => {
      const siguientes = new Set(previos)
      if (siguientes.has(id)) siguientes.delete(id)
      else siguientes.add(id)
      return siguientes
    })
  }

  const todos = despliegues.data ?? []
  const visibles = todos.filter((d) => (flujo === 'todos' || d.flujo === flujo) && (!soloFallidos || d.estado === 'fallo'))

  return (
    <>
      <CabeceraVista
        titulo="Despliegues"
        descripcion="Cada PR pasa por Validar PR; cada merge en la rama principal publica el sitio con Deploy."
        acciones={puedeLanzarDeploy(yo) && <BotonPublicar />}
      />

      <Resumen despliegues={despliegues.data} />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Segmentado etiqueta="Flujo" opciones={OPCIONES_FLUJO} valor={flujo} alCambiar={(v) => cambiarFiltro('flujo', v === 'todos' ? null : v)} />
        <Chip activo={soloFallidos} alCambiar={(v) => cambiarFiltro('fallidos', v ? '1' : null)}>
          Solo fallidos
        </Chip>
        {despliegues.data && (
          <p className="ml-auto text-sm text-tenue" aria-live="polite">
            {visibles.length === 1 ? '1 ejecución' : `${visibles.length} ejecuciones`}
          </p>
        )}
      </div>

      <Tarjeta>
        {despliegues.isPending ? (
          <ListaCargando filas={6} />
        ) : despliegues.error ? (
          <ErrorCarga error={despliegues.error} reintentar={() => void despliegues.refetch()} />
        ) : todos.length === 0 ? (
          <SinEjecuciones puedePublicar={puedeLanzarDeploy(yo)} />
        ) : visibles.length === 0 ? (
          <Vacio
            icono={<SearchX className="size-6" />}
            titulo="Nada con estos filtros"
            accion={
              <Boton icono={<X className="size-4" />} onClick={() => setParams({}, { replace: true })}>
                Quitar filtros
              </Boton>
            }
          />
        ) : (
          <ul className="divide-y divide-linea">
            {visibles.map((d) => (
              <FilaRun key={d.id} run={d} abierto={abiertos.has(d.id)} alAlternar={() => alternar(d.id)} />
            ))}
          </ul>
        )}
      </Tarjeta>
    </>
  )
}

function BotonPublicar() {
  const { cliente, repo, clave } = useConexion()
  const info = useRepo()
  const qc = useQueryClient()
  const mostrar = useNotificaciones((s) => s.mostrar)
  const rama = info.data?.default_branch

  const publicar = useMutation<void, Error, string>({
    mutationFn: (base) => lanzarDeploy(cliente, repo, base),
    onSuccess: (_, base) => {
      mostrar({ tipo: 'exito', titulo: 'Publicación lanzada', detalle: `Deploy corre sobre ${base}. Aparecerá en la lista en unos segundos.` })
      void qc.invalidateQueries({ queryKey: ['runs', clave] })
      setTimeout(() => void qc.invalidateQueries({ queryKey: ['runs', clave] }), ESPERA_RUN_MS)
    },
    onError: (e) => mostrar({ tipo: 'error', titulo: 'No se pudo lanzar la publicación', detalle: e.message }),
  })

  return (
    <Boton
      variante="primario"
      icono={<Rocket className="size-4" />}
      cargando={publicar.isPending}
      disabled={!rama}
      onClick={() => rama && publicar.mutate(rama)}
      title={rama ? `Lanza Deploy sobre ${rama} sin esperar a un merge` : 'Cargando el repo…'}
    >
      Publicar ahora
    </Boton>
  )
}

function SinEjecuciones({ puedePublicar }: { puedePublicar: boolean }) {
  const { repo } = useConexion()
  return (
    <Vacio
      icono={<Rocket className="size-6" />}
      titulo="Aún no hay ejecuciones"
      accion={
        puedePublicar ? (
          <BotonPublicar />
        ) : (
          <EnlaceExterno href={urlGitHub(repo, 'actions')} className="text-sm">
            Abrir Actions en GitHub
          </EnlaceExterno>
        )
      }
    >
      Se crean al abrir un PR o al mergear en main.
    </Vacio>
  )
}

// ── Resumen ───────────────────────────────────────────────────────────────────

function Dato({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <Tarjeta className="min-w-0 p-4">
      <p className="text-xs font-medium text-tenue">{etiqueta}</p>
      <div className="mt-2 space-y-1.5 text-sm">{children}</div>
    </Tarjeta>
  )
}

function Fecha({ fecha }: { fecha: Date }) {
  return (
    <time dateTime={fecha.toISOString()} title={fechaHora(fecha)}>
      {haceCuanto(fecha)}
    </time>
  )
}

function Resumen({ despliegues }: { despliegues: Despliegue[] | undefined }) {
  const { repo } = useConexion()
  if (!despliegues) {
    return (
      <div className="mb-6 grid gap-3 sm:grid-cols-3" role="status" aria-label="Cargando resumen">
        {[0, 1, 2].map((i) => (
          <Esqueleto key={i} className="h-24" />
        ))}
      </div>
    )
  }

  const { ultimoDeploy, ultimoDeployExitoso, tasaExitoDeploy, enCurso } = resumenDespliegues(despliegues)
  const sitio = urlSitio(repo)

  return (
    <div className="mb-6 grid gap-3 sm:grid-cols-3">
      <Dato etiqueta="Último deploy">
        {ultimoDeploy ? (
          <>
            <p className="flex flex-wrap items-center gap-2">
              <InsigniaRun estado={ultimoDeploy.estado} />
              <span className="text-tenue">
                <Fecha fecha={ultimoDeploy.inicio} />
              </span>
            </p>
            {ultimoDeploy.estado === 'exito' ? (
              <EnlaceExterno href={sitio}>Ver web publicada</EnlaceExterno>
            ) : (
              ultimoDeployExitoso && (
                <p className="text-tenue">
                  Última publicación correcta <Fecha fecha={ultimoDeployExitoso.inicio} />. <EnlaceExterno href={sitio}>Ver web</EnlaceExterno>
                </p>
              )
            )}
          </>
        ) : (
          <p className="text-tenue">Todavía no se ha publicado nada.</p>
        )}
      </Dato>
      <Dato etiqueta="Tasa de éxito de deploys">
        <p className="text-2xl font-semibold tabular-nums">{tasaExitoDeploy === null ? 'Sin datos' : `${Math.round(tasaExitoDeploy * 100)} %`}</p>
        <p className="text-tenue">{tasaExitoDeploy === null ? 'Aún no ha terminado ningún deploy.' : 'De los últimos deploys terminados.'}</p>
      </Dato>
      <Dato etiqueta="En curso">
        <p className="text-2xl font-semibold tabular-nums">{enCurso}</p>
        <p className="text-tenue">{enCurso === 1 ? 'Ejecución en curso o en cola.' : 'Ejecuciones en curso o en cola.'}</p>
      </Dato>
    </div>
  )
}

// ── Lista de runs ─────────────────────────────────────────────────────────────

function FilaRun({ run, abierto, alAlternar }: { run: Despliegue; abierto: boolean; alAlternar: () => void }) {
  const idPanel = `fallos-run-${run.id}`
  const fallo = run.estado === 'fallo'

  return (
    <li>
      <div className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <div className="w-24 shrink-0 pt-0.5">
            <InsigniaRun estado={run.estado} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium" title={run.titulo}>
              {run.titulo}
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-tenue">
              <span>{TEXTO_FLUJO[run.flujo]}</span>
              {run.rama && (
                <span className="inline-flex min-w-0 items-center gap-1">
                  <GitBranch className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate font-mono">{run.rama}</span>
                </span>
              )}
              {run.actor && (
                <span className="inline-flex items-center gap-1.5">
                  <Avatar login={run.actor} tam="sm" className="size-5" />
                  {run.actor}
                </span>
              )}
              <Fecha fecha={run.inicio} />
              {run.duracionSeg !== null && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3.5" aria-hidden="true" />
                  <span className="sr-only">Duración:</span>
                  {formatearDuracion(run.duracionSeg)}
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-27 sm:shrink-0 sm:pl-0">
          {fallo && (
            <button
              type="button"
              aria-expanded={abierto}
              aria-controls={idPanel}
              onClick={alAlternar}
              className={cn(claseBoton('fantasma', 'sm'), 'h-10 sm:h-8')}
            >
              {abierto ? 'Ocultar fallos' : 'Ver fallos'}
              <ChevronDown className={cn('size-4 transition-transform', abierto && 'rotate-180')} aria-hidden="true" />
            </button>
          )}
          <EnlaceExterno href={run.url} className="min-h-10 text-sm sm:min-h-0">
            Ver log en GitHub
          </EnlaceExterno>
        </div>
      </div>
      {fallo && abierto && <PanelFallos id={idPanel} run={run} />}
    </li>
  )
}

function PanelFallos({ id, run }: { id: string; run: Despliegue }) {
  const anotaciones = useAnotaciones(run.id, true)

  let contenido: ReactNode
  if (anotaciones.isPending) {
    contenido = (
      <div className="space-y-2" role="status" aria-label="Cargando los fallos del run">
        <Esqueleto className="h-4 w-2/3" />
        <Esqueleto className="h-4 w-1/2" />
      </div>
    )
  } else if (anotaciones.error) {
    contenido = (
      <Aviso tipo="error" titulo="No se pudieron leer los fallos de este run">
        <p>{anotaciones.error.message}</p>
        <button type="button" className="mt-2 font-medium text-acento underline underline-offset-2" onClick={() => void anotaciones.refetch()}>
          Reintentar
        </button>
      </Aviso>
    )
  } else {
    contenido = <ListaFallos fallos={extraerFallos(anotaciones.data)} url={run.url} />
  }

  return (
    <div id={id} className="border-t border-linea bg-superficie-2 px-4 py-3 sm:pl-31">
      {contenido}
    </div>
  )
}

function textoFallo(objetivo: string | null): string {
  if (objetivo === null) return 'Fallo sin identificar'
  if (objetivo === 'panel admin') return 'Falló el panel admin'
  return `Falló el mockup ${objetivo}`
}

function ListaFallos({ fallos, url }: { fallos: Fallo[]; url: string }) {
  if (fallos.length === 0) {
    return (
      <p className="text-sm text-tenue">
        GitHub no registró anotaciones para este run; abre el log completo. <EnlaceExterno href={url}>Abrir log</EnlaceExterno>
      </p>
    )
  }
  return (
    <ul className="space-y-3">
      {fallos.map((f, i) => {
        const id = f.objetivo ? partirId(f.objetivo) : null
        return (
          <li key={i} className="text-sm">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="font-medium">{textoFallo(f.objetivo)}</p>
              {id && (
                <Link to={rutaMockups({ socio: id.socio, q: id.empresa })} className="inline-flex min-h-10 items-center gap-1 text-acento hover:underline sm:min-h-0">
                  Ver el mockup
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
            <pre className="mt-1 font-mono text-xs break-words whitespace-pre-wrap text-tenue">{f.mensaje}</pre>
          </li>
        )
      })}
    </ul>
  )
}
