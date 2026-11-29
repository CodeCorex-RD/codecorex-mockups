import { describe, expect, it } from 'vitest'
import type { ArchivoPlantilla, DatosNuevoMockup, TipoPlantilla } from './tipos.ts'
import { TIPOS_PLANTILLA, materializarPlantilla } from './plantilla.ts'
import { cargarLibScripts, crearConScript, leerPlantilla } from './repo-node.test-utils.js'

const TITULO_PRUEBA = 'Pérez & Hijos <b>: $& $$ "x" {x}'

const datos = (tipo: TipoPlantilla, extra: Partial<DatosNuevoMockup> = {}): DatosNuevoMockup => ({
  tipo,
  socio: 'socio-2',
  empresa: 'panaderia-perez',
  rubro: 'Panadería ÑANDÚ',
  titulo: TITULO_PRUEBA,
  ...extra,
})

describe('materializarPlantilla contra crearDesdePlantilla de scripts/lib.mjs', () => {
  for (const tipo of ['html', 'vite'] satisfies TipoPlantilla[]) {
    it(`genera los mismos bytes para la plantilla ${tipo}`, () => {
      const d = datos(tipo)
      const esperado: ArchivoPlantilla[] = crearConScript(d).map((a) => ({
        ruta: `mockups/socio-2/panaderia-perez/${a.ruta}`,
        contenido: a.contenido,
      }))
      const generado = materializarPlantilla(leerPlantilla(TIPOS_PLANTILLA[tipo].dir), d)

      expect(generado.map((a) => a.ruta)).toEqual(esperado.map((a) => a.ruta))
      for (const [i, archivo] of generado.entries()) expect(archivo.contenido, archivo.ruta).toBe(esperado[i]?.contenido)
      expect(generado.find((a) => a.ruta.endsWith('/index.html'))?.contenido).toContain(
        '<title>Pérez &amp; Hijos &lt;b&gt;: $&amp; $$ &quot;x&quot; {x}</title>',
      )
    })
  }

  it('TIPOS_PLANTILLA usa las mismas carpetas que PLANTILLAS de scripts/lib.mjs', () => {
    const lib = cargarLibScripts()
    expect(Object.keys(TIPOS_PLANTILLA).sort()).toEqual(Object.keys(lib.PLANTILLAS).sort())
    for (const tipo of ['html', 'vite'] satisfies TipoPlantilla[]) expect(TIPOS_PLANTILLA[tipo].dir).toBe(lib.PLANTILLAS[tipo]?.dir)
    expect(TIPOS_PLANTILLA.html.nombre).not.toBe('')
    expect(TIPOS_PLANTILLA.vite.descripcion).not.toBe('')
  })
})

describe('materializarPlantilla', () => {
  const archivos: ArchivoPlantilla[] = [
    { ruta: 'index.html', contenido: '<title>__TITULO__</title><p>__RUBRO__ __RUBRO__</p>' },
    { ruta: 'src/App.tsx', contenido: '<h1>__TITULO__</h1><p>Mockup de __RUBRO__.</p>' },
    { ruta: 'otro.html', contenido: '__TITULO__' },
    { ruta: 'node_modules/x/index.js', contenido: 'x' },
    { ruta: 'src/dist/a.js', contenido: 'a' },
    { ruta: 'dist/index.html', contenido: 'd' },
    { ruta: 'distribucion.txt', contenido: 'se queda' },
  ]

  it('pone las rutas bajo mockups/<socio>/<empresa>/ e ignora node_modules y dist', () => {
    expect(materializarPlantilla(archivos, datos('html')).map((a) => a.ruta)).toEqual([
      'mockups/socio-2/panaderia-perez/index.html',
      'mockups/socio-2/panaderia-perez/src/App.tsx',
      'mockups/socio-2/panaderia-perez/otro.html',
      'mockups/socio-2/panaderia-perez/distribucion.txt',
    ])
  })

  it('rellena los marcadores con el escape de cada archivo, sin interpretar $& ni $$', () => {
    const [html, app, otro] = materializarPlantilla(archivos, datos('html', { titulo: 'A & "B" $& $$', rubro: 'Bar <Ñ>' }))
    expect(html?.contenido).toBe('<title>A &amp; &quot;B&quot; $&amp; $$</title><p>bar &lt;ñ&gt; bar &lt;ñ&gt;</p>')
    expect(app?.contenido).toBe('<h1>{"A & \\"B\\" $& $$"}</h1><p>Mockup de {"bar <ñ>"}.</p>')
    expect(otro?.contenido).toBe('__TITULO__')
  })

  it('pone el nombre del paquete en package.json y package-lock.json', () => {
    const r = materializarPlantilla(
      [
        { ruta: 'package.json', contenido: '{"name":"x","private":true}' },
        { ruta: 'package-lock.json', contenido: '{"name":"x","packages":{"":{"name":"x"},"node_modules/a":{}}}' },
        { ruta: 'src/package.json', contenido: '{"name":"no-se-toca"}' },
      ],
      datos('vite'),
    )
    expect(r[0]?.contenido).toBe('{\n  "name": "mockup-socio-2-panaderia-perez",\n  "private": true\n}\n')
    expect(JSON.parse(r[1]?.contenido ?? '')).toEqual({
      name: 'mockup-socio-2-panaderia-perez',
      packages: { '': { name: 'mockup-socio-2-panaderia-perez' }, 'node_modules/a': {} },
    })
    expect(r[2]?.contenido).toBe('{"name":"no-se-toca"}')
  })

  it('package-lock.json sin packages solo cambia name', () => {
    const [lock] = materializarPlantilla([{ ruta: 'package-lock.json', contenido: '{"name":"x","packages":{}}' }], datos('vite'))
    expect(JSON.parse(lock?.contenido ?? '')).toEqual({ name: 'mockup-socio-2-panaderia-perez', packages: {} })
  })

  it('lanza si package.json no es JSON válido', () => {
    expect(() => materializarPlantilla([{ ruta: 'package.json', contenido: '{' }], datos('vite'))).toThrow(/package\.json/)
  })

  it('lanza si socio o empresa no son slugs', () => {
    expect(() => materializarPlantilla(archivos, datos('html', { empresa: '../x' }))).toThrow(/empresa/)
    expect(() => materializarPlantilla(archivos, datos('html', { socio: 'Socio 1' }))).toThrow(/socio/)
  })
})
