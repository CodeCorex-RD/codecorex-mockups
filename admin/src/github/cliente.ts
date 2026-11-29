// Cliente mínimo de la API REST de GitHub, con errores en español y accionables.

export const API_GITHUB = 'https://api.github.com'

export class ErrorGitHub extends Error {
  readonly estado: number

  constructor(estado: number, mensaje: string) {
    super(mensaje)
    this.name = 'ErrorGitHub'
    this.estado = estado
  }
}

export interface ClienteGitHub {
  get<T>(ruta: string, params?: Record<string, string | number | undefined>): Promise<T>
  post<T>(ruta: string, cuerpo?: unknown): Promise<T>
  put<T>(ruta: string, cuerpo?: unknown): Promise<T>
  patch<T>(ruta: string, cuerpo?: unknown): Promise<T>
}

interface OpcionesCliente {
  token: string
  base?: string
  fetchFn?: typeof fetch
}

interface CuerpoError {
  message?: string
  errors?: Array<{ message?: string } | string>
}

function construirUrl(base: string, ruta: string, params?: Record<string, string | number | undefined>): string {
  const url = new URL(ruta.startsWith('http') ? ruta : `${base}${ruta.startsWith('/') ? '' : '/'}${ruta}`)
  for (const [clave, valor] of Object.entries(params ?? {})) {
    if (valor !== undefined) url.searchParams.set(clave, String(valor))
  }
  return url.toString()
}

async function leerCuerpoError(res: Response): Promise<CuerpoError> {
  try {
    return (await res.json()) as CuerpoError
  } catch {
    return {}
  }
}

/** Traduce una respuesta de error de GitHub a un mensaje que dice qué pasó y qué hacer. */
export async function errorDesdeRespuesta(res: Response, metodo: string, ruta: string): Promise<ErrorGitHub> {
  const cuerpo = await leerCuerpoError(res)
  const detalle = [cuerpo.message, ...(cuerpo.errors ?? []).map((e) => (typeof e === 'string' ? e : e.message))]
    .filter(Boolean)
    .join(' · ')

  if (res.status === 401) {
    return new ErrorGitHub(401, 'GitHub rechazó el token: no es válido o caducó. Cierra sesión y entra con un token nuevo.')
  }
  if ((res.status === 403 || res.status === 429) && res.headers.get('x-ratelimit-remaining') === '0') {
    const reset = Number(res.headers.get('x-ratelimit-reset'))
    const hora = Number.isFinite(reset) && reset > 0 ? new Date(reset * 1000).toLocaleTimeString('es', { timeStyle: 'short' }) : 'dentro de un rato'
    return new ErrorGitHub(res.status, `Se agotó el límite de peticiones a GitHub. Vuelve a intentarlo a las ${hora}.`)
  }
  if (res.status === 403) {
    return new ErrorGitHub(
      403,
      `Tu token no tiene permiso para esta acción (${metodo} ${ruta}). Revisa que tenga acceso de escritura al repo.${detalle ? ` GitHub dice: ${detalle}` : ''}`,
    )
  }
  if (res.status === 404) {
    return new ErrorGitHub(404, `GitHub no encontró ${ruta}. Comprueba que el repo existe y que tu token tiene acceso a él.`)
  }
  return new ErrorGitHub(res.status, `GitHub respondió ${res.status} a ${metodo} ${ruta}.${detalle ? ` ${detalle}` : ''}`)
}

export function crearCliente({ token, base = API_GITHUB, fetchFn }: OpcionesCliente): ClienteGitHub {
  const hacerFetch = fetchFn ?? ((...args: Parameters<typeof fetch>) => fetch(...args))

  async function pedir<T>(metodo: string, ruta: string, cuerpo?: unknown, params?: Record<string, string | number | undefined>): Promise<T> {
    let res: Response
    try {
      res = await hacerFetch(construirUrl(base, ruta, params), {
        method: metodo,
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: `Bearer ${token}`,
          'X-GitHub-Api-Version': '2022-11-28',
          ...(cuerpo === undefined ? {} : { 'Content-Type': 'application/json' }),
        },
        body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
      })
    } catch {
      throw new ErrorGitHub(0, 'No hay conexión con GitHub. Revisa tu conexión a internet y vuelve a intentarlo.')
    }
    if (!res.ok) throw await errorDesdeRespuesta(res, metodo, ruta)
    if (res.status === 204) return undefined as T
    const texto = await res.text()
    return (texto ? JSON.parse(texto) : undefined) as T
  }

  return {
    get: (ruta, params) => pedir('GET', ruta, undefined, params),
    post: (ruta, cuerpo) => pedir('POST', ruta, cuerpo ?? {}),
    put: (ruta, cuerpo) => pedir('PUT', ruta, cuerpo ?? {}),
    patch: (ruta, cuerpo) => pedir('PATCH', ruta, cuerpo ?? {}),
  }
}

/** Decodifica el base64 de la API de contenidos (con saltos de línea) como UTF-8. */
export function decodificarBase64(b64: string): string {
  const binario = atob(b64.replace(/\s/g, ''))
  const bytes = Uint8Array.from(binario, (c) => c.charCodeAt(0))
  return new TextDecoder('utf-8').decode(bytes)
}
