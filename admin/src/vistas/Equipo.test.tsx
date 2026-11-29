import { fireEvent, screen } from '@testing-library/react'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { useConexion, useEquipo, useMockups, useRepo, useYo } from '../datos/consultas.ts'
import type { InfoRepo } from '../github/api.ts'
import type { Miembro, Mockup } from '../lib/tipos.ts'
import { ADMIN, consulta, renderizar, REPO_PRUEBA, SOCIO } from './compartido/pruebas.tsx'
import { Equipo } from './Equipo.tsx'

vi.mock('../datos/consultas.ts', () => ({
  useEquipo: vi.fn(),
  useMockups: vi.fn(),
  useYo: vi.fn(),
  useRepo: vi.fn(),
  useConexion: vi.fn(),
  useUsuario: vi.fn(),
}))

vi.mock('../datos/enviar.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../datos/enviar.ts')>()),
  useEnviarPR: () => ({ mutate: vi.fn(), isPending: false }),
}))

const INACTIVO: Miembro = { usuario: 'carla', nombre: 'Carla', socio: 'socio-3', rol: 'socio', activo: false }

const MOCKUPS: Mockup[] = [
  { socio: 'socio-1', empresa: 'empresa-a', rubro: 'Veterinaria', titulo: 'Empresa A', ruta: 'socio-1/empresa-a/', estado: 'listo' },
  { socio: 'socio-1', empresa: 'empresa-b', rubro: 'Panadería', titulo: 'Empresa B', ruta: 'socio-1/empresa-b/', estado: 'listo' },
  { socio: 'socio-2', empresa: 'empresa-c', rubro: 'Taller', titulo: 'Empresa C', ruta: 'socio-2/empresa-c/', estado: 'en progreso' },
]

const INFO: InfoRepo = { default_branch: 'main', html_url: '', private: false, permissions: { admin: true, push: true, pull: true } }

beforeAll(() => {
  // jsdom no implementa <dialog> modal: basta con marcarlo como abierto.
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.open = false
  }
})

beforeEach(() => {
  vi.mocked(useConexion).mockReturnValue({ cliente: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn() }, repo: REPO_PRUEBA, clave: 'CodeCorex/codecorex-mockups' })
  vi.mocked(useRepo).mockReturnValue(consulta(INFO))
  vi.mocked(useMockups).mockReturnValue(consulta(MOCKUPS))
  vi.mocked(useEquipo).mockReturnValue(consulta([ADMIN, SOCIO, INACTIVO]))
  vi.mocked(useYo).mockReturnValue({ yo: ADMIN, cargando: false, login: ADMIN.usuario })
})

describe('Equipo', () => {
  it('muestra el estado vacío si equipo.json no tiene a nadie', () => {
    vi.mocked(useEquipo).mockReturnValue(consulta<Miembro[]>([]))
    vi.mocked(useYo).mockReturnValue({ yo: null, cargando: false, login: 'ana' })
    renderizar(<Equipo />)
    expect(screen.getByText('Aún no hay nadie en equipo.json')).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Añadir socio' })).toBeNull()
  })

  it('pinta una tarjeta por miembro con rol, carpeta, avance e inactivos marcados', () => {
    renderizar(<Equipo />)
    expect(screen.getByText('Ana')).toBeTruthy()
    expect(screen.getByText('Beto')).toBeTruthy()
    expect(screen.getByText('Carla')).toBeTruthy()
    expect(screen.getByText('mockups/socio-1/')).toBeTruthy()
    expect(screen.getByText('2 de 5 listos')).toBeTruthy()
    expect(screen.getByText('Inactivo')).toBeTruthy()
    expect(screen.getAllByText('Ver sus mockups')[0]?.closest('a')?.getAttribute('href')).toBe('/mockups?socio=socio-1')
  })

  it('a un admin le ofrece añadir socio, editar a todos y el aviso de bajas', () => {
    renderizar(<Equipo />)
    expect(screen.getByRole('button', { name: 'Añadir socio' })).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /^Editar/ })).toHaveLength(3)
    expect(screen.getByText(/Dar de baja a alguien no borra sus mockups/)).toBeTruthy()
  })

  it('a un socio solo le deja editar su propio registro', () => {
    vi.mocked(useYo).mockReturnValue({ yo: SOCIO, cargando: false, login: SOCIO.usuario })
    renderizar(<Equipo />)
    expect(screen.queryByRole('button', { name: 'Añadir socio' })).toBeNull()
    expect(screen.queryByText(/Dar de baja a alguien no borra sus mockups/)).toBeNull()
    const editar = screen.getAllByRole('button', { name: /^Editar/ })
    expect(editar).toHaveLength(1)
    expect(editar[0]?.textContent).toContain('Beto')
  })

  it('el diálogo de alta propone la siguiente carpeta y la invitación', () => {
    renderizar(<Equipo />)
    fireEvent.click(screen.getByRole('button', { name: 'Añadir socio' }))
    const carpeta = screen.getByLabelText('Carpeta')
    expect(carpeta instanceof HTMLInputElement && carpeta.value).toBe('socio-4')
    expect(screen.getByText('Invitar como colaborador del repo')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Abrir PR e invitar' })).toBeTruthy()
  })

  it('la carpeta sigue al usuario de GitHub en minúsculas hasta que la editas a mano', () => {
    renderizar(<Equipo />)
    fireEvent.click(screen.getByRole('button', { name: 'Añadir socio' }))
    const carpeta = screen.getByLabelText('Carpeta')
    if (!(carpeta instanceof HTMLInputElement)) throw new Error('Carpeta no es un input')
    fireEvent.change(screen.getByLabelText('Usuario de GitHub'), { target: { value: 'Eva-Nueva' } })
    expect(carpeta.value).toBe('eva-nueva')
    fireEvent.change(carpeta, { target: { value: 'eva' } })
    fireEvent.change(screen.getByLabelText('Usuario de GitHub'), { target: { value: 'Eva-Otra' } })
    expect(carpeta.value).toBe('eva')
  })

  it('al editarse a sí mismo, un admin no puede quitarse el rol', () => {
    renderizar(<Equipo />)
    fireEvent.click(screen.getByRole('button', { name: 'Editar a Ana' }))
    expect(screen.getByText('No puedes quitarte el rol de admin a ti mismo.')).toBeTruthy()
    expect(screen.getByText('No puedes desactivarte a ti mismo.')).toBeTruthy()
  })

  it('muestra el error con opción de reintentar', () => {
    vi.mocked(useEquipo).mockReturnValue(consulta<Miembro[]>(undefined, { error: new Error('equipo.json en el repo no es JSON válido.') }))
    renderizar(<Equipo />)
    expect(screen.getByText('equipo.json en el repo no es JSON válido.')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Reintentar' })).toBeTruthy()
  })
})
