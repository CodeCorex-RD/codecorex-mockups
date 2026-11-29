// Crea una rama con un commit de varios archivos y abre un PR, todo con la Git Data API.
// Así el panel respeta el flujo del repo: nada va directo a main; todo pasa por revisión.
import type { ArchivoCambio, RepoRef } from '../lib/tipos.ts'
import { ErrorGitHub, type ClienteGitHub } from './cliente.ts'

export interface PeticionPR {
  base: string
  rama: string
  titulo: string
  cuerpo: string
  cambios: ArchivoCambio[]
}

export interface ResultadoPR {
  numero: number
  url: string
  rama: string
}

interface EntradaArbolNueva {
  path: string
  mode: '100644'
  type: 'blob'
  content?: string
  sha?: null
}

/** Nombre de rama válido y único: `<prefijo>-<marca de tiempo en base 36>`. */
export function nombreRama(prefijo: string, ahora: Date = new Date()): string {
  const limpio = prefijo
    .toLowerCase()
    .replace(/[^a-z0-9/_-]+/g, '-')
    .replace(/\/{2,}/g, '/')
    .replace(/^[-/]+|[-/]+$/g, '')
  return `${limpio}-p${ahora.getTime().toString(36)}`
}

export async function crearPRConCambios(c: ClienteGitHub, repo: RepoRef, pr: PeticionPR): Promise<ResultadoPR> {
  if (pr.cambios.length === 0) throw new ErrorGitHub(422, 'No hay cambios que enviar.')
  const base = `/repos/${repo.owner}/${repo.nombre}`

  const ref = await c.get<{ object: { sha: string } }>(`${base}/git/ref/heads/${encodeURIComponent(pr.base)}`)
  const padre = ref.object.sha
  const commitPadre = await c.get<{ tree: { sha: string } }>(`${base}/git/commits/${padre}`)

  const entradas: EntradaArbolNueva[] = pr.cambios.map(({ ruta, contenido }) =>
    contenido === null
      ? { path: ruta, mode: '100644', type: 'blob', sha: null }
      : { path: ruta, mode: '100644', type: 'blob', content: contenido },
  )
  const arbol = await c.post<{ sha: string }>(`${base}/git/trees`, { base_tree: commitPadre.tree.sha, tree: entradas })
  const commit = await c.post<{ sha: string }>(`${base}/git/commits`, {
    message: pr.titulo,
    tree: arbol.sha,
    parents: [padre],
  })
  await c.post(`${base}/git/refs`, { ref: `refs/heads/${pr.rama}`, sha: commit.sha })

  const creado = await c.post<{ number: number; html_url: string }>(`${base}/pulls`, {
    title: pr.titulo,
    head: pr.rama,
    base: pr.base,
    body: pr.cuerpo,
  })
  return { numero: creado.number, url: creado.html_url, rama: pr.rama }
}
