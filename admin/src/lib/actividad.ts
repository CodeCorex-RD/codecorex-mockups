// Commits y pull requests de GitHub → feed de actividad del panel.
import type { CommitGitHub, EventoActividad, PullGitHub, TipoEvento } from './tipos.ts'

export interface FiltroActividad {
  /** Login de GitHub (con o sin @), sin distinguir mayúsculas. Vacío = todos. */
  usuario?: string
  /** Slug del socio: eventos con algún mockup de su carpeta. Vacío = todos. */
  socio?: string
  /** Tipos de evento admitidos. Vacío o sin definir = todos. */
  tipos?: TipoEvento[]
}

// Un id cuenta si no va pegado a otro slug: antes no puede haber letra, número ni guion; después
// no puede haber letra ni número (sí "-", para ramas como mockup/socio-1/empresa-a-v2).
const CONTINUA_ANTES = /[a-z0-9-]/
const CONTINUA_DESPUES = /[a-z0-9]/

/**
 * Ids "socio/empresa" de `idsConocidos` que aparecen en el texto como unidad, en orden de aparición
 * y sin duplicados. Si en una posición encajan varios ids (empresa-a y empresa-a-v2), gana el más largo.
 */
export function mockupsMencionados(texto: string, idsConocidos: string[]): string[] {
  const t = texto.toLowerCase()
  // Sin ids vacíos: indexOf('') nunca devuelve -1 y el bucle no terminaría.
  const ids = [...new Set(idsConocidos)].filter((id) => id !== '').sort((a, b) => b.length - a.length)
  const ocupadas = new Set<number>()
  const encontrados: Array<{ pos: number; id: string }> = []

  for (const id of ids) {
    for (let pos = t.indexOf(id); pos !== -1; pos = t.indexOf(id, pos + 1)) {
      if (ocupadas.has(pos)) continue
      if (CONTINUA_ANTES.test(t.charAt(pos - 1)) || CONTINUA_DESPUES.test(t.charAt(pos + id.length))) continue
      ocupadas.add(pos)
      encontrados.push({ pos, id })
    }
  }
  return [...new Set(encontrados.sort((a, b) => a.pos - b.pos).map((e) => e.id))]
}

const primeraLinea = (s: string): string => s.split(/\r?\n/, 1)[0] ?? ''

export function eventosDeCommits(commits: CommitGitHub[], idsConocidos: string[]): EventoActividad[] {
  return commits.map((c): EventoActividad => ({
    id: `commit:${c.sha}`,
    tipo: 'commit',
    // Sin fecha de autor (raro en la API) se usa la época: queda al final del feed.
    fecha: new Date(c.commit.author?.date ?? 0),
    usuario: c.author?.login ?? null,
    avatar: c.author?.avatar_url ?? null,
    titulo: primeraLinea(c.commit.message),
    url: c.html_url,
    mockups: mockupsMencionados(c.commit.message, idsConocidos),
  }))
}

function tipoYFecha(p: PullGitHub): { tipo: TipoEvento; fecha: string } {
  if (p.merged_at !== null) return { tipo: 'pr-mergeado', fecha: p.merged_at }
  if (p.state === 'closed') return { tipo: 'pr-cerrado', fecha: p.closed_at ?? p.created_at }
  return { tipo: 'pr-abierto', fecha: p.created_at }
}

export function eventosDePulls(pulls: PullGitHub[], idsConocidos: string[]): EventoActividad[] {
  return pulls.map((p): EventoActividad => {
    const { tipo, fecha } = tipoYFecha(p)
    return {
      id: `pr:${p.number}`,
      tipo,
      fecha: new Date(fecha),
      usuario: p.user?.login ?? null,
      avatar: p.user?.avatar_url ?? null,
      titulo: p.title,
      url: p.html_url,
      mockups: mockupsMencionados(`${p.head.ref} ${p.title}`, idsConocidos),
    }
  })
}

/** Une listas de eventos (gana la primera aparición de cada id) y ordena de más reciente a más antiguo. */
export function fusionarActividad(...listas: EventoActividad[][]): EventoActividad[] {
  const porId = new Map<string, EventoActividad>()
  for (const e of listas.flat()) if (!porId.has(e.id)) porId.set(e.id, e)
  return [...porId.values()].sort((a, b) => b.fecha.getTime() - a.fecha.getTime())
}

export function filtrarActividad(eventos: EventoActividad[], filtro: FiltroActividad): EventoActividad[] {
  const usuario = filtro.usuario?.trim().replace(/^@/, '').toLowerCase()
  const socio = filtro.socio?.trim()
  const tipos = filtro.tipos?.length ? new Set(filtro.tipos) : null
  return eventos.filter(
    (e) =>
      (!usuario || e.usuario?.toLowerCase() === usuario) &&
      (!socio || e.mockups.some((m) => m.startsWith(`${socio}/`))) &&
      (!tipos || tipos.has(e.tipo)),
  )
}
