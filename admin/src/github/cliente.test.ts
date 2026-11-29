import { http, HttpResponse } from 'msw'
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { crearCliente, decodificarBase64, ErrorGitHub } from './cliente.ts'
import { API, aBase64, servidor } from './__mocks__/servidor.ts'

beforeAll(() => servidor.listen({ onUnhandledRequest: 'error' }))
afterEach(() => servidor.resetHandlers())
afterAll(() => servidor.close())

const cliente = crearCliente({ token: 'tok' })

async function errorDe(promesa: Promise<unknown>): Promise<ErrorGitHub> {
  try {
    await promesa
  } catch (e) {
    if (e instanceof ErrorGitHub) return e
    throw e
  }
  throw new Error('La promesa no falló')
}

describe('crearCliente', () => {
  it('envía el token, la versión de la API y los parámetros de consulta', async () => {
    servidor.use(
      http.get(`${API}/user`, ({ request }) => {
        const url = new URL(request.url)
        return HttpResponse.json({
          auth: request.headers.get('authorization'),
          version: request.headers.get('x-github-api-version'),
          q: url.searchParams.get('q'),
          vacio: url.searchParams.has('nada'),
        })
      }),
    )
    const res = await cliente.get<Record<string, unknown>>('/user', { q: 'x', nada: undefined })
    expect(res).toEqual({ auth: 'Bearer tok', version: '2022-11-28', q: 'x', vacio: false })
  })

  it('manda JSON en POST/PUT/PATCH y acepta respuestas 204', async () => {
    servidor.use(
      http.post(`${API}/eco`, async ({ request }) => HttpResponse.json(await request.json())),
      http.put(`${API}/eco`, () => new HttpResponse(null, { status: 204 })),
      http.patch(`${API}/eco`, async ({ request }) => HttpResponse.json({ tipo: request.headers.get('content-type') })),
    )
    expect(await cliente.post('/eco', { a: 1 })).toEqual({ a: 1 })
    expect(await cliente.put('/eco')).toBeUndefined()
    expect(await cliente.patch('/eco', {})).toEqual({ tipo: 'application/json' })
  })

  it('401 → pide entrar con un token nuevo', async () => {
    servidor.use(http.get(`${API}/user`, () => HttpResponse.json({ message: 'Bad credentials' }, { status: 401 })))
    const e = await errorDe(cliente.get('/user'))
    expect(e.estado).toBe(401)
    expect(e.message).toMatch(/token nuevo/)
  })

  it('403 por límite de peticiones → dice cuándo reintentar', async () => {
    servidor.use(
      http.get(`${API}/user`, () =>
        HttpResponse.json(
          { message: 'API rate limit exceeded' },
          { status: 403, headers: { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': '1764370800' } },
        ),
      ),
    )
    expect((await errorDe(cliente.get('/user'))).message).toMatch(/límite de peticiones.*a las/)
  })

  it('403 sin límite → falta de permisos, con el detalle de GitHub', async () => {
    servidor.use(
      http.post(`${API}/repos/a/b/pulls`, () =>
        HttpResponse.json({ message: 'Resource not accessible by personal access token' }, { status: 403 }),
      ),
    )
    const e = await errorDe(cliente.post('/repos/a/b/pulls', {}))
    expect(e.message).toMatch(/no tiene permiso.*POST \/repos\/a\/b\/pulls.*Resource not accessible/)
  })

  it('404 y 422 con errores detallados', async () => {
    servidor.use(
      http.get(`${API}/nada`, () => new HttpResponse('no json', { status: 404 })),
      http.post(`${API}/refs`, () =>
        HttpResponse.json({ message: 'Validation Failed', errors: [{ message: 'Reference already exists' }, 'otro'] }, { status: 422 }),
      ),
    )
    expect((await errorDe(cliente.get('/nada'))).message).toMatch(/no encontró \/nada/)
    const e = await errorDe(cliente.post('/refs', {}))
    expect(e.estado).toBe(422)
    expect(e.message).toContain('Validation Failed · Reference already exists · otro')
  })

  it('sin conexión → mensaje claro', async () => {
    servidor.use(http.get(`${API}/user`, () => HttpResponse.error()))
    const e = await errorDe(cliente.get('/user'))
    expect(e.estado).toBe(0)
    expect(e.message).toMatch(/conexión/)
  })

  it('usa la función fetch inyectada y URLs absolutas', async () => {
    const llamadas: string[] = []
    const fetchFn: typeof fetch = async (entrada) => {
      llamadas.push(String(entrada))
      return new Response('', { status: 200 })
    }
    const c = crearCliente({ token: 't', fetchFn })
    expect(await c.get('https://api.github.com/x')).toBeUndefined()
    expect(llamadas).toEqual(['https://api.github.com/x'])
  })
})

describe('decodificarBase64', () => {
  it('decodifica UTF-8 con tildes y saltos de línea', () => {
    expect(decodificarBase64(aBase64('Panadería «ñ» €'))).toBe('Panadería «ñ» €')
  })
})
