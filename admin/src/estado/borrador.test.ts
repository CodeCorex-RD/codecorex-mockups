import { beforeEach, describe, expect, it } from 'vitest'
import type { Mockup } from '../lib/tipos.ts'
import { aplicarOperaciones, describirOperacion, idsAfectados, useBorrador } from './borrador.ts'

const base: Mockup[] = [
  { socio: 'socio-1', empresa: 'empresa-a', rubro: 'Panadería', titulo: 'A1', ruta: 'socio-1/empresa-a/', estado: 'en progreso' },
  { socio: 'socio-2', empresa: 'empresa-a', rubro: 'Panadería', titulo: 'A2', ruta: 'socio-2/empresa-a/', estado: 'listo' },
]

const nuevo = { tipo: 'html' as const, socio: 'socio-1', empresa: 'empresa-b', rubro: 'Taller', titulo: 'B1' }

beforeEach(() => useBorrador.getState().descartar())

describe('aplicarOperaciones', () => {
  it('aplica altas, ediciones y bajas en orden sobre la base', () => {
    const res = aplicarOperaciones(base, [
      { tipo: 'agregar', datos: nuevo },
      { tipo: 'actualizar', id: { socio: 'socio-1', empresa: 'empresa-a' }, cambios: { estado: 'listo' } },
      { tipo: 'eliminar', id: { socio: 'socio-2', empresa: 'empresa-a' } },
    ])
    expect(res.map((m) => `${m.socio}/${m.empresa}:${m.estado}`)).toEqual(['socio-1/empresa-a:listo', 'socio-1/empresa-b:en progreso'])
    expect(base).toHaveLength(2) // no muta la base
  })

  it('falla con claridad si la base ya no tiene el mockup (otro lo borró)', () => {
    expect(() => aplicarOperaciones([], [{ tipo: 'eliminar', id: { socio: 'socio-1', empresa: 'empresa-a' } }])).toThrow()
  })
})

describe('describirOperacion', () => {
  it('describe cada tipo de operación', () => {
    expect(describirOperacion({ tipo: 'agregar', datos: nuevo })).toBe('Nuevo mockup socio-1/empresa-b (HTML): "B1"')
    expect(describirOperacion({ tipo: 'agregar', datos: { ...nuevo, tipo: 'vite' } })).toContain('Vite + React')
    expect(describirOperacion({ tipo: 'eliminar', id: { socio: 'socio-1', empresa: 'empresa-a' } })).toBe('Eliminar socio-1/empresa-a y su carpeta')
    expect(describirOperacion({ tipo: 'actualizar', id: { socio: 'socio-1', empresa: 'empresa-a' }, cambios: { estado: 'listo', titulo: 'X' } })).toBe(
      'Editar socio-1/empresa-a: estado → "listo", titulo → "X"',
    )
  })
})

describe('useBorrador', () => {
  const idA = { socio: 'socio-1', empresa: 'empresa-a' }

  it('junta dos ediciones del mismo mockup en una sola operación', () => {
    const b = useBorrador.getState()
    b.actualizar(idA, { estado: 'listo' })
    b.actualizar(idA, { titulo: 'Nuevo' })
    expect(useBorrador.getState().ops).toEqual([{ tipo: 'actualizar', id: idA, cambios: { estado: 'listo', titulo: 'Nuevo' } }])
  })

  it('editar un alta pendiente la modifica en lugar de añadir otra operación', () => {
    const b = useBorrador.getState()
    b.agregar(nuevo)
    b.actualizar({ socio: 'socio-1', empresa: 'empresa-b' }, { titulo: 'B2', estado: 'listo' })
    expect(useBorrador.getState().ops).toEqual([{ tipo: 'agregar', datos: { ...nuevo, titulo: 'B2' }, estado: 'listo' }])
  })

  it('eliminar un alta pendiente la olvida; eliminar uno existente descarta sus ediciones previas', () => {
    const b = useBorrador.getState()
    b.agregar(nuevo)
    b.eliminar({ socio: 'socio-1', empresa: 'empresa-b' })
    expect(useBorrador.getState().ops).toEqual([])

    b.actualizar(idA, { estado: 'listo' })
    b.eliminar(idA)
    expect(useBorrador.getState().ops).toEqual([{ tipo: 'eliminar', id: idA }])
  })

  it('quitar, descartar e idsAfectados', () => {
    const b = useBorrador.getState()
    b.agregar(nuevo)
    b.actualizar(idA, { estado: 'listo' })
    b.actualizar(idA, { rubro: 'Otro' })
    expect(idsAfectados(useBorrador.getState().ops)).toEqual(['socio-1/empresa-b', 'socio-1/empresa-a'])
    b.quitar(0)
    expect(useBorrador.getState().ops).toHaveLength(1)
    b.descartar()
    expect(useBorrador.getState().ops).toEqual([])
  })
})
