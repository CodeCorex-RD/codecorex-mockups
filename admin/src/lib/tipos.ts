// Tipos compartidos del panel. Los esquemas de Mockup y Miembro replican mockups.json y equipo.json:
// si cambian allí (scripts/lib.mjs), hay que cambiarlos aquí.

export type Estado = 'en progreso' | 'listo'
export type Rol = 'admin' | 'socio'
export type TipoPlantilla = 'html' | 'vite'

/** Un registro de mockups.json. */
export interface Mockup {
  socio: string
  empresa: string
  rubro: string
  titulo: string
  /** Siempre `${socio}/${empresa}/`. */
  ruta: string
  estado: Estado
}

export interface IdMockup {
  socio: string
  empresa: string
}

/** Un registro de equipo.json. */
export interface Miembro {
  /** Login de GitHub, sin @. */
  usuario: string
  nombre: string
  /** Slug de su carpeta en mockups/. */
  socio: string
  rol: Rol
  activo: boolean
}

export interface RepoRef {
  owner: string
  nombre: string
}

/** Cambio de un archivo en un commit. `contenido: null` borra el archivo. */
export interface ArchivoCambio {
  ruta: string
  contenido: string | null
}

/** Archivo de una plantilla, con ruta relativa a plantillas/<dir>/ (separador "/"). */
export interface ArchivoPlantilla {
  ruta: string
  contenido: string
}

export interface DatosNuevoMockup {
  tipo: TipoPlantilla
  socio: string
  empresa: string
  rubro: string
  titulo: string
}

// ── Respuestas de la API de GitHub (solo los campos que usamos) ──────────────

export interface UsuarioGitHub {
  login: string
  avatar_url: string
  name: string | null
  html_url: string
}

export interface RunGitHub {
  id: number
  name: string | null
  display_title: string
  /** queued | in_progress | completed | waiting | requested | pending */
  status: string | null
  /** success | failure | cancelled | skipped | timed_out | action_required | neutral | stale | null */
  conclusion: string | null
  event: string
  head_branch: string | null
  head_sha: string
  /** Ruta del workflow, p. ej. ".github/workflows/deploy.yml" (puede traer "@ref" al final). */
  path: string
  run_started_at?: string | null
  created_at: string
  updated_at: string
  html_url: string
  run_attempt?: number
  actor: { login: string; avatar_url: string } | null
}

export interface AnotacionGitHub {
  path: string
  annotation_level: 'failure' | 'warning' | 'notice'
  title: string | null
  message: string
}

export interface CommitGitHub {
  sha: string
  html_url: string
  commit: {
    message: string
    author: { name: string; date: string } | null
  }
  author: { login: string; avatar_url: string } | null
}

export interface PullGitHub {
  number: number
  title: string
  state: 'open' | 'closed'
  draft?: boolean
  merged_at: string | null
  created_at: string
  closed_at: string | null
  html_url: string
  user: { login: string; avatar_url: string } | null
  head: { ref: string }
}

// ── Modelos del panel ─────────────────────────────────────────────────────────

export type EstadoRun = 'exito' | 'fallo' | 'en curso' | 'en cola' | 'cancelado' | 'omitido'
export type Flujo = 'deploy' | 'validar' | 'otro'

export interface Despliegue {
  id: number
  flujo: Flujo
  titulo: string
  estado: EstadoRun
  rama: string | null
  evento: string
  actor: string | null
  avatar: string | null
  inicio: Date
  /** null si sigue en curso. */
  duracionSeg: number | null
  url: string
}

/** Un fallo leído de las anotaciones de un run. */
export interface Fallo {
  /** "socio-1/empresa-a", "panel admin" o null si no se pudo identificar. */
  objetivo: string | null
  mensaje: string
}

export type TipoEvento = 'commit' | 'pr-abierto' | 'pr-mergeado' | 'pr-cerrado'

export interface EventoActividad {
  /** Único y estable: "commit:<sha>" o "pr:<number>". */
  id: string
  tipo: TipoEvento
  fecha: Date
  usuario: string | null
  avatar: string | null
  titulo: string
  url: string
  /** Ids "socio/empresa" mencionados en la rama o el título. */
  mockups: string[]
}

export interface ProgresoSocio {
  socio: string
  miembro: Miembro | null
  total: number
  listos: number
  enProgreso: number
  /** Objetivo de mockups por socio (META_POR_SOCIO). */
  meta: number
}
