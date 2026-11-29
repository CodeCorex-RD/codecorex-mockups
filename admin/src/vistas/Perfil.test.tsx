import { screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useEquipo, useMockups, usePulls, useUsuario, useYo } from '../datos/consultas.ts'
import { useSesion } from '../estado/sesion.ts'
import type { Mockup, PullGitHub } from '../lib/tipos.ts'
import { ADMIN, consulta, renderizar, REPO_PRUEBA, SOCIO } from './compartido/pruebas.tsx'
import { Perfil } from './Perfil.tsx'

vi.mock('../datos/consultas.ts', () => ({
  useUsuario: vi.fn(),
  useYo: vi.fn(),
  useEquipo: vi.fn(),
  useMockups: vi.fn(),
  usePulls: vi.fn(),
  useConexion: vi.fn(),
  useRepo: vi.fn(),
}))

vi.mock('../datos/enviar.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../datos/enviar.ts')>()),
  useEnviarPR: () => ({ mutate: vi.fn(), isPending: false }),
}))

const MOCKUPS: Mockup[] = [
  { socio: 'socio-2', empresa: 'taller-sol', rubro: 'Taller', titulo: 'Taller Sol', ruta: 'socio-2/taller-sol/', estado: 'listo' },
  { socio: 'socio-2', empresa: 'pan-rico', rubro: 'Panadería', titulo: 'Pan Rico', ruta: 'socio-2/pan-rico/', estado: 'en progreso' },
  { socio: 'socio-1', empresa: 'vet-luna', rubro: 'Veterinaria', titulo: 'Vet Luna', ruta: 'socio-1/vet-luna/', estado: 'listo' },
]

const pr = (number: number, login: string, title: string, extra: Partial<PullGitHub> = {}): PullGitHub => ({
  number,
  title,
  state: 'open',
  merged_at: null,
  created_at: new Date().toISOString(),
  closed_at: null,
  html_url: `https://github.com/CodeCorex/codecorex-mockups/pull/${number}`,
  user: { login, avatar_url: '' },
  head: { ref: 'rama' },
  ...extra,
})

const PULLS: PullGitHub[] = [
  pr(3, 'Beto', 'feat(socio-2): nuevo mockup pan-rico'),
  pr(2, 'ana', 'chore(equipo): renombrar a @ana'),
  pr(1, 'beto', 'feat(socio-2): nuevo mockup taller-sol', { state: 'closed', merged_at: new Date().toISOString() }),
]

beforeEach(() => {
  useSesion.setState({ token: 'token-de-prueba', repo: REPO_PRUEBA })
  vi.mocked(useUsuario).mockReturnValue(consulta({ login: 'beto', name: 'Roberto', avatar_url: '', html_url: '' }))
  vi.mocked(useYo).mockReturnValue({ yo: SOCIO, cargando: false, login: 'beto' })
  vi.mocked(useEquipo).mockReturnValue(consulta([ADMIN, SOCIO]))
  vi.mocked(useMockups).mockReturnValue(consulta(MOCKUPS))
  vi.mocked(usePulls).mockReturnValue(consulta(PULLS))
})

afterEach(() => localStorage.clear())

describe('Perfil', () => {
  it('muestra tu registro, tus mockups y tu avance', () => {
    renderizar(<Perfil />)
    expect(screen.getByRole('heading', { name: 'Beto' })).toBeTruthy()
    expect(screen.getByText('@beto')).toBeTruthy()
    expect(screen.getByText('Taller Sol', { selector: 'p' })).toBeTruthy()
    expect(screen.getByText('Pan Rico', { selector: 'p' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Abrir Taller Sol/ }).getAttribute('href')).toBe('https://codecorex.github.io/codecorex-mockups/socio-2/taller-sol/')
    expect(screen.queryByText('Vet Luna')).toBeNull()
    expect(screen.getByText(/1 de 5 listos/)).toBeTruthy()
    expect(screen.getByText('Ver en Mockups').closest('a')?.getAttribute('href')).toBe('/mockups?socio=socio-2')
  })

  it('lista solo tus PRs (sin distinguir mayúsculas) con su estado', () => {
    renderizar(<Perfil />)
    expect(screen.getByText('feat(socio-2): nuevo mockup pan-rico')).toBeTruthy()
    expect(screen.getByText('feat(socio-2): nuevo mockup taller-sol')).toBeTruthy()
    expect(screen.queryByText('chore(equipo): renombrar a @ana')).toBeNull()
    expect(screen.getByText('Abierto')).toBeTruthy()
    expect(screen.getByText('Mergeado')).toBeTruthy()
  })

  it('deja proponer el cambio de tu nombre', () => {
    renderizar(<Perfil />)
    expect(screen.getByRole('button', { name: 'Proponer cambio' })).toBeTruthy()
  })

  it('avisa si no estás en equipo.json y no ofrece editar el nombre', () => {
    vi.mocked(useUsuario).mockReturnValue(consulta({ login: 'zoe', name: 'Zoe Ruiz', avatar_url: '', html_url: '' }))
    vi.mocked(useYo).mockReturnValue({ yo: null, cargando: false, login: 'zoe' })
    renderizar(<Perfil />)
    expect(screen.getByText(/Tu usuario @zoe no está en equipo.json/)).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Zoe Ruiz' })).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Proponer cambio' })).toBeNull()
    expect(screen.queryByText('Mis mockups')).toBeNull()
  })

  it('sin PRs propios muestra el estado vacío', () => {
    vi.mocked(usePulls).mockReturnValue(consulta<PullGitHub[]>([]))
    renderizar(<Perfil />)
    expect(screen.getByText('No tienes PRs recientes')).toBeTruthy()
  })

  it('indica si el token se recuerda en el dispositivo', () => {
    renderizar(<Perfil />)
    expect(screen.getByText('Se borra al cerrar la pestaña')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Cerrar sesión' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Oscuro' })).toBeTruthy()
  })

  it('detecta el token guardado en localStorage', () => {
    localStorage.setItem('codecorex-panel:sesion', '{}')
    renderizar(<Perfil />)
    expect(screen.getByText('Se recuerda en este dispositivo')).toBeTruthy()
  })
})
