import { describe, expect, it } from 'vitest'
import { ESTADOS, LOGIN_GITHUB, META_POR_SOCIO, ROLES, SLUG, SOCIOS_RESERVADOS, compararEs, serializarJson } from './validacion.ts'

describe('validacion', () => {
  it('SLUG acepta minúsculas, números y guiones simples', () => {
    for (const ok of ['a', 'socio-1', 'empresa-a-v2', '123']) expect(SLUG.test(ok)).toBe(true)
    for (const mal of ['', 'A', '-a', 'a-', 'a--b', 'a b', 'á', 'a_b']) expect(SLUG.test(mal)).toBe(false)
  })

  it('LOGIN_GITHUB acepta logins válidos de hasta 39 caracteres', () => {
    for (const ok of ['usuario1', 'Mi-Usuario', 'a', 'a'.repeat(39)]) expect(LOGIN_GITHUB.test(ok)).toBe(true)
    for (const mal of ['', '@yo', '-yo', 'yo-', 'a--b', 'a'.repeat(40), 'yo_tú']) expect(LOGIN_GITHUB.test(mal)).toBe(false)
  })

  it('expone las constantes del dominio', () => {
    expect(SOCIOS_RESERVADOS).toEqual(['admin', 'gallery'])
    expect(ESTADOS).toEqual(['en progreso', 'listo'])
    expect(ROLES).toEqual(['admin', 'socio'])
    expect(META_POR_SOCIO).toBe(5)
  })

  it('serializarJson usa 2 espacios y termina en salto de línea', () => {
    expect(serializarJson({ a: [1] })).toBe('{\n  "a": [\n    1\n  ]\n}\n')
  })

  it('compararEs ordena en español y con números naturales', () => {
    expect(['socio-10', 'socio-2', 'socio-1'].sort(compararEs)).toEqual(['socio-1', 'socio-2', 'socio-10'])
    expect(['ñu', 'nube', 'oso'].sort(compararEs)).toEqual(['nube', 'ñu', 'oso'])
  })
})
