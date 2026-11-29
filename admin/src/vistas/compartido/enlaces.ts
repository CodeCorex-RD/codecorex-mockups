// URLs que comparten las vistas: sitio publicado, páginas del repo en GitHub y la vista de mockups filtrada.
import type { IdMockup, RepoRef } from '../../lib/tipos.ts'

/** Sitio en GitHub Pages: el owner va en minúsculas porque así lo sirve el hostname. */
export const urlSitio = (repo: RepoRef, ruta = ''): string => `https://${repo.owner.toLowerCase()}.github.io/${repo.nombre}/${ruta}`

/** Página del repo en github.com, p. ej. urlGitHub(repo, 'settings/access'). */
export const urlGitHub = (repo: RepoRef, sub = ''): string => `https://github.com/${repo.owner}/${repo.nombre}${sub ? `/${sub}` : ''}`

/** Ruta interna a /mockups con los filtros que entiende esa vista (socio y búsqueda). */
export function rutaMockups({ socio, q }: { socio?: string; q?: string }): string {
  const p = new URLSearchParams()
  if (socio) p.set('socio', socio)
  if (q) p.set('q', q)
  const texto = p.toString()
  return texto ? `/mockups?${texto}` : '/mockups'
}

/** "socio-1/empresa-a" → { socio, empresa }; null si no tiene esa forma. */
export function partirId(id: string): IdMockup | null {
  const [socio, empresa, ...resto] = id.split('/')
  if (!socio || !empresa || resto.length > 0) return null
  return { socio, empresa }
}
