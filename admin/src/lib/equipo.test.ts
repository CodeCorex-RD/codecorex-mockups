import { describe, expect, it } from 'vitest'
import type { Miembro } from './tipos.ts'
import { actualizarMiembro, agregarMiembro, generarCodeowners, siguienteSocio, validarEquipo, validarMiembro } from './equipo.ts'
import { cargarLibScripts, leerDelRepo } from './repo-node.test-utils.js'

const m = (usuario: string, socio: string, rol: Miembro['rol'] = 'socio', activo = true): Miembro => ({
  usuario,
  nombre: `Nombre ${usuario}`,
  socio,
  rol,
  activo,
})

const equipoBase: Miembro[] = [m('usuario1', 'socio-1', 'admin'), m('usuario2', 'socio-2'), m('usuario3', 'socio-3', 'socio', false)]

describe('generarCodeowners', () => {
  it('coincide con .github/CODEOWNERS y con el generador de scripts/lib.mjs para equipo.json', () => {
    const lib = cargarLibScripts()
    const equipo = JSON.parse(leerDelRepo('equipo.json')) as Miembro[]
    const delScript = lib.generarCodeowners(equipo)
    expect(generarCodeowners(equipo)).toBe(delScript)
    const archivo = leerDelRepo('.github/CODEOWNERS').replaceAll('\r\n', '\n')
    // Si otra persona está cambiando equipo.json/CODEOWNERS a la vez, el archivo puede estar desfasado:
    // en ese caso basta con coincidir con el script.
    if (archivo === delScript) expect(generarCodeowners(equipo)).toBe(archivo)
  })

  it('es idéntico al de scripts/lib.mjs con inactivos, varios admins y orden natural', () => {
    const lib = cargarLibScripts()
    const equipos: Miembro[][] = [
      [m('Admin-B', 'socio-10', 'admin'), m('admin-a', 'socio-2', 'admin'), m('pepe', 'socio-1'), m('ana', 'socio-3', 'socio', false)],
      [m('solo', 'socio-1', 'admin'), m('viejo', 'socio-4', 'admin', false), m('ñandú', 'zeta'), m('b', 'beta'), m('c', 'ábaco')],
      [m('x', 'socio-2'), m('y', 'socio-1', 'socio', false)],
      [],
    ]
    for (const equipo of equipos) expect(generarCodeowners(equipo)).toBe(lib.generarCodeowners(equipo))
  })

  it('formato: cabecera, rutas de infraestructura de admins activos y carpetas de socios activos', () => {
    expect(generarCodeowners([m('jefa', 'socio-2', 'admin'), m('yo', 'socio-1'), m('fuera', 'socio-3', 'admin', false)])).toBe(
      [
        '# Generado desde equipo.json con `npm run codeowners`. No lo edites a mano.',
        '# Cada socio es dueño de su carpeta; la infraestructura es de los admins.',
        '',
        '/.github/ @jefa',
        '/scripts/ @jefa',
        '/gallery/ @jefa',
        '/plantillas/ @jefa',
        '/admin/ @jefa',
        '/index.html @jefa',
        '/equipo.json @jefa',
        '',
        '/mockups/socio-1/ @yo',
        '/mockups/socio-2/ @jefa',
        '',
      ].join('\n'),
    )
  })
})

describe('validarMiembro', () => {
  it('un miembro correcto no tiene errores', () => {
    expect(validarMiembro(m('usuario1', 'socio-1'))).toEqual([])
  })
  it('detecta cada campo inválido', () => {
    const errores = validarMiembro({ usuario: '@yo', nombre: '  ', socio: 'Socio 1', rol: 'jefe', activo: 'sí' } as unknown as Miembro)
    expect(errores).toHaveLength(5)
    expect(errores[0]).toMatch(/"@yo".*login de GitHub/)
    expect(errores[1]).toMatch(/nombre/)
    expect(errores[2]).toMatch(/"Socio 1".*slug/)
    expect(errores[3]).toMatch(/"jefe".*"admin" o "socio"/)
    expect(errores[4]).toMatch(/activo.*true o false/)
  })
  it('rechaza socios reservados', () => {
    expect(validarMiembro(m('u', 'admin'))).toEqual([expect.stringMatching(/"admin" está reservado/)])
    expect(validarMiembro(m('u', 'gallery'))).toEqual([expect.stringMatching(/"gallery" está reservado/)])
  })
  it('detecta campos que faltan o sobran', () => {
    const errores = validarMiembro({ usuario: 'u', nombre: 'n', socio: 's', rol: 'socio', extra: 1 } as unknown as Miembro)
    expect(errores.join(' ')).toMatch(/faltan campos: activo/)
    expect(errores.join(' ')).toMatch(/campos no reconocidos: extra/)
  })
})

describe('validarEquipo', () => {
  it('un equipo correcto no tiene errores', () => {
    expect(validarEquipo(equipoBase)).toEqual([])
  })
  it('identifica al miembro en cada error', () => {
    const errores = validarEquipo([m('usuario1', 'socio-1', 'admin'), m('mal usuario', 'socio-2')])
    expect(errores).toEqual([expect.stringMatching(/^Miembro 2 \(@mal usuario\): /)])
  })
  it('detecta usuarios repetidos sin distinguir mayúsculas y socios repetidos', () => {
    const errores = validarEquipo([...equipoBase, m('USUARIO2', 'socio-9'), m('nuevo', 'socio-1')])
    expect(errores).toHaveLength(2)
    expect(errores[0]).toMatch(/"USUARIO2" repetido/)
    expect(errores[1]).toMatch(/"socio-1" repetido/)
  })
  it('exige al menos un admin activo', () => {
    const errores = validarEquipo([m('a', 'socio-1', 'admin', false), m('b', 'socio-2')])
    expect(errores).toEqual([expect.stringMatching(/admin.*activo/)])
    expect(validarEquipo([])).toHaveLength(1)
  })
  it('encuentra los mismos problemas que validarEquipo de scripts/lib.mjs', () => {
    const lib = cargarLibScripts()
    const casos: Miembro[][] = [
      equipoBase,
      [m('usuario1', 'socio-1', 'admin'), m('USUARIO1', 'socio-1')],
      [m('-x', 'gallery', 'socio', false)],
      [{ usuario: 'a', nombre: '', socio: 'a', rol: 'otro', activo: 1 } as unknown as Miembro],
      [null as unknown as Miembro, m('a', 'socio-1', 'admin')],
    ]
    for (const equipo of casos) expect(validarEquipo(equipo)).toHaveLength(lib.validarEquipo(equipo).length)
  })
})

describe('siguienteSocio', () => {
  it('propone socio-N con N = mayor número + 1', () => {
    expect(siguienteSocio([m('a', 'socio-2'), m('b', 'socio-10'), m('c', 'socio-x'), m('d', 'otro-99')])).toBe('socio-11')
    expect(siguienteSocio([])).toBe('socio-1')
    expect(siguienteSocio([m('a', 'maria')])).toBe('socio-1')
  })
})

describe('agregarMiembro', () => {
  it('quita la @ inicial y los espacios, y añade al final', () => {
    const r = agregarMiembro(equipoBase, { usuario: ' @Nueva ', nombre: ' Ana ', socio: ' socio-4 ', rol: 'socio', activo: true })
    expect(r).toHaveLength(4)
    expect(r[3]).toEqual({ usuario: 'Nueva', nombre: 'Ana', socio: 'socio-4', rol: 'socio', activo: true })
    expect(equipoBase).toHaveLength(3)
  })
  it('lanza con los errores del equipo resultante', () => {
    expect(() => agregarMiembro(equipoBase, m('usuario2', 'socio-5'))).toThrow(/"usuario2" repetido/)
    expect(() => agregarMiembro(equipoBase, m('nuevo', 'admin'))).toThrow(/reservado/)
  })
})

describe('actualizarMiembro', () => {
  it('cambia nombre, rol y activo buscando el usuario sin distinguir mayúsculas', () => {
    const r = actualizarMiembro(equipoBase, 'USUARIO2', { nombre: ' Dos ', rol: 'admin', activo: false })
    expect(r[1]).toEqual({ usuario: 'usuario2', nombre: 'Dos', socio: 'socio-2', rol: 'admin', activo: false })
    expect(equipoBase[1]?.nombre).toBe('Nombre usuario2')
  })
  it('lanza si el usuario no existe', () => {
    expect(() => actualizarMiembro(equipoBase, 'nadie', { nombre: 'x' })).toThrow(/@nadie no está en el equipo/)
  })
  it('lanza si el equipo se queda sin admin activo', () => {
    expect(() => actualizarMiembro(equipoBase, 'usuario1', { activo: false })).toThrow(/admin.*activo/)
    expect(() => actualizarMiembro(equipoBase, 'usuario1', { rol: 'socio' })).toThrow(/admin.*activo/)
  })
  it('lanza si queda inválido', () => {
    expect(() => actualizarMiembro(equipoBase, 'usuario2', { nombre: '   ' })).toThrow(/nombre/)
  })
})
