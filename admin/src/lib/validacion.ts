// Constantes y helpers compartidos. Replican scripts/lib.mjs: si cambian allí, hay que cambiarlos aquí.
import type { Estado, Rol } from './tipos.ts'

/** Slug: minúsculas, números y guiones simples (ni al principio ni al final). */
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Login de GitHub: alfanumérico y guiones simples, sin guion al principio ni al final, hasta 39 caracteres. */
export const LOGIN_GITHUB = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/

/** Carpetas que ya usa el sitio publicado: un socio con ese slug pisaría _site/<slug>/. */
export const SOCIOS_RESERVADOS: readonly string[] = ['admin', 'gallery']

export const ESTADOS: readonly Estado[] = ['en progreso', 'listo']

export const ROLES: readonly Rol[] = ['admin', 'socio']

/** Objetivo de mockups por socio. */
export const META_POR_SOCIO = 5

/** Igual que los scripts: JSON con 2 espacios y salto de línea final. */
export function serializarJson(valor: unknown): string {
  return `${JSON.stringify(valor, null, 2)}\n`
}

/** Orden en español con números naturales (socio-2 antes que socio-10). */
export function compararEs(a: string, b: string): number {
  return a.localeCompare(b, 'es', { numeric: true })
}

/** Lista legible de opciones: "a" o "b". */
export function opciones(valores: readonly string[]): string {
  return valores.map((v) => `"${v}"`).join(' o ')
}

export const esTextoNoVacio = (v: unknown): v is string => typeof v === 'string' && v.trim() !== ''
