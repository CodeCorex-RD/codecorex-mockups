// Sesión del panel: token de GitHub, repo y preferencias.
// Con "recordar" el token se guarda en localStorage; si no, en sessionStorage (se borra al cerrar la pestaña).
import { create } from 'zustand'
import type { RepoRef } from '../lib/tipos.ts'

export type Tema = 'claro' | 'oscuro' | 'sistema'

interface DatosSesion {
  token: string
  repo: RepoRef
}

interface EstadoSesion {
  token: string | null
  repo: RepoRef | null
  tema: Tema
  iniciar: (datos: DatosSesion, recordar: boolean) => void
  cerrar: () => void
  cambiarTema: (tema: Tema) => void
}

const CLAVE = 'codecorex-panel:sesion'
const CLAVE_TEMA = 'codecorex-panel:tema'

function esDatosSesion(v: unknown): v is DatosSesion {
  if (typeof v !== 'object' || v === null) return false
  const d = v as Record<string, unknown>
  const repo = d.repo as Record<string, unknown> | undefined
  return typeof d.token === 'string' && typeof repo?.owner === 'string' && typeof repo?.nombre === 'string'
}

function leerGuardada(): DatosSesion | null {
  for (const almacen of [sessionStorage, localStorage]) {
    try {
      const crudo = almacen.getItem(CLAVE)
      if (!crudo) continue
      const datos: unknown = JSON.parse(crudo)
      if (esDatosSesion(datos)) return datos
    } catch {
      // Almacenamiento bloqueado o JSON corrupto: se ignora.
    }
  }
  return null
}

function leerTema(): Tema {
  const t = localStorage.getItem(CLAVE_TEMA)
  return t === 'claro' || t === 'oscuro' ? t : 'sistema'
}

export function aplicarTema(tema: Tema) {
  const oscuro = tema === 'oscuro' || (tema === 'sistema' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', oscuro)
}

const guardada = leerGuardada()

export const useSesion = create<EstadoSesion>((set) => ({
  token: guardada?.token ?? null,
  repo: guardada?.repo ?? null,
  tema: leerTema(),
  iniciar: (datos, recordar) => {
    sessionStorage.removeItem(CLAVE)
    localStorage.removeItem(CLAVE)
    ;(recordar ? localStorage : sessionStorage).setItem(CLAVE, JSON.stringify(datos))
    set({ token: datos.token, repo: datos.repo })
  },
  cerrar: () => {
    sessionStorage.removeItem(CLAVE)
    localStorage.removeItem(CLAVE)
    set({ token: null })
  },
  cambiarTema: (tema) => {
    if (tema === 'sistema') localStorage.removeItem(CLAVE_TEMA)
    else localStorage.setItem(CLAVE_TEMA, tema)
    aplicarTema(tema)
    set({ tema })
  },
}))

/** true si el token está guardado en este dispositivo (opción "Recordar"). */
export function tokenRecordado(): boolean {
  try {
    return localStorage.getItem(CLAVE) !== null
  } catch {
    return false
  }
}

/** Último repo usado (aunque se haya cerrado la sesión), para precargar el login. */
export function repoRecordado(): RepoRef | null {
  return leerGuardada()?.repo ?? null
}
