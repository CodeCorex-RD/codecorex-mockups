// Permisos del panel. Reflejan scripts/check-permissions.mjs: un admin puede tocarlo todo; un socio
// solo mockups/<su socio>/, sus registros de mockups.json y el nombre de su registro en equipo.json.
import type { Miembro, Mockup } from './tipos.ts'

export type CampoMiembroEditable = 'nombre' | 'rol' | 'activo'

const mismoUsuario = (a: string, b: string): boolean => a.toLowerCase() === b.toLowerCase()

const esAdminActivo = (yo: Miembro | null): yo is Miembro => yo !== null && yo.activo && yo.rol === 'admin'

/** Busca a un miembro por su login de GitHub, sin distinguir mayúsculas. */
export function miembroDe(equipo: Miembro[], login: string): Miembro | null {
  return equipo.find((m) => mismoUsuario(m.usuario, login)) ?? null
}

export function puedeEditarMockup(yo: Miembro | null, m: Pick<Mockup, 'socio'>): boolean {
  return yo !== null && yo.activo && (yo.rol === 'admin' || yo.socio === m.socio)
}

export function puedeGestionarEquipo(yo: Miembro | null): boolean {
  return esAdminActivo(yo)
}

export function puedeLanzarDeploy(yo: Miembro | null): boolean {
  return esAdminActivo(yo)
}

/**
 * Campos de `objetivo` que `yo` puede cambiar. Un admin no puede quitarse el rol ni desactivarse
 * (así nunca se queda el equipo sin nadie que lo gestione desde el panel).
 */
export function camposEditables(yo: Miembro | null, objetivo: Miembro): CampoMiembroEditable[] {
  if (yo === null || !yo.activo) return []
  const esElMismo = mismoUsuario(yo.usuario, objetivo.usuario)
  if (yo.rol === 'admin') return esElMismo ? ['nombre'] : ['nombre', 'rol', 'activo']
  return esElMismo ? ['nombre'] : []
}
