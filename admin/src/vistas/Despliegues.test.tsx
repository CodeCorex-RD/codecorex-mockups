import { fireEvent, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useAnotaciones, useConexion, useDespliegues, useRepo, useYo } from '../datos/consultas.ts'
import type { InfoRepo } from '../github/api.ts'
import type { Despliegue } from '../lib/tipos.ts'
import { ADMIN, consulta, renderizar, REPO_PRUEBA, SOCIO } from './compartido/pruebas.tsx'
import { Despliegues } from './Despliegues.tsx'

vi.mock('../datos/consultas.ts', () => ({
  useDespliegues: vi.fn(),
  useAnotaciones: vi.fn(),
  useYo: vi.fn(),
  useRepo: vi.fn(),
  useConexion: vi.fn(),
}))

const hace = (min: number) => new Date(Date.now() - min * 60_000)

const RUNS: Despliegue[] = [
  {
    id: 1,
    flujo: 'deploy',
    titulo: 'Merge pull request #7',
    estado: 'exito',
    rama: 'main',
    evento: 'push',
    actor: 'ana',
    avatar: null,
    inicio: hace(10),
    duracionSeg: 95,
    url: 'https://github.com/CodeCorex/codecorex-mockups/actions/runs/1',
  },
  {
    id: 2,
    flujo: 'validar',
    titulo: 'feat(socio-1): nuevo mockup empresa-b',
    estado: 'fallo',
    rama: 'mockup/socio-1/empresa-b',
    evento: 'pull_request',
    actor: 'beto',
    avatar: null,
    inicio: hace(30),
    duracionSeg: 40,
    url: 'https://github.com/CodeCorex/codecorex-mockups/actions/runs/2',
  },
]

const INFO: InfoRepo = { default_branch: 'main', html_url: '', private: false, permissions: { admin: true, push: true, pull: true } }

beforeEach(() => {
  vi.mocked(useConexion).mockReturnValue({ cliente: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn() }, repo: REPO_PRUEBA, clave: 'CodeCorex/codecorex-mockups' })
  vi.mocked(useRepo).mockReturnValue(consulta(INFO))
  vi.mocked(useYo).mockReturnValue({ yo: ADMIN, cargando: false, login: ADMIN.usuario })
  vi.mocked(useAnotaciones).mockReturnValue(
    consulta([{ path: '', annotation_level: 'failure', title: 'Falló el mockup socio-1/empresa-b', message: 'Falta index.html en la carpeta.' }]),
  )
})

describe('Despliegues', () => {
  it('muestra el estado vacío cuando aún no hay runs', () => {
    vi.mocked(useDespliegues).mockReturnValue(consulta<Despliegue[]>([]))
    renderizar(<Despliegues />)
    expect(screen.getByText('Aún no hay ejecuciones')).toBeTruthy()
    expect(screen.getByText('Se crean al abrir un PR o al mergear en main.')).toBeTruthy()
  })

  it('lista los runs con su resumen y enlace al log', () => {
    vi.mocked(useDespliegues).mockReturnValue(consulta(RUNS))
    renderizar(<Despliegues />)
    expect(screen.getByText('Merge pull request #7')).toBeTruthy()
    expect(screen.getByText('feat(socio-1): nuevo mockup empresa-b')).toBeTruthy()
    expect(screen.getAllByText('Ver log en GitHub')).toHaveLength(2)
    expect(screen.getByText('Ver web publicada').closest('a')?.getAttribute('href')).toBe('https://codecorex.github.io/codecorex-mockups/')
    expect(screen.getByText('100 %')).toBeTruthy()
  })

  it('despliega los fallos de un run con enlace al mockup', () => {
    vi.mocked(useDespliegues).mockReturnValue(consulta(RUNS))
    renderizar(<Despliegues />)
    const boton = screen.getByRole('button', { name: /ver fallos/i })
    expect(boton.getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(boton)
    expect(boton.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByText('Falló el mockup socio-1/empresa-b')).toBeTruthy()
    expect(screen.getByText('Falta index.html en la carpeta.')).toBeTruthy()
    expect(screen.getByText('Ver el mockup').closest('a')?.getAttribute('href')).toBe('/mockups?socio=socio-1&q=empresa-b')
  })

  it('avisa si GitHub no registró anotaciones', () => {
    vi.mocked(useDespliegues).mockReturnValue(consulta(RUNS))
    vi.mocked(useAnotaciones).mockReturnValue(consulta([]))
    renderizar(<Despliegues />)
    fireEvent.click(screen.getByRole('button', { name: /ver fallos/i }))
    expect(screen.getByText(/GitHub no registró anotaciones para este run/)).toBeTruthy()
  })

  it('aplica los filtros de la URL y ofrece quitarlos', () => {
    vi.mocked(useDespliegues).mockReturnValue(consulta(RUNS))
    renderizar(<Despliegues />, '/despliegues?flujo=deploy&fallidos=1')
    expect(screen.queryByText('Merge pull request #7')).toBeNull()
    expect(screen.getByText('Nada con estos filtros')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Quitar filtros' }))
    expect(screen.getByText('Merge pull request #7')).toBeTruthy()
  })

  it('muestra "Publicar ahora" a un admin', () => {
    vi.mocked(useDespliegues).mockReturnValue(consulta(RUNS))
    renderizar(<Despliegues />)
    expect(screen.getByRole('button', { name: 'Publicar ahora' })).toBeTruthy()
  })

  it('no muestra "Publicar ahora" a un socio', () => {
    vi.mocked(useYo).mockReturnValue({ yo: SOCIO, cargando: false, login: SOCIO.usuario })
    vi.mocked(useDespliegues).mockReturnValue(consulta(RUNS))
    renderizar(<Despliegues />)
    expect(screen.queryByRole('button', { name: 'Publicar ahora' })).toBeNull()
  })

  it('muestra el error con opción de reintentar', () => {
    vi.mocked(useDespliegues).mockReturnValue(consulta<Despliegue[]>(undefined, { error: new Error('Se agotó el límite de peticiones.') }))
    renderizar(<Despliegues />)
    expect(screen.getByText('Se agotó el límite de peticiones.')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Reintentar' })).toBeTruthy()
  })
})
