// Identificación del repositorio de GitHub con el que trabaja el panel.
import type { RepoRef } from './tipos.ts'
import { LOGIN_GITHUB } from './validacion.ts'

const NOMBRE_REPO = /^[A-Za-z0-9._-]+$/

function crear(owner: string, nombre: string): RepoRef | null {
  if (!LOGIN_GITHUB.test(owner) || !NOMBRE_REPO.test(nombre) || nombre === '.' || nombre === '..') return null
  return { owner, nombre }
}

/**
 * Repo publicado en GitHub Pages: "<owner>.github.io/<repo>/..." → { owner, nombre: repo }.
 * El owner queda en minúsculas, tal cual viene en el hostname. Otro host → null.
 */
export function detectarRepo(ubicacion: { hostname: string; pathname: string }): RepoRef | null {
  const owner = /^([^.]+)\.github\.io$/i.exec(ubicacion.hostname)?.[1]
  const nombre = ubicacion.pathname.split('/').find((parte) => parte !== '')
  if (owner === undefined || nombre === undefined) return null
  return crear(owner.toLowerCase(), nombre)
}

const URL_GITHUB = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([^/?#\s]+)\/([^/?#\s]+?)(?:\.git)?(?:[/?#].*)?$/i
const OWNER_REPO = /^([^/\s]+)\/([^/\s]+)$/

/** Acepta "owner/repo" o una URL de github.com (con .git o subrutas). Devuelve null si no es válido. */
export function parsearRepo(texto: string): RepoRef | null {
  const t = texto.trim()
  const m = URL_GITHUB.exec(t) ?? OWNER_REPO.exec(t)
  const [, owner, nombre] = m ?? []
  if (owner === undefined || nombre === undefined) return null
  return crear(owner, nombre)
}

export const textoRepo = (r: RepoRef): string => `${r.owner}/${r.nombre}`
