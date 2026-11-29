import { http, HttpResponse } from 'msw'
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import {
  anotacionesDeRun,
  avatarDe,
  invitarColaborador,
  lanzarDeploy,
  leerArchivo,
  leerJson,
  leerPlantilla,
  listarArchivos,
  listarCommits,
  listarPulls,
  listarRuns,
  obtenerRepo,
  obtenerUsuario,
  obtenerUsuarioPorLogin,
} from './api.ts'
import { crearCliente } from './cliente.ts'
import { API, BASE_REPO, REPO, aBase64, servidor } from './__mocks__/servidor.ts'

beforeAll(() => servidor.listen({ onUnhandledRequest: 'error' }))
afterEach(() => servidor.resetHandlers())
afterAll(() => servidor.close())

const c = crearCliente({ token: 't' })

describe('lecturas de archivos', () => {
  it('leerArchivo decodifica el contenido y pasa el ref', async () => {
    servidor.use(
      http.get(`${BASE_REPO}/contents/mockups.json`, ({ request }) =>
        HttpResponse.json({ type: 'file', sha: 's', content: aBase64('[{"rubro":"Panadería"}]'), encoding: 'base64', ref: new URL(request.url).searchParams.get('ref') }),
      ),
    )
    expect(await leerArchivo(c, REPO, 'mockups.json', 'main')).toBe('[{"rubro":"Panadería"}]')
    expect(await leerJson(c, REPO, 'mockups.json')).toEqual([{ rubro: 'Panadería' }])
  })

  it('falla si la ruta es una carpeta o el JSON está roto', async () => {
    servidor.use(
      http.get(`${BASE_REPO}/contents/mockups`, () => HttpResponse.json({ type: 'dir', sha: 's' })),
      http.get(`${BASE_REPO}/contents/roto.json`, () => HttpResponse.json({ type: 'file', sha: 's', content: aBase64('{no') })),
    )
    await expect(leerArchivo(c, REPO, 'mockups')).rejects.toThrow(/no es un archivo/)
    await expect(leerJson(c, REPO, 'roto.json')).rejects.toThrow(/no es JSON válido/)
  })
})

describe('árbol del repo', () => {
  const arbol = {
    truncated: false,
    tree: [
      { path: 'plantillas/html', type: 'tree', sha: 't1' },
      { path: 'plantillas/html/index.html', type: 'blob', sha: 'b1' },
      { path: 'plantillas/html/app.js', type: 'blob', sha: 'b2' },
      { path: 'plantillas/vite-react-ts/package.json', type: 'blob', sha: 'b3' },
      { path: 'mockups/socio-1/empresa-a/index.html', type: 'blob', sha: 'b4' },
      { path: 'mockups/socio-1/empresa-ab/index.html', type: 'blob', sha: 'b5' },
    ],
  }

  it('listarArchivos filtra por prefijo exacto', async () => {
    servidor.use(http.get(`${BASE_REPO}/git/trees/main`, () => HttpResponse.json(arbol)))
    expect(await listarArchivos(c, REPO, 'mockups/socio-1/empresa-a/', 'main')).toEqual(['mockups/socio-1/empresa-a/index.html'])
  })

  it('leerPlantilla trae el contenido de cada blob con rutas relativas', async () => {
    servidor.use(
      http.get(`${BASE_REPO}/git/trees/main`, () => HttpResponse.json(arbol)),
      http.get(`${BASE_REPO}/git/blobs/b1`, () => HttpResponse.json({ content: aBase64('<h1>__TITULO__</h1>'), encoding: 'base64' })),
      http.get(`${BASE_REPO}/git/blobs/b2`, () => HttpResponse.json({ content: '// js', encoding: 'utf-8' })),
    )
    expect(await leerPlantilla(c, REPO, 'html', 'main')).toEqual([
      { ruta: 'index.html', contenido: '<h1>__TITULO__</h1>' },
      { ruta: 'app.js', contenido: '// js' },
    ])
  })

  it('avisa si el árbol viene truncado', async () => {
    servidor.use(http.get(`${BASE_REPO}/git/trees/main`, () => HttpResponse.json({ truncated: true, tree: [] })))
    await expect(listarArchivos(c, REPO, 'x/', 'main')).rejects.toThrow(/demasiado grande/)
  })
})

describe('Actions', () => {
  it('listarRuns y anotacionesDeRun juntan las anotaciones de todos los jobs', async () => {
    servidor.use(
      http.get(`${BASE_REPO}/actions/runs`, ({ request }) =>
        HttpResponse.json({ workflow_runs: [{ id: 7, per: new URL(request.url).searchParams.get('per_page') }] }),
      ),
      http.get(`${BASE_REPO}/actions/runs/7/jobs`, () =>
        HttpResponse.json({
          jobs: [
            { id: 1, name: 'build', conclusion: 'failure', html_url: null, check_run_url: `${BASE_REPO}/check-runs/11` },
            { id: 2, name: 'deploy', conclusion: 'skipped', html_url: null, check_run_url: `${BASE_REPO}/check-runs/12` },
            { id: 3, name: 'raro', conclusion: null, html_url: null, check_run_url: '' },
          ],
        }),
      ),
      http.get(`${BASE_REPO}/check-runs/11/annotations`, () =>
        HttpResponse.json([{ path: 'x', annotation_level: 'failure', title: 'Falló el mockup socio-1/empresa-a', message: 'm' }]),
      ),
      http.get(`${BASE_REPO}/check-runs/12/annotations`, () => HttpResponse.json([])),
    )
    expect(await listarRuns(c, REPO, 5)).toEqual([{ id: 7, per: '5' }])
    const anotaciones = await anotacionesDeRun(c, REPO, 7)
    expect(anotaciones.map((a) => a.title)).toEqual(['Falló el mockup socio-1/empresa-a'])
  })

  it('lanzarDeploy dispara workflow_dispatch en la rama indicada', async () => {
    let cuerpo: unknown
    servidor.use(
      http.post(`${BASE_REPO}/actions/workflows/deploy.yml/dispatches`, async ({ request }) => {
        cuerpo = await request.json()
        return new HttpResponse(null, { status: 204 })
      }),
    )
    await lanzarDeploy(c, REPO, 'main')
    expect(cuerpo).toEqual({ ref: 'main' })
  })
})

describe('usuarios, repo, commits y PRs', () => {
  it('hace las peticiones esperadas', async () => {
    let invitado: unknown
    servidor.use(
      http.get(`${API}/user`, () => HttpResponse.json({ login: 'yo' })),
      http.get(`${API}/users/otra%20persona`, () => HttpResponse.json({ login: 'otra persona' })),
      http.get(BASE_REPO, () => HttpResponse.json({ default_branch: 'main', permissions: { push: true } })),
      http.get(`${BASE_REPO}/commits`, () => HttpResponse.json([{ sha: 'a' }])),
      http.get(`${BASE_REPO}/pulls`, ({ request }) => HttpResponse.json([{ state: new URL(request.url).searchParams.get('state') }])),
      http.put(`${BASE_REPO}/collaborators/nuevo`, async ({ request }) => {
        invitado = await request.json()
        return HttpResponse.json({ id: 1 }, { status: 201 })
      }),
    )
    expect((await obtenerUsuario(c)).login).toBe('yo')
    expect((await obtenerUsuarioPorLogin(c, 'otra persona')).login).toBe('otra persona')
    expect((await obtenerRepo(c, REPO)).default_branch).toBe('main')
    expect(await listarCommits(c, REPO)).toEqual([{ sha: 'a' }])
    expect(await listarPulls(c, REPO, 'open')).toEqual([{ state: 'open' }])
    await invitarColaborador(c, REPO, 'nuevo')
    expect(invitado).toEqual({ permission: 'push' })
    expect(avatarDe('usuario1', 40)).toBe('https://github.com/usuario1.png?size=40')
  })
})
