// Lecturas del repo con TanStack Query. Todas dependen del token y repo de la sesión.
import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import {
  anotacionesDeRun,
  leerJson,
  leerPlantilla,
  listarCommits,
  listarPulls,
  listarRuns,
  obtenerRepo,
  obtenerUsuario,
} from '../github/api.ts'
import { crearCliente, type ClienteGitHub } from '../github/cliente.ts'
import { useSesion } from '../estado/sesion.ts'
import { eventosDeCommits, eventosDePulls, fusionarActividad } from '../lib/actividad.ts'
import { normalizarRun } from '../lib/despliegues.ts'
import { idMockup } from '../lib/manifiesto.ts'
import { miembroDe } from '../lib/permisos.ts'
import { TIPOS_PLANTILLA } from '../lib/plantilla.ts'
import { textoRepo } from '../lib/repo.ts'
import type { Miembro, Mockup, RepoRef, TipoPlantilla } from '../lib/tipos.ts'

export function useConexion(): { cliente: ClienteGitHub; repo: RepoRef; clave: string } {
  const token = useSesion((s) => s.token)
  const repo = useSesion((s) => s.repo)
  if (!token || !repo) throw new Error('useConexion se usó fuera de una sesión iniciada.')
  const cliente = useMemo(() => crearCliente({ token }), [token])
  return { cliente, repo, clave: textoRepo(repo) }
}

export function useUsuario() {
  const { cliente } = useConexion()
  return useQuery({ queryKey: ['usuario'], queryFn: () => obtenerUsuario(cliente), staleTime: Infinity })
}

export function useRepo() {
  const { cliente, repo, clave } = useConexion()
  return useQuery({ queryKey: ['repo', clave], queryFn: () => obtenerRepo(cliente, repo), staleTime: 5 * 60_000 })
}

export function useMockups() {
  const { cliente, repo, clave } = useConexion()
  return useQuery({ queryKey: ['archivo', clave, 'mockups.json'], queryFn: () => leerJson<Mockup[]>(cliente, repo, 'mockups.json') })
}

export function useEquipo() {
  const { cliente, repo, clave } = useConexion()
  return useQuery({ queryKey: ['archivo', clave, 'equipo.json'], queryFn: () => leerJson<Miembro[]>(cliente, repo, 'equipo.json') })
}

/** Tu registro en equipo.json (null si no estás o aún carga). */
export function useYo(): { yo: Miembro | null; cargando: boolean; login: string | null } {
  const usuario = useUsuario()
  const equipo = useEquipo()
  const login = usuario.data?.login ?? null
  return {
    yo: login && equipo.data ? miembroDe(equipo.data, login) : null,
    cargando: usuario.isPending || equipo.isPending,
    login,
  }
}

export function useDespliegues() {
  const { cliente, repo, clave } = useConexion()
  return useQuery({
    queryKey: ['runs', clave],
    queryFn: async () => (await listarRuns(cliente, repo, 40)).map(normalizarRun),
    // Mientras haya algo en marcha se refresca más a menudo.
    refetchInterval: (q) => (q.state.data?.some((d) => d.estado === 'en curso' || d.estado === 'en cola') ? 10_000 : 60_000),
  })
}

export function useAnotaciones(runId: number, habilitado: boolean) {
  const { cliente, repo, clave } = useConexion()
  return useQuery({
    queryKey: ['anotaciones', clave, runId],
    queryFn: () => anotacionesDeRun(cliente, repo, runId),
    enabled: habilitado,
    staleTime: Infinity,
  })
}

export function usePulls() {
  const { cliente, repo, clave } = useConexion()
  return useQuery({ queryKey: ['pulls', clave], queryFn: () => listarPulls(cliente, repo, 'all', 50), refetchInterval: 60_000 })
}

export function useActividad() {
  const { cliente, repo, clave } = useConexion()
  const mockups = useMockups()
  const pulls = usePulls()
  const commits = useQuery({ queryKey: ['commits', clave], queryFn: () => listarCommits(cliente, repo, 50), refetchInterval: 60_000 })
  const ids = useMemo(() => (mockups.data ?? []).map(idMockup), [mockups.data])
  const eventos = useMemo(() => {
    // Un PR mergeado con squash deja un commit "… (#N)": si el PR ya sale en la lista, el commit sobra.
    const mergeados = new Set((pulls.data ?? []).filter((p) => p.merged_at).map((p) => p.number))
    const commitsSinDuplicar = (commits.data ?? []).filter((c) => {
      const n = /\(#(\d+)\)\s*$/.exec(c.commit.message.split('\n')[0] ?? '')?.[1]
      return !(n && mergeados.has(Number(n)))
    })
    return fusionarActividad(eventosDeCommits(commitsSinDuplicar, ids), eventosDePulls(pulls.data ?? [], ids))
  }, [commits.data, pulls.data, ids])
  return {
    eventos,
    cargando: commits.isPending || pulls.isPending,
    error: commits.error ?? pulls.error,
  }
}

export function usePlantilla(tipo: TipoPlantilla, habilitado = true) {
  const { cliente, repo, clave } = useConexion()
  const info = useRepo()
  const rama = info.data?.default_branch
  return useQuery({
    queryKey: ['plantilla', clave, tipo, rama],
    queryFn: () => leerPlantilla(cliente, repo, TIPOS_PLANTILLA[tipo].dir, rama ?? 'main'),
    enabled: habilitado && Boolean(rama),
    staleTime: 10 * 60_000,
  })
}
