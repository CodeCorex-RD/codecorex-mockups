import { http, HttpResponse } from 'msw'
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { crearCliente } from './cliente.ts'
import { crearPRConCambios, nombreRama } from './crearPR.ts'
import { BASE_REPO, REPO, servidor } from './__mocks__/servidor.ts'

beforeAll(() => servidor.listen({ onUnhandledRequest: 'error' }))
afterEach(() => servidor.resetHandlers())
afterAll(() => servidor.close())

const c = crearCliente({ token: 't' })

describe('crearPRConCambios', () => {
  it('crea árbol, commit, rama y PR en ese orden, con altas y bajas de archivos', async () => {
    const pasos: Array<{ paso: string; cuerpo?: unknown }> = []
    servidor.use(
      http.get(`${BASE_REPO}/git/ref/heads/main`, () => {
        pasos.push({ paso: 'ref' })
        return HttpResponse.json({ object: { sha: 'padre' } })
      }),
      http.get(`${BASE_REPO}/git/commits/padre`, () => {
        pasos.push({ paso: 'commit-padre' })
        return HttpResponse.json({ tree: { sha: 'arbol-base' } })
      }),
      http.post(`${BASE_REPO}/git/trees`, async ({ request }) => {
        pasos.push({ paso: 'arbol', cuerpo: await request.json() })
        return HttpResponse.json({ sha: 'arbol-nuevo' })
      }),
      http.post(`${BASE_REPO}/git/commits`, async ({ request }) => {
        pasos.push({ paso: 'commit', cuerpo: await request.json() })
        return HttpResponse.json({ sha: 'commit-nuevo' })
      }),
      http.post(`${BASE_REPO}/git/refs`, async ({ request }) => {
        pasos.push({ paso: 'rama', cuerpo: await request.json() })
        return HttpResponse.json({ ref: 'refs/heads/x' }, { status: 201 })
      }),
      http.post(`${BASE_REPO}/pulls`, async ({ request }) => {
        pasos.push({ paso: 'pr', cuerpo: await request.json() })
        return HttpResponse.json({ number: 12, html_url: 'https://github.com/pr/12' }, { status: 201 })
      }),
    )

    const res = await crearPRConCambios(c, REPO, {
      base: 'main',
      rama: 'mockup/socio-1/empresa-a-p1',
      titulo: 'feat(socio-1): empresa-a lista',
      cuerpo: 'Creado desde el panel',
      cambios: [
        { ruta: 'mockups.json', contenido: '[]\n' },
        { ruta: 'mockups/socio-1/empresa-a/index.html', contenido: null },
      ],
    })

    expect(res).toEqual({ numero: 12, url: 'https://github.com/pr/12', rama: 'mockup/socio-1/empresa-a-p1' })
    expect(pasos.map((p) => p.paso)).toEqual(['ref', 'commit-padre', 'arbol', 'commit', 'rama', 'pr'])
    expect(pasos[2]?.cuerpo).toEqual({
      base_tree: 'arbol-base',
      tree: [
        { path: 'mockups.json', mode: '100644', type: 'blob', content: '[]\n' },
        { path: 'mockups/socio-1/empresa-a/index.html', mode: '100644', type: 'blob', sha: null },
      ],
    })
    expect(pasos[3]?.cuerpo).toEqual({ message: 'feat(socio-1): empresa-a lista', tree: 'arbol-nuevo', parents: ['padre'] })
    expect(pasos[4]?.cuerpo).toEqual({ ref: 'refs/heads/mockup/socio-1/empresa-a-p1', sha: 'commit-nuevo' })
    expect(pasos[5]?.cuerpo).toEqual({
      title: 'feat(socio-1): empresa-a lista',
      head: 'mockup/socio-1/empresa-a-p1',
      base: 'main',
      body: 'Creado desde el panel',
    })
  })

  it('no hace nada si no hay cambios', async () => {
    await expect(crearPRConCambios(c, REPO, { base: 'main', rama: 'x', titulo: 't', cuerpo: '', cambios: [] })).rejects.toThrow(
      /No hay cambios/,
    )
  })
})

describe('nombreRama', () => {
  it('limpia el prefijo y añade una marca de tiempo', () => {
    const fecha = new Date(1_764_370_800_000)
    expect(nombreRama('mockup/socio-1/empresa-a', fecha)).toBe(`mockup/socio-1/empresa-a-p${fecha.getTime().toString(36)}`)
    expect(nombreRama(' Equipo//Añadir Ana ', fecha)).toBe(`equipo/a-adir-ana-p${fecha.getTime().toString(36)}`)
  })
})
