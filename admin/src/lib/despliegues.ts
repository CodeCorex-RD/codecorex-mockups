// Runs de GitHub Actions → modelo del panel. Los títulos de las anotaciones de fallo los emite
// scripts/build-site.mjs ("Falló el mockup <socio>/<empresa>", "Falló el panel admin", ...).
import type { AnotacionGitHub, Despliegue, EstadoRun, Fallo, Flujo, RunGitHub } from './tipos.ts'

export interface ResumenDespliegues {
  ultimoDeploy: Despliegue | null
  ultimoDeployExitoso: Despliegue | null
  /** Runs de cualquier flujo que siguen en curso o en cola. */
  enCurso: number
  /** Éxitos / (éxitos + fallos) de los últimos deploys terminados, de 0 a 1; null si no hay ninguno. */
  tasaExitoDeploy: number | null
}

/** Cuántos deploys terminados entran en la tasa de éxito. */
const VENTANA_TASA = 20

const FLUJOS = new Map<string, Flujo>([
  ['.github/workflows/deploy.yml', 'deploy'],
  ['.github/workflows/validate.yml', 'validar'],
])

const CONCLUSIONES = new Map<string, EstadoRun>([
  ['success', 'exito'],
  ['failure', 'fallo'],
  ['timed_out', 'fallo'],
  ['action_required', 'fallo'],
  ['startup_failure', 'fallo'],
  ['cancelled', 'cancelado'],
  ['skipped', 'omitido'],
  ['neutral', 'omitido'],
  ['stale', 'omitido'],
])

export function flujoDeRun(run: Pick<RunGitHub, 'path'>): Flujo {
  const ruta = run.path.replace(/@.*$/, '')
  return FLUJOS.get(ruta) ?? 'otro'
}

/**
 * Estado legible de un run. Un run terminado con una conclusión desconocida cuenta como "omitido";
 * un status desconocido (o null sin conclusión), como "en cola".
 */
export function estadoDeRun(status: string | null, conclusion: string | null): EstadoRun {
  if (status === 'completed' || (status === null && conclusion !== null)) {
    return (conclusion !== null && CONCLUSIONES.get(conclusion)) || 'omitido'
  }
  if (status === 'in_progress') return 'en curso'
  return 'en cola'
}

export function normalizarRun(run: RunGitHub): Despliegue {
  const inicio = new Date(run.run_started_at ?? run.created_at)
  const estado = estadoDeRun(run.status, run.conclusion)
  const terminado = estado !== 'en curso' && estado !== 'en cola'
  return {
    id: run.id,
    flujo: flujoDeRun(run),
    titulo: run.display_title,
    estado,
    rama: run.head_branch,
    evento: run.event,
    actor: run.actor?.login ?? null,
    avatar: run.actor?.avatar_url ?? null,
    inicio,
    duracionSeg: terminado ? Math.max(0, Math.round((new Date(run.updated_at).getTime() - inicio.getTime()) / 1000)) : null,
    url: run.html_url,
  }
}

const FALLO_MOCKUP = /^Falló el mockup ([^/\s]+\/[^/\s]+)$/
const FALLO_PANEL = 'Falló el panel admin'

function objetivoDe(titulo: string | null): string | null {
  if (titulo === null) return null
  if (titulo === FALLO_PANEL) return 'panel admin'
  return FALLO_MOCKUP.exec(titulo)?.[1] ?? null
}

/** Fallos de un run a partir de sus anotaciones (solo nivel failure, sin duplicados exactos). */
export function extraerFallos(anotaciones: AnotacionGitHub[]): Fallo[] {
  const vistos = new Set<string>()
  const fallos: Fallo[] = []
  for (const a of anotaciones) {
    if (a.annotation_level !== 'failure') continue
    const fallo: Fallo = { objetivo: objetivoDe(a.title), mensaje: a.message }
    const clave = JSON.stringify([fallo.objetivo, fallo.mensaje])
    if (vistos.has(clave)) continue
    vistos.add(clave)
    fallos.push(fallo)
  }
  return fallos
}

export function resumenDespliegues(ds: Despliegue[]): ResumenDespliegues {
  const deploys = ds.filter((d) => d.flujo === 'deploy').sort((a, b) => b.inicio.getTime() - a.inicio.getTime())
  const terminados = deploys.filter((d) => d.estado === 'exito' || d.estado === 'fallo').slice(0, VENTANA_TASA)
  const exitos = terminados.filter((d) => d.estado === 'exito').length
  return {
    ultimoDeploy: deploys[0] ?? null,
    ultimoDeployExitoso: deploys.find((d) => d.estado === 'exito') ?? null,
    enCurso: ds.filter((d) => d.estado === 'en curso' || d.estado === 'en cola').length,
    tasaExitoDeploy: terminados.length ? exitos / terminados.length : null,
  }
}

const dosCifras = (n: number): string => String(n).padStart(2, '0')

/** "45 s", "3 min 05 s", "1 h 02 min"; null → "En curso". */
export function formatearDuracion(seg: number | null): string {
  if (seg === null) return 'En curso'
  const total = Math.max(0, Math.round(seg))
  if (total < 60) return `${total} s`
  if (total < 3600) return `${Math.floor(total / 60)} min ${dosCifras(total % 60)} s`
  return `${Math.floor(total / 3600)} h ${dosCifras(Math.floor((total % 3600) / 60))} min`
}
