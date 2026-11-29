import { http, HttpResponse } from 'msw'
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { crearCliente } from '../github/cliente.ts'
import { BASE_REPO, REPO, aBase64, servidor } from '../github/__mocks__/servidor.ts'
import type { Miembro, Mockup } from '../lib/tipos.ts'
import { planDeBorrador, planDeEquipo } from './enviar.ts'

beforeAll(() => servidor.listen({ onUnhandledRequest: 'error' }))
afterEach(() => servidor.resetHandlers())
afterAll(() => servidor.close())

const c = crearCliente({ token: 't' })

const enMain: Mockup[] = [
  { socio: 'socio-1', empresa: 'empresa-a', rubro: 'Panadería', titulo: 'A1', ruta: 'socio-1/empresa-a/', estado: 'en progreso' },
  // Lo mergeó otro socio después de que empezaras tu borrador: no debe perderse.
  { socio: 'socio-2', empresa: 'empresa-z', rubro: 'Taller', titulo: 'Z2', ruta: 'socio-2/empresa-z/', estado: 'listo' },
]

function servirRepo() {
  servidor.use(
    http.get(`${BASE_REPO}/contents/mockups.json`, () => HttpResponse.json({ type: 'file', sha: 's', content: aBase64(JSON.stringify(enMain)) })),
    http.get(`${BASE_REPO}/git/trees/main`, () =>
      HttpResponse.json({
        truncated: false,
        tree: [
          { path: 'plantillas/html/index.html', type: 'blob', sha: 'p1' },
          { path: 'mockups/socio-1/empresa-a/index.html', type: 'blob', sha: 'm1' },
          { path: 'mockups/socio-1/empresa-a/css/estilos.css', type: 'blob', sha: 'm2' },
        ],
      }),
    ),
    http.get(`${BASE_REPO}/git/blobs/p1`, () =>
      HttpResponse.json({ content: aBase64('<title>__TITULO__</title><p>__RUBRO__</p>'), encoding: 'base64' }),
    ),
  )
}

describe('planDeBorrador', () => {
  it('un alta: reaplica sobre main, materializa la plantilla y nombra rama y PR por el mockup', async () => {
    servirRepo()
    const plan = await planDeBorrador(c, REPO, 'main', [
      { tipo: 'agregar', datos: { tipo: 'html', socio: 'socio-1', empresa: 'empresa-b', rubro: 'Veterinaria', titulo: 'Vet & Co' } },
    ], 'ana')

    expect(plan.titulo).toBe('feat(socio-1): nuevo mockup empresa-b')
    expect(plan.prefijoRama).toBe('mockup/socio-1/empresa-b')
    expect(plan.cuerpo).toContain('Nuevo mockup socio-1/empresa-b (HTML): "Vet & Co"')
    expect(plan.cuerpo).toContain('@ana')

    const manifiesto = JSON.parse(plan.cambios[0]?.contenido ?? '') as Mockup[]
    expect(manifiesto.map((m) => `${m.socio}/${m.empresa}`)).toEqual(['socio-1/empresa-a', 'socio-1/empresa-b', 'socio-2/empresa-z'])
    expect(plan.cambios[0]?.contenido?.endsWith('}\n]\n')).toBe(true)
    expect(plan.cambios[1]).toEqual({
      ruta: 'mockups/socio-1/empresa-b/index.html',
      contenido: '<title>Vet &amp; Co</title><p>veterinaria</p>',
    })
  })

  it('una baja borra todos los archivos de la carpeta y nada más', async () => {
    servirRepo()
    const plan = await planDeBorrador(c, REPO, 'main', [{ tipo: 'eliminar', id: { socio: 'socio-1', empresa: 'empresa-a' } }], 'ana')
    expect(plan.titulo).toBe('chore(socio-1): eliminar mockup empresa-a')
    expect(plan.cambios.slice(1)).toEqual([
      { ruta: 'mockups/socio-1/empresa-a/index.html', contenido: null },
      { ruta: 'mockups/socio-1/empresa-a/css/estilos.css', contenido: null },
    ])
  })

  it('títulos para cambio de estado, edición y lotes de varios socios', async () => {
    servirRepo()
    const id = { socio: 'socio-1', empresa: 'empresa-a' }
    const estado = await planDeBorrador(c, REPO, 'main', [{ tipo: 'actualizar', id, cambios: { estado: 'listo' } }], 'ana')
    expect(estado.titulo).toBe('chore(socio-1): empresa-a pasa a "listo"')

    const edicion = await planDeBorrador(c, REPO, 'main', [{ tipo: 'actualizar', id, cambios: { titulo: 'Otro' } }], 'ana')
    expect(edicion.titulo).toBe('chore(socio-1): editar mockup empresa-a')

    const lote = await planDeBorrador(
      c,
      REPO,
      'main',
      [
        { tipo: 'actualizar', id, cambios: { estado: 'listo' } },
        { tipo: 'actualizar', id: { socio: 'socio-2', empresa: 'empresa-z' }, cambios: { estado: 'en progreso' } },
      ],
      'admin1',
    )
    expect(lote.titulo).toBe('chore(panel): 2 cambios en mockups')
    expect(lote.prefijoRama).toBe('panel/admin1')
  })
})

describe('planDeEquipo', () => {
  const antes: Miembro[] = [{ usuario: 'ana', nombre: 'Ana', socio: 'socio-1', rol: 'admin', activo: true }]
  const despues: Miembro[] = [...antes, { usuario: 'beto', nombre: 'Beto', socio: 'socio-2', rol: 'socio', activo: true }]

  it('actualiza equipo.json y CODEOWNERS y crea la carpeta del socio nuevo', () => {
    const plan = planDeEquipo(antes, despues, 'añadir a @beto (socio-2)', 'ana')
    expect(plan.titulo).toBe('chore(equipo): añadir a @beto (socio-2)')
    expect(plan.prefijoRama).toBe('equipo/ana')
    expect(plan.cambios.map((x) => x.ruta)).toEqual(['equipo.json', '.github/CODEOWNERS', 'mockups/socio-2/.gitkeep'])
    expect(plan.cambios[1]?.contenido).toContain('/mockups/socio-2/ @beto\n')
  })

  it('un cambio sin socios nuevos no crea carpetas', () => {
    const plan = planDeEquipo(despues, despues.map((m) => (m.usuario === 'beto' ? { ...m, nombre: 'Beto R.' } : m)), 'renombrar a @beto', 'beto')
    expect(plan.cambios.map((x) => x.ruta)).toEqual(['equipo.json', '.github/CODEOWNERS'])
  })
})
