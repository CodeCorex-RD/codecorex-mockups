// Utilidades compartidas por los scripts del repo. Solo módulos nativos de Node.
import { cpSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const MOCKUPS_DIR = join(ROOT, 'mockups')
export const MANIFEST = join(ROOT, 'mockups.json')
export const EQUIPO = join(ROOT, 'equipo.json')
export const CODEOWNERS = join(ROOT, '.github', 'CODEOWNERS')

export const ESTADOS = ['en progreso', 'listo']
export const CAMPOS = ['socio', 'empresa', 'rubro', 'titulo', 'ruta', 'estado']
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const CAMPOS_EQUIPO = ['usuario', 'nombre', 'socio', 'rol', 'activo']
export const ROLES = ['admin', 'socio']
// Login de GitHub: alfanumérico y guiones simples, sin guion al principio ni al final, hasta 39 caracteres.
export const LOGIN_GITHUB = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/
// Carpetas que ya usa el sitio publicado: un socio con ese slug pisaría _site/<slug>/.
export const SOCIOS_RESERVADOS = ['admin', 'gallery']

const enCI = process.env.GITHUB_ACTIONS === 'true'

/** Carpetas de socio: mockups/<socio>/ (solo directorios). */
export function listarSocios() {
  if (!existsSync(MOCKUPS_DIR)) return []
  return subdirs(MOCKUPS_DIR)
}

/** Carpetas de mockup: mockups/<socio>/<empresa>/ (solo directorios). */
export function listarMockups() {
  return listarSocios().flatMap((socio) =>
    subdirs(join(MOCKUPS_DIR, socio)).map((empresa) => ({
      socio,
      empresa,
      id: `${socio}/${empresa}`,
      dir: join(MOCKUPS_DIR, socio, empresa),
    })),
  )
}

function subdirs(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
    .map((d) => d.name)
    .sort()
}

function leerJson(ruta, nombre) {
  const texto = readFileSync(ruta, 'utf8')
  try {
    return JSON.parse(texto)
  } catch (error) {
    throw new Error(`${nombre} no es JSON válido: ${error.message}`)
  }
}

export const leerManifiesto = () => leerJson(MANIFEST, 'mockups.json')
export const leerEquipo = () => leerJson(EQUIPO, 'equipo.json')

export const esObjeto = (v) => typeof v === 'object' && v !== null && !Array.isArray(v)

/**
 * Valida la forma de equipo.json (sin mirar carpetas ni otros archivos).
 * Devuelve la lista de errores; vacía si es válido.
 */
export function validarEquipo(equipo) {
  if (!Array.isArray(equipo)) return ['equipo.json debe ser un array de miembros.']
  const errores = []
  const usuarios = new Map()
  const socios = new Map()

  equipo.forEach((m, i) => {
    const donde = `equipo.json[${i}]`
    if (!esObjeto(m)) {
      errores.push(`${donde}: debe ser un objeto.`)
      return
    }
    const faltan = CAMPOS_EQUIPO.filter((c) => !(c in m))
    if (faltan.length) errores.push(`${donde}: faltan campos: ${faltan.join(', ')}.`)
    const extra = Object.keys(m).filter((k) => !CAMPOS_EQUIPO.includes(k))
    if (extra.length) errores.push(`${donde}: campos no reconocidos: ${extra.join(', ')}.`)

    const { usuario, nombre, socio, rol, activo } = m
    if ('usuario' in m && (typeof usuario !== 'string' || !LOGIN_GITHUB.test(usuario))) {
      errores.push(`${donde}: usuario ${JSON.stringify(usuario)} no es un login de GitHub válido (sin @).`)
    }
    if ('nombre' in m && (typeof nombre !== 'string' || nombre.trim() === '')) {
      errores.push(`${donde}: nombre debe ser un texto no vacío.`)
    }
    if ('socio' in m && (typeof socio !== 'string' || !SLUG.test(socio))) {
      errores.push(`${donde}: socio ${JSON.stringify(socio)} debe ser un slug (a-z, 0-9, guiones).`)
    } else if (SOCIOS_RESERVADOS.includes(socio)) {
      errores.push(`${donde}: socio "${socio}" está reservado (choca con /${socio}/ del sitio).`)
    }
    if ('rol' in m && !ROLES.includes(rol)) {
      errores.push(`${donde}: rol ${JSON.stringify(rol)} no es válido. Usa: ${ROLES.map((r) => `"${r}"`).join(' o ')}.`)
    }
    if ('activo' in m && typeof activo !== 'boolean') errores.push(`${donde}: activo debe ser true o false.`)

    if (typeof usuario === 'string') {
      const clave = usuario.toLowerCase()
      if (usuarios.has(clave)) errores.push(`${donde}: usuario "${usuario}" repetido (ya está en equipo.json[${usuarios.get(clave)}]).`)
      else usuarios.set(clave, i)
    }
    if (typeof socio === 'string') {
      if (socios.has(socio)) errores.push(`${donde}: socio "${socio}" repetido (ya está en equipo.json[${socios.get(socio)}]).`)
      else socios.set(socio, i)
    }
  })

  if (!equipo.some((m) => esObjeto(m) && m.rol === 'admin' && m.activo === true)) {
    errores.push('equipo.json necesita al menos un miembro con rol "admin" y activo: true.')
  }
  return errores
}

/** Rutas de infraestructura que solo pueden aprobar los admins. */
export const RUTAS_INFRA = ['/.github/', '/scripts/', '/gallery/', '/plantillas/', '/admin/', '/index.html', '/equipo.json']

/**
 * Genera el contenido exacto de .github/CODEOWNERS a partir de equipo.json (LF, termina en \n).
 * El panel admin/ replica esta función: cualquier cambio de formato hay que hacerlo en los dos sitios.
 *
 * @param {Array<{usuario: string, nombre: string, socio: string, rol: 'admin' | 'socio', activo: boolean}>} equipo
 * @returns {string}
 */
export function generarCodeowners(equipo) {
  const activos = equipo.filter((m) => m.activo)
  const admins = activos
    .filter((m) => m.rol === 'admin')
    .map((m) => `@${m.usuario}`)
    .join(' ')
  const socios = [...activos].sort((a, b) => a.socio.localeCompare(b.socio, 'es', { numeric: true }))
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

// ── Plantillas ──────────────────────────────────────────────────────────────
export const PLANTILLAS = {
  html: { dir: 'html', descripcion: 'HTML/CSS/JS plano, se publica tal cual' },
  vite: { dir: 'vite-react-ts', descripcion: 'Vite + React + TypeScript, se compila' },
}

export const escaparHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
// Dentro de JSX el marcador es texto hijo: se emite como expresión con un string literal.
const comoJsx = (s) => `{${JSON.stringify(s)}}`

// Archivos donde se reemplazan __TITULO__ y __RUBRO__, con el escape que necesita cada uno.
const CON_MARCADORES = { 'index.html': escaparHtml, 'src/App.tsx': comoJsx }

/**
 * Copia una plantilla a `destino` y rellena sus marcadores. No toca mockups.json.
 * Devuelve el nombre del paquete npm si la plantilla lo tiene.
 */
export function crearDesdePlantilla({ tipo, destino, socio, empresa, rubro, titulo }) {
  const plantilla = PLANTILLAS[tipo]
  if (!plantilla) throw new Error(`Tipo "${tipo}" no existe. Usa ${Object.keys(PLANTILLAS).join(' o ')}.`)
  const origen = join(ROOT, 'plantillas', plantilla.dir)

  // 1. Copiar plantilla
  cpSync(origen, destino, {
    recursive: true,
    filter: (src) => {
      const partes = relative(origen, src).split(/[\\/]/)
      return !partes.includes('node_modules') && !partes.includes('dist')
    },
  })

  // 2. Rellenar marcadores. Con función para que "$&" o "$$" del texto no se interpreten.
  const rubroTexto = rubro.toLocaleLowerCase('es')
  for (const [archivo, escapar] of Object.entries(CON_MARCADORES)) {
    const ruta = join(destino, archivo)
    if (!existsSync(ruta)) continue
    const titulo2 = escapar(titulo)
    const rubro2 = escapar(rubroTexto)
    const texto = readFileSync(ruta, 'utf8')
      .replaceAll('__TITULO__', () => titulo2)
      .replaceAll('__RUBRO__', () => rubro2)
    writeFileSync(ruta, texto)
  }

  // 3. Nombre del paquete npm (solo Vite)
  const nombrePaquete = `mockup-${socio}-${empresa}`
  for (const archivo of ['package.json', 'package-lock.json']) {
    const ruta = join(destino, archivo)
    if (!existsSync(ruta)) continue
    const json = JSON.parse(readFileSync(ruta, 'utf8'))
    json.name = nombrePaquete
    if (json.packages?.['']) json.packages[''].name = nombrePaquete
    writeFileSync(ruta, `${JSON.stringify(json, null, 2)}\n`)
  }
}

// ── Salida ──────────────────────────────────────────────────────────────────
// Escapes de los comandos de flujo de GitHub Actions (::error ...::mensaje).
const escaparDato = (s) => String(s).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A')
const escaparPropiedad = (s) => escaparDato(s).replace(/:/g, '%3A').replace(/,/g, '%2C')

function anotar(nivel, mensaje, { titulo, archivo } = {}) {
  const props = [archivo && `file=${escaparPropiedad(archivo)}`, titulo && `title=${escaparPropiedad(titulo)}`]
    .filter(Boolean)
    .join(',')
  console.log(`::${nivel} ${props}::${escaparDato(mensaje)}`)
}

/** Error visible: anotación en GitHub Actions, texto plano en local. */
export function reportarError(mensaje, opciones = {}) {
  if (enCI) anotar('error', mensaje, opciones)
  else console.error(`✗ ${opciones.titulo ? `[${opciones.titulo}] ` : ''}${mensaje}`)
}

/** Aviso que no bloquea. */
export function reportarAviso(mensaje, opciones = {}) {
  if (enCI) anotar('warning', mensaje, opciones)
  else console.warn(`⚠ ${opciones.titulo ? `[${opciones.titulo}] ` : ''}${mensaje}`)
}

export function grupo(nombre, fn) {
  if (enCI) console.log(`::group::${nombre}`)
  else console.log(`\n── ${nombre}`)
  try {
    return fn()
  } finally {
    if (enCI) console.log('::endgroup::')
  }
}
