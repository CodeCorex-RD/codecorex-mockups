import { describe, expect, it } from 'vitest'
import type { Miembro } from './tipos.ts'
import { camposEditables, miembroDe, puedeEditarMockup, puedeGestionarEquipo, puedeLanzarDeploy } from './permisos.ts'

const admin: Miembro = { usuario: 'Usuario1', nombre: 'Socio 1', socio: 'socio-1', rol: 'admin', activo: true }
const socio: Miembro = { usuario: 'usuario2', nombre: 'Socio 2', socio: 'socio-2', rol: 'socio', activo: true }
const otro: Miembro = { usuario: 'usuario3', nombre: 'Socio 3', socio: 'socio-3', rol: 'socio', activo: true }
const adminInactivo: Miembro = { ...admin, usuario: 'viejo', socio: 'socio-9', activo: false }
const socioInactivo: Miembro = { ...socio, activo: false }
const equipo = [admin, socio, otro, adminInactivo]

describe('miembroDe', () => {
  it('encuentra al miembro sin distinguir mayúsculas', () => {
    expect(miembroDe(equipo, 'usuario1')).toBe(admin)
    expect(miembroDe(equipo, 'USUARIO2')).toBe(socio)
  })
  it('devuelve null si no está', () => {
    expect(miembroDe(equipo, 'nadie')).toBeNull()
  })
})

describe('puedeEditarMockup', () => {
  it('admin activo edita cualquier mockup', () => {
    expect(puedeEditarMockup(admin, { socio: 'socio-3' })).toBe(true)
  })
  it('socio activo solo edita los suyos', () => {
    expect(puedeEditarMockup(socio, { socio: 'socio-2' })).toBe(true)
    expect(puedeEditarMockup(socio, { socio: 'socio-3' })).toBe(false)
  })
  it('inactivos y desconocidos no editan nada', () => {
    expect(puedeEditarMockup(adminInactivo, { socio: 'socio-9' })).toBe(false)
    expect(puedeEditarMockup(socioInactivo, { socio: 'socio-2' })).toBe(false)
    expect(puedeEditarMockup(null, { socio: 'socio-2' })).toBe(false)
  })
})

describe('puedeGestionarEquipo / puedeLanzarDeploy', () => {
  it('solo admins activos', () => {
    for (const fn of [puedeGestionarEquipo, puedeLanzarDeploy]) {
      expect(fn(admin)).toBe(true)
      expect(fn(adminInactivo)).toBe(false)
      expect(fn(socio)).toBe(false)
      expect(fn(null)).toBe(false)
    }
  })
})

describe('camposEditables', () => {
  it('admin activo edita todo de otro miembro', () => {
    expect(camposEditables(admin, socio)).toEqual(['nombre', 'rol', 'activo'])
    expect(camposEditables(admin, adminInactivo)).toEqual(['nombre', 'rol', 'activo'])
  })
  it('admin sobre sí mismo solo cambia el nombre (no puede quitarse admin ni desactivarse)', () => {
    expect(camposEditables(admin, { ...admin, usuario: 'usuario1' })).toEqual(['nombre'])
  })
  it('socio activo solo cambia su nombre', () => {
    expect(camposEditables(socio, socio)).toEqual(['nombre'])
    expect(camposEditables(socio, otro)).toEqual([])
    expect(camposEditables(socio, admin)).toEqual([])
  })
  it('inactivos y desconocidos no editan nada', () => {
    expect(camposEditables(socioInactivo, socioInactivo)).toEqual([])
    expect(camposEditables(adminInactivo, socio)).toEqual([])
    expect(camposEditables(null, socio)).toEqual([])
  })
})
