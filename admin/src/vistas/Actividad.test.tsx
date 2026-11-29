import { fireEvent, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useActividad, useConexion, useEquipo, useMockups } from '../datos/consultas.ts'
import type { EventoActividad, Mockup } from '../lib/tipos.ts'
import { Actividad } from './Actividad.tsx'
import { ADMIN, consulta, renderizar, REPO_PRUEBA, SOCIO } from './compartido/pruebas.tsx'

vi.mock('../datos/consultas.ts', () => ({
  useActividad: vi.fn(),
  useEquipo: vi.fn(),
  useMockups: vi.fn(),
  useConexion: vi.fn(),
}))

const EVENTOS: EventoActividad[] = [
  {
    id: 'pr:12',
    tipo: 'pr-mergeado',
    fecha: new Date(Date.now() - 5 * 60_000),
    usuario: 'zoe',
    avatar: null,
    titulo: 'feat(socio-1): nuevo mockup empresa-a',
    url: 'https://github.com/CodeCorex/codecorex-mockups/pull/12',
    mockups: ['socio-1/empresa-a'],
  },
  {
    id: 'commit:abc',
    tipo: 'commit',
    fecha: new Date(Date.now() - 10 * 60_000),
    usuario: 'ana',
    avatar: null,
    titulo: 'chore: ajustar estilos',
    url: 'https://github.com/CodeCorex/codecorex-mockups/commit/abc',
    mockups: [],
  },
]

beforeEach(() => {
  vi.mocked(useConexion).mockReturnValue({ cliente: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn() }, repo: REPO_PRUEBA, clave: 'CodeCorex/codecorex-mockups' })
  vi.mocked(useEquipo).mockReturnValue(consulta([ADMIN, SOCIO]))
  vi.mocked(useMockups).mockReturnValue(consulta<Mockup[]>([]))
})

describe('Actividad', () => {
  it('muestra el estado vacío cuando no hay eventos', () => {
    vi.mocked(useActividad).mockReturnValue({ eventos: [], cargando: false, error: null })
    renderizar(<Actividad />)
    expect(screen.getByText('Aún no hay actividad')).toBeTruthy()
  })

  it('agrupa por día y usa el nombre de equipo.json si el login coincide', () => {
    vi.mocked(useActividad).mockReturnValue({ eventos: EVENTOS, cargando: false, error: null })
    renderizar(<Actividad />)
    expect(screen.getByText('Hoy')).toBeTruthy()
    expect(screen.getByText('Ana')).toBeTruthy()
    expect(screen.getByText('hizo commit')).toBeTruthy()
    // zoe no está en equipo.json: se muestra el login.
    expect(screen.getByText('zoe')).toBeTruthy()
    expect(screen.getByText('mergeó el PR #12')).toBeTruthy()
    expect(screen.getByText('socio-1/empresa-a').closest('a')?.getAttribute('href')).toBe('/mockups?socio=socio-1&q=empresa-a')
  })

  it('filtra por tipo desde los chips', () => {
    vi.mocked(useActividad).mockReturnValue({ eventos: EVENTOS, cargando: false, error: null })
    renderizar(<Actividad />)
    fireEvent.click(screen.getByRole('button', { name: 'Commits' }))
    expect(screen.getByRole('button', { name: 'Commits' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.queryByText('mergeó el PR #12')).toBeNull()
    expect(screen.getByText('hizo commit')).toBeTruthy()
  })

  it('con filtros sin resultados ofrece quitarlos', () => {
    vi.mocked(useActividad).mockReturnValue({ eventos: EVENTOS, cargando: false, error: null })
    renderizar(<Actividad />, '/actividad?tipo=pr-cerrado')
    expect(screen.getByText('Nada con estos filtros')).toBeTruthy()
    fireEvent.click(screen.getAllByRole('button', { name: 'Quitar filtros' })[0]!)
    expect(screen.getByText('hizo commit')).toBeTruthy()
  })

  it('muestra el error con opción de reintentar', () => {
    vi.mocked(useActividad).mockReturnValue({ eventos: [], cargando: false, error: new Error('No hay conexión con GitHub.') })
    renderizar(<Actividad />)
    expect(screen.getByText('No hay conexión con GitHub.')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Reintentar' })).toBeTruthy()
  })
})
