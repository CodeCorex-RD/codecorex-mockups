// Lógica de equipo.json y de .github/CODEOWNERS. Replica validarEquipo y generarCodeowners de
// scripts/lib.mjs: cualquier cambio de reglas o de formato hay que hacerlo en los dos sitios.
import type { Miembro } from './tipos.ts'
import { LOGIN_GITHUB, ROLES, SLUG, SOCIOS_RESERVADOS, compararEs, esTextoNoVacio, opciones } from './validacion.ts'

/** Rutas de infraestructura que solo pueden aprobar los admins (mismo orden que scripts/lib.mjs). */
export const RUTAS_INFRA: readonly string[] = ['/.github/', '/scripts/', '/gallery/', '/plantillas/', '/admin/', '/index.html', '/equipo.json']

const CAMPOS_EQUIPO: readonly string[] = ['usuario', 'nombre', 'socio', 'rol', 'activo']

const esObjeto = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

const esAdminActivo = (m: unknown): boolean => esObjeto(m) && m.rol === 'admin' && m.activo === true

/** Contenido exacto de .github/CODEOWNERS (LF, termina en \n). */
export function generarCodeowners(equipo: Miembro[]): string {
  const activos = equipo.filter((m) => m.activo)
  const admins = activos
    .filter((m) => m.rol === 'admin')
    .map((m) => `@${m.usuario}`)
    .join(' ')
  const socios = [...activos].sort((a, b) => compararEs(a.socio, b.socio))
  return [
    '# Generado desde equipo.json con `npm run codeowners`. No lo edites a mano.',
    '# Cada socio es dueño de su carpeta; la infraestructura es de los admins.',
    '',
    ...RUTAS_INFRA.map((ruta) => `${ruta} ${admins}`),
    '',
    ...socios.map((m) => `/mockups/${m.socio}/ @${m.usuario}`),
  ]
    .join('\n')
    .concat('\n')
}

function erroresDeRegistro(m: unknown): string[] {
  if (!esObjeto(m)) return ['Debe ser un objeto con los campos usuario, nombre, socio, rol y activo.']
  const errores: string[] = []
  const faltan = CAMPOS_EQUIPO.filter((c) => !(c in m))
  if (faltan.length) errores.push(`Le faltan campos: ${faltan.join(', ')}.`)
  const extra = Object.keys(m).filter((k) => !CAMPOS_EQUIPO.includes(k))
  if (extra.length) errores.push(`Tiene campos no reconocidos: ${extra.join(', ')}. Quítalos.`)

  const { usuario, nombre, socio, rol, activo } = m
  if ('usuario' in m && (typeof usuario !== 'string' || !LOGIN_GITHUB.test(usuario))) {
    errores.push(`El usuario ${JSON.stringify(usuario)} no es un login de GitHub válido: usa letras, números y guiones, sin @.`)
  }
  if ('nombre' in m && !esTextoNoVacio(nombre)) errores.push('El nombre no puede estar vacío.')
  if ('socio' in m && (typeof socio !== 'string' || !SLUG.test(socio))) {
    errores.push(`El socio ${JSON.stringify(socio)} debe ser un slug (minúsculas, números y guiones), p. ej. socio-5.`)
  } else if (typeof socio === 'string' && SOCIOS_RESERVADOS.includes(socio)) {
    errores.push(`El socio "${socio}" está reservado (choca con /${socio}/ del sitio publicado): elige otro.`)
  }
  if ('rol' in m && !ROLES.some((r) => r === rol)) errores.push(`El rol ${JSON.stringify(rol)} no es válido. Usa ${opciones(ROLES)}.`)
  if ('activo' in m && typeof activo !== 'boolean') errores.push('El campo activo debe ser true o false.')
  return errores
}

/** Errores de un registro de equipo.json (sin mirar al resto del equipo); vacío si es válido. */
export function validarMiembro(m: Miembro): string[] {
  return erroresDeRegistro(m)
}

/** Errores de equipo.json completo: cada registro, repetidos y al menos un admin activo. */
export function validarEquipo(equipo: Miembro[]): string[] {
  const errores: string[] = []
  const usuarios = new Map<string, number>()
  const socios = new Map<string, number>()

  equipo.forEach((m: unknown, i) => {
    const n = i + 1
    const usuario = esObjeto(m) ? m.usuario : undefined
    const socio = esObjeto(m) ? m.socio : undefined
    const donde = esTextoNoVacio(usuario) ? `Miembro ${n} (@${usuario})` : `Miembro ${n}`
    for (const e of erroresDeRegistro(m)) errores.push(`${donde}: ${e}`)

    if (typeof usuario === 'string') {
      const clave = usuario.toLowerCase()
      const previo = usuarios.get(clave)
      if (previo !== undefined) {
        errores.push(`${donde}: usuario "${usuario}" repetido, ya es el miembro ${previo}. Cada login solo puede aparecer una vez.`)
      } else usuarios.set(clave, n)
    }
    if (typeof socio === 'string') {
      const previo = socios.get(socio)
      if (previo !== undefined) {
        errores.push(`${donde}: socio "${socio}" repetido, ya lo usa el miembro ${previo}. Elige otra carpeta (p. ej. ${siguienteSocio(equipo)}).`)
      } else socios.set(socio, n)
    }
  })

  if (!equipo.some(esAdminActivo)) {
    errores.push('El equipo necesita al menos un miembro con rol "admin" y activo. Activa o asciende a alguien antes de guardar.')
  }
  return errores
}

/** Propone el siguiente slug "socio-N" libre. */
export function siguienteSocio(equipo: Miembro[]): string {
  const numeros = equipo.map((m) => /^socio-(\d+)$/.exec(m.socio)?.[1]).map(Number).filter(Number.isInteger)
  return `socio-${Math.max(0, ...numeros) + 1}`
}

function comprobar(equipo: Miembro[]): Miembro[] {
  const errores = validarEquipo(equipo)
  if (errores.length) throw new Error(errores.join('\n'))
  return equipo
}

/** Añade un miembro al final (quita la @ inicial y los espacios). Lanza si el equipo queda inválido. */
export function agregarMiembro(equipo: Miembro[], nuevo: Miembro): Miembro[] {
  const limpio: Miembro = {
    usuario: nuevo.usuario.trim().replace(/^@/, ''),
    nombre: nuevo.nombre.trim(),
    socio: nuevo.socio.trim(),
    rol: nuevo.rol,
    activo: nuevo.activo,
  }
  return comprobar([...equipo, limpio])
}

export function actualizarMiembro(
  equipo: Miembro[],
  usuario: string,
  cambios: Partial<Pick<Miembro, 'nombre' | 'rol' | 'activo'>>,
): Miembro[] {
  const login = usuario.trim().replace(/^@/, '')
  const i = equipo.findIndex((m) => m.usuario.toLowerCase() === login.toLowerCase())
  const actual = equipo[i]
  if (actual === undefined) throw new Error(`@${login} no está en el equipo. Recarga el panel por si otra persona lo cambió.`)
  const nuevo: Miembro = {
    ...actual,
    ...(cambios.nombre !== undefined && { nombre: cambios.nombre.trim() }),
    ...(cambios.rol !== undefined && { rol: cambios.rol }),
    ...(cambios.activo !== undefined && { activo: cambios.activo }),
  }
  return comprobar(equipo.map((m, j) => (j === i ? nuevo : m)))
}
