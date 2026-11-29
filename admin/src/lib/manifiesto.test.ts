import { describe, expect, it } from 'vitest'
import type { Miembro, Mockup } from './tipos.ts'
import {
  actualizarMockup,
  agregarMockup,
  eliminarMockup,
  idMockup,
  ordenarMockups,
  progresoPorSocio,
  resumenMockups,
  rubroDeEmpresa,
  validarMockup,
  versionesDeEmpresa,
} from './manifiesto.ts'

function mk(socio: string, empresa: string, extra: Partial<Mockup> = {}): Mockup {
  return { socio, empresa, rubro: 'Veterinaria', titulo: `Mockup ${empresa}`, ruta: `${socio}/${empresa}/`, estado: 'en progreso', ...extra }
}

const base: Mockup[] = [
  mk('socio-10', 'empresa-a'),
  mk('socio-2', 'empresa-b', { estado: 'listo', rubro: 'Panadería' }),
  mk('socio-1', 'empresa-a', { estado: 'listo' }),
  mk('socio-1', 'empresa-10'),
  mk('socio-1', 'empresa-2'),
]

describe('idMockup', () => {
  it('devuelve "socio/empresa"', () => {
    expect(idMockup({ socio: 'socio-1', empresa: 'empresa-a' })).toBe('socio-1/empresa-a')
  })
})

describe('ordenarMockups', () => {
  it('ordena por socio y empresa con orden natural, sin mutar la entrada', () => {
    const copia = [...base]
    const r = ordenarMockups(base)
    expect(r.map(idMockup)).toEqual([
      'socio-1/empresa-2',
      'socio-1/empresa-10',
      'socio-1/empresa-a',
      'socio-2/empresa-b',
      'socio-10/empresa-a',
    ])
    expect(base).toEqual(copia)
    expect(r).not.toBe(base)
  })
})

describe('validarMockup', () => {
  it('un registro correcto no tiene errores', () => {
    expect(validarMockup(mk('socio-1', 'empresa-a'))).toEqual([])
  })
  it('detecta campos vacíos', () => {
    const errores = validarMockup(mk('socio-1', 'empresa-a', { rubro: '  ', titulo: '' }))
    expect(errores).toHaveLength(2)
    expect(errores.join(' ')).toMatch(/rubro/)
    expect(errores.join(' ')).toMatch(/título/)
  })
  it('detecta slugs, estado y ruta inválidos', () => {
    const m = { ...mk('Socio 1', 'empresa_a'), ruta: 'otra/', estado: 'hecho' } as unknown as Mockup
    const errores = validarMockup(m)
    expect(errores.some((e) => e.includes('"Socio 1"'))).toBe(true)
    expect(errores.some((e) => e.includes('"empresa_a"'))).toBe(true)
    expect(errores.some((e) => e.includes('"hecho"') && e.includes('"en progreso" o "listo"'))).toBe(true)
    expect(errores.some((e) => e.includes('"otra/"') && e.includes('"Socio 1/empresa_a/"'))).toBe(true)
  })
  it('detecta campos con tipo incorrecto', () => {
    const m = { ...mk('socio-1', 'empresa-a'), titulo: 3 } as unknown as Mockup
    expect(validarMockup(m).join(' ')).toMatch(/título/)
  })
})

describe('agregarMockup', () => {
  it('añade con ruta calculada, estado por defecto y recorta textos; devuelve ordenado', () => {
    const r = agregarMockup(base, { socio: 'socio-1', empresa: 'empresa-b', rubro: ' Panadería ', titulo: ' Pan rico ' })
    expect(r).toHaveLength(base.length + 1)
    const nuevo = r.find((m) => idMockup(m) === 'socio-1/empresa-b')
    expect(nuevo).toEqual({
      socio: 'socio-1',
      empresa: 'empresa-b',
      rubro: 'Panadería',
      titulo: 'Pan rico',
      ruta: 'socio-1/empresa-b/',
      estado: 'en progreso',
    })
    expect(r.map(idMockup)).toEqual(ordenarMockups(r).map(idMockup))
    expect(base).toHaveLength(5)
  })
  it('respeta el estado indicado y deja las claves en el orden de mockups.json', () => {
    const [m] = agregarMockup([], { socio: 's', empresa: 'e', rubro: 'r', titulo: 't', estado: 'listo' })
    expect(m?.estado).toBe('listo')
    expect(Object.keys(m ?? {})).toEqual(['socio', 'empresa', 'rubro', 'titulo', 'ruta', 'estado'])
  })
  it('lanza si ya existe', () => {
    expect(() => agregarMockup(base, { socio: 'socio-1', empresa: 'empresa-a', rubro: 'r', titulo: 't' })).toThrow(
      /Ya existe el mockup socio-1\/empresa-a/,
    )
  })
  it('lanza si es inválido', () => {
    expect(() => agregarMockup(base, { socio: 'socio-1', empresa: 'Empresa X', rubro: 'r', titulo: 't' })).toThrow(/empresa/)
    expect(() => agregarMockup(base, { socio: 'socio-1', empresa: 'nueva', rubro: '   ', titulo: 't' })).toThrow(/rubro/)
  })
})

describe('actualizarMockup', () => {
  const id = { socio: 'socio-1', empresa: 'empresa-a' }
  it('cambia título, rubro y estado sin mutar la entrada', () => {
    const r = actualizarMockup(base, id, { titulo: ' Nuevo ', rubro: 'Bar', estado: 'en progreso' })
    const m = r.find((x) => idMockup(x) === 'socio-1/empresa-a')
    expect(m).toMatchObject({ titulo: 'Nuevo', rubro: 'Bar', estado: 'en progreso' })
    expect(base.find((x) => idMockup(x) === 'socio-1/empresa-a')?.estado).toBe('listo')
  })
  it('con cambios vacíos deja el registro igual', () => {
    const r = actualizarMockup(base, id, {})
    expect(r.find((x) => idMockup(x) === 'socio-1/empresa-a')).toEqual(base[2])
  })
  it('lanza si no existe', () => {
    expect(() => actualizarMockup(base, { socio: 'socio-9', empresa: 'x' }, { titulo: 'a' })).toThrow(/No existe el mockup socio-9\/x/)
  })
  it('lanza si queda inválido', () => {
    expect(() => actualizarMockup(base, id, { titulo: ' ' })).toThrow(/título/)
  })
})

describe('eliminarMockup', () => {
  it('quita el registro', () => {
    const r = eliminarMockup(base, { socio: 'socio-2', empresa: 'empresa-b' })
    expect(r.map(idMockup)).not.toContain('socio-2/empresa-b')
    expect(r).toHaveLength(4)
  })
  it('lanza si no existe', () => {
    expect(() => eliminarMockup(base, { socio: 'socio-2', empresa: 'nada' })).toThrow(/No existe el mockup socio-2\/nada/)
  })
})

describe('rubroDeEmpresa / versionesDeEmpresa', () => {
  it('devuelve el rubro de la primera versión o undefined', () => {
    expect(rubroDeEmpresa(base, 'empresa-b')).toBe('Panadería')
    expect(rubroDeEmpresa(base, 'nada')).toBeUndefined()
  })
  it('devuelve las versiones de una empresa ordenadas', () => {
    expect(versionesDeEmpresa(base, 'empresa-a').map(idMockup)).toEqual(['socio-1/empresa-a', 'socio-10/empresa-a'])
    expect(versionesDeEmpresa(base, 'nada')).toEqual([])
  })
})

describe('progresoPorSocio', () => {
  const equipo: Miembro[] = [
    { usuario: 'u3', nombre: 'Tres', socio: 'socio-3', rol: 'socio', activo: false },
    { usuario: 'u2', nombre: 'Dos', socio: 'socio-2', rol: 'socio', activo: true },
    { usuario: 'u1', nombre: 'Uno', socio: 'socio-1', rol: 'admin', activo: true },
  ]
  it('una entrada por miembro (activos primero) y luego socios sin miembro', () => {
    const r = progresoPorSocio(base, equipo)
    expect(r.map((p) => p.socio)).toEqual(['socio-1', 'socio-2', 'socio-3', 'socio-10'])
    expect(r[0]).toEqual({ socio: 'socio-1', miembro: equipo[2], total: 3, listos: 1, enProgreso: 2, meta: 5 })
    expect(r[1]).toMatchObject({ socio: 'socio-2', total: 1, listos: 1, enProgreso: 0 })
    expect(r[2]).toMatchObject({ socio: 'socio-3', miembro: equipo[0], total: 0, listos: 0, enProgreso: 0 })
    expect(r[3]).toMatchObject({ socio: 'socio-10', miembro: null, total: 1, listos: 0, enProgreso: 1, meta: 5 })
  })
})

describe('resumenMockups', () => {
  it('cuenta totales, estados y empresas', () => {
    expect(resumenMockups(base)).toEqual({ total: 5, listos: 2, enProgreso: 3, empresas: 4, empresasConVariasVersiones: 1 })
    expect(resumenMockups([])).toEqual({ total: 0, listos: 0, enProgreso: 0, empresas: 0, empresasConVariasVersiones: 0 })
  })
})
