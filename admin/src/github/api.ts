// Operaciones del panel sobre el repo, encima del cliente REST.
import type {
  AnotacionGitHub,
  ArchivoPlantilla,
  CommitGitHub,
  PullGitHub,
  RepoRef,
  RunGitHub,
  UsuarioGitHub,
} from '../lib/tipos.ts'
import { decodificarBase64, ErrorGitHub, type ClienteGitHub } from './cliente.ts'

const r = (repo: RepoRef) => `/repos/${repo.owner}/${repo.nombre}`

export interface InfoRepo {
  default_branch: string
  html_url: string
  private: boolean
  permissions?: { admin: boolean; push: boolean; pull: boolean }
}

interface RespuestaContenido {
  type: string
  sha: string
  content?: string
  encoding?: string
}

interface EntradaArbol {
  path: string
  type: 'blob' | 'tree' | 'commit'
  sha: string
}

interface RespuestaArbol {
  tree: EntradaArbol[]
  truncated: boolean
}

interface RespuestaBlob {
  content: string
  encoding: 'base64' | 'utf-8'
}

interface Job {
  id: number
  name: string
  conclusion: string | null
  check_run_url: string
  html_url: string | null
}

export const obtenerUsuario = (c: ClienteGitHub) => c.get<UsuarioGitHub>('/user')

export const obtenerUsuarioPorLogin = (c: ClienteGitHub, login: string) =>
  c.get<UsuarioGitHub>(`/users/${encodeURIComponent(login)}`)

export const obtenerRepo = (c: ClienteGitHub, repo: RepoRef) => c.get<InfoRepo>(r(repo))

/** Avatar público de un usuario de GitHub sin gastar una petición a la API. */
export const avatarDe = (login: string, tam = 80) => `https://github.com/${encodeURIComponent(login)}.png?size=${tam}`

export async function leerArchivo(c: ClienteGitHub, repo: RepoRef, ruta: string, ref?: string): Promise<string> {
  const res = await c.get<RespuestaContenido>(`${r(repo)}/contents/${ruta}`, { ref })
  if (res.type !== 'file' || res.content === undefined) {
    throw new ErrorGitHub(422, `${ruta} no es un archivo de texto.`)
  }
  return decodificarBase64(res.content)
}

export async function leerJson<T>(c: ClienteGitHub, repo: RepoRef, ruta: string, ref?: string): Promise<T> {
  const texto = await leerArchivo(c, repo, ruta, ref)
  try {
    return JSON.parse(texto) as T
  } catch {
    throw new ErrorGitHub(422, `${ruta} en el repo no es JSON válido. Corrígelo antes de usar el panel.`)
  }
}

async function arbol(c: ClienteGitHub, repo: RepoRef, ref: string): Promise<EntradaArbol[]> {
  const res = await c.get<RespuestaArbol>(`${r(repo)}/git/trees/${encodeURIComponent(ref)}`, { recursive: 1 })
  if (res.truncated) {
    throw new ErrorGitHub(422, 'El repo es demasiado grande para listarlo de una vez. Haz este cambio desde tu equipo con git.')
  }
  return res.tree
}

/** Rutas de todos los archivos bajo `prefijo` (p. ej. "mockups/socio-1/empresa-a/"). */
export async function listarArchivos(c: ClienteGitHub, repo: RepoRef, prefijo: string, ref: string): Promise<string[]> {
  return (await arbol(c, repo, ref)).filter((e) => e.type === 'blob' && e.path.startsWith(prefijo)).map((e) => e.path)
}

/** Archivos de plantillas/<dir>/ con su contenido, con rutas relativas a la plantilla. */
export async function leerPlantilla(c: ClienteGitHub, repo: RepoRef, dir: string, ref: string): Promise<ArchivoPlantilla[]> {
  const prefijo = `plantillas/${dir}/`
  const entradas = (await arbol(c, repo, ref)).filter((e) => e.type === 'blob' && e.path.startsWith(prefijo))
  return Promise.all(
    entradas.map(async (e) => {
      const blob = await c.get<RespuestaBlob>(`${r(repo)}/git/blobs/${e.sha}`)
      const contenido = blob.encoding === 'base64' ? decodificarBase64(blob.content) : blob.content
      return { ruta: e.path.slice(prefijo.length), contenido }
    }),
  )
}

export async function listarRuns(c: ClienteGitHub, repo: RepoRef, porPagina = 30): Promise<RunGitHub[]> {
  const res = await c.get<{ workflow_runs: RunGitHub[] }>(`${r(repo)}/actions/runs`, { per_page: porPagina })
  return res.workflow_runs
}

/** Anotaciones (errores, avisos) de todos los jobs de un run. */
export async function anotacionesDeRun(c: ClienteGitHub, repo: RepoRef, runId: number): Promise<AnotacionGitHub[]> {
  const { jobs } = await c.get<{ jobs: Job[] }>(`${r(repo)}/actions/runs/${runId}/jobs`)
  const porJob = await Promise.all(
    jobs.map((job) => {
      const checkRunId = job.check_run_url.split('/').pop()
      return checkRunId ? c.get<AnotacionGitHub[]>(`${r(repo)}/check-runs/${checkRunId}/annotations`) : Promise.resolve([])
    }),
  )
  return porJob.flat()
}

export const lanzarDeploy = (c: ClienteGitHub, repo: RepoRef, rama: string) =>
  c.post<void>(`${r(repo)}/actions/workflows/deploy.yml/dispatches`, { ref: rama })

export const listarCommits = (c: ClienteGitHub, repo: RepoRef, porPagina = 40) =>
  c.get<CommitGitHub[]>(`${r(repo)}/commits`, { per_page: porPagina })

export const listarPulls = (c: ClienteGitHub, repo: RepoRef, estado: 'open' | 'all' = 'all', porPagina = 40) =>
  c.get<PullGitHub[]>(`${r(repo)}/pulls`, { state: estado, per_page: porPagina, sort: 'updated', direction: 'desc' })

/** Invita a un usuario como colaborador con permiso de escritura (requiere ser admin del repo). */
export const invitarColaborador = (c: ClienteGitHub, repo: RepoRef, login: string) =>
  c.put<unknown>(`${r(repo)}/collaborators/${encodeURIComponent(login)}`, { permission: 'push' })
