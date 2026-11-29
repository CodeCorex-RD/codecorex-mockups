#!/usr/bin/env node
// Arma el sitio estático que se publica en GitHub Pages.
//
// Recorre mockups/*/*/:
//   - con package.json → npm ci && npm run build -- --base=./ y copia dist/ a <out>/<socio>/<empresa>/
//   - sin package.json → copia la carpeta tal cual a <out>/<socio>/<empresa>/
// Si existe admin/package.json, compila el panel (npm ci && npm run build) y copia admin/dist/ a <out>/admin/.
// Después copia index.html, gallery/, mockups.json y equipo.json a <out>/.
//
// Si algo falla, sigue con lo demás y al final termina con código 1 listando qué falló y por qué.
//
// Uso:
//   node scripts/build-site.mjs                         # todos los mockups + panel → _site/
//   node scripts/build-site.mjs --out dist-test         # otra carpeta de salida (dentro del repo)
//   node scripts/build-site.mjs --changed-since origin/main   # solo lo que cambió (PRs)
//   node scripts/build-site.mjs --only socio-1/empresa-b      # uno o varios concretos (--only admin = el panel)
//   node scripts/build-site.mjs --plantillas            # además, prueba a crear y compilar cada plantilla
import { execFileSync, spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { isAbsolute, join, relative, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { PLANTILLAS, ROOT, crearDesdePlantilla, escaparHtml, grupo, listarMockups, reportarAviso, reportarError } from './lib.mjs'

const { values: args } = parseArgs({
  options: {
    out: { type: 'string', default: '_site' },
    'changed-since': { type: 'string' },
    only: { type: 'string', multiple: true },
    plantillas: { type: 'boolean', default: false },
  },
})

const OUT = resolve(ROOT, args.out)
const ADMIN_DIR = join(ROOT, 'admin')
const HAY_PANEL = existsSync(join(ADMIN_DIR, 'package.json'))
// Archivos que nunca se publican al copiar un mockup plano.
const EXCLUIR = new Set(['node_modules', '.git', '.gitkeep', '.DS_Store', 'package-lock.json'])
const esEnv = (nombre) => nombre === '.env' || nombre.startsWith('.env.')
// Título con caracteres conflictivos para probar que las plantillas escapan bien los marcadores.
const TITULO_PRUEBA = 'Pérez & Hijos <b>: $& $$ "x" {x}'

// ── Salvaguarda de --out ────────────────────────────────────────────────────
// La carpeta de salida se borra entera: solo se acepta una carpeta propia dentro del repo.
const PROTEGIDAS = [
  'mockups', 'plantillas', 'scripts', 'gallery', 'admin', '.github', '.git', 'node_modules',
  'index.html', 'mockups.json', 'equipo.json', 'package.json', 'readme.md',
]
function comprobarSalida() {
  const abortar = (motivo) => {
    reportarError(`--out "${args.out}" ${motivo}. No se borra nada. Usa una carpeta propia, p. ej. _site.`, { titulo: '--out' })
    process.exit(1)
  }
  const rel = relative(ROOT, OUT)
  if (rel === '') abortar('es la raíz del repo')
  if (isAbsolute(rel) || rel.split(/[\\/]/)[0] === '..') {
    const contieneRaiz = !relative(OUT, ROOT).startsWith('..') && !isAbsolute(relative(OUT, ROOT))
    abortar(contieneRaiz ? 'contiene la raíz del repo' : 'está fuera del repo')
  }
  const primera = rel.split(/[\\/]/)[0].toLowerCase()
  if (PROTEGIDAS.includes(primera)) abortar(`apunta a ${primera}, que es parte del repo`)
  if (existsSync(OUT) && !statSync(OUT).isDirectory()) abortar('es un archivo')
}

// ── Qué se compila ──────────────────────────────────────────────────────────
function cambiosDesde(ref) {
  try {
    // -z: rutas separadas por \0 y sin comillas, así funcionan las tildes y los espacios.
    const salida = execFileSync('git', ['-c', 'core.quotePath=false', 'diff', '--name-only', '-z', `${ref}...HEAD`], {
      cwd: ROOT,
      encoding: 'utf8',
    })
    return salida.split('\0').filter(Boolean)
  } catch {
    reportarError(`No pude comparar contra "${ref}". ¿El checkout tiene fetch-depth: 0?`, { titulo: 'git diff' })
    process.exit(1)
  }
}

function seleccionar(todos) {
  const tiposPlantilla = Object.keys(PLANTILLAS)

  if (args.only?.length) {
    const pedidos = new Set(args.only.map((s) => s.replace(/^mockups\//, '').replace(/\/$/, '')))
    const panel = pedidos.delete('admin')
    const desconocidos = [...pedidos].filter((id) => !todos.some((m) => m.id === id))
    if (panel && !HAY_PANEL) desconocidos.push('admin')
    if (desconocidos.length) {
      const rutas = desconocidos.map((id) => (id === 'admin' ? 'admin/package.json' : `mockups/${id}/`))
      reportarError(`No existen: ${rutas.join(', ')}`, { titulo: '--only' })
      process.exit(1)
    }
    return { mockups: todos.filter((m) => pedidos.has(m.id)), panel, plantillas: args.plantillas ? tiposPlantilla : [] }
  }

  if (args['changed-since']) {
    const cambiados = cambiosDesde(args['changed-since'])
    // Si cambia el pipeline, se compila todo para probarlo de verdad.
    const pipeline = cambiados.some((f) => f.startsWith('scripts/') || f.startsWith('.github/workflows/'))
    if (pipeline) console.log('Cambió scripts/ o .github/workflows/: se compilan todos los mockups, el panel y las plantillas.')
    const ids = new Set(
      cambiados
        .map((f) => f.match(/^mockups\/([^/]+)\/([^/]+)\//))
        .filter(Boolean)
        .map(([, socio, empresa]) => `${socio}/${empresa}`),
    )
    return {
      mockups: pipeline ? todos : todos.filter((m) => ids.has(m.id)),
      panel: HAY_PANEL && (pipeline || cambiados.some((f) => f.startsWith('admin/'))),
      plantillas:
        pipeline || args.plantillas
          ? tiposPlantilla
          : tiposPlantilla.filter((t) => cambiados.some((f) => f.startsWith(`plantillas/${PLANTILLAS[t].dir}/`))),
    }
  }

  return { mockups: todos, panel: HAY_PANEL, plantillas: args.plantillas ? tiposPlantilla : [] }
}

// ── Compilación ─────────────────────────────────────────────────────────────
function ejecutar(comando, cwd) {
  console.log(`$ ${comando}`)
  // shell: true para que "npm" resuelva igual en Linux (CI) y Windows (local).
  const r = spawnSync(comando, { cwd, stdio: 'inherit', shell: true })
  if (r.error) throw new Error(`No se pudo ejecutar "${comando}": ${r.error.message}`)
  if (r.status !== 0) throw new Error(`"${comando}" terminó con código ${r.status ?? r.signal}.`)
}

/** Etiqueta meta robots con noindex, en cualquier orden de atributos. */
function tieneNoindex(html) {
  return (html.match(/<meta\b[^>]*>/gi) ?? []).some(
    (tag) => /\bname\s*=\s*["']?robots["'\s/>]/i.test(tag) && /\bcontent\s*=\s*["'][^"']*\bnoindex\b/i.test(tag),
  )
}

/** Rutas (relativas a `dir`, con /) de los .html publicados que no llevan noindex. */
function htmlSinNoindex(dir) {
  const archivos = (carpeta) =>
    readdirSync(carpeta, { withFileTypes: true }).flatMap((d) =>
      d.isDirectory() ? archivos(join(carpeta, d.name)) : d.isFile() ? [join(carpeta, d.name)] : [],
    )
  return archivos(dir)
    .filter((ruta) => /\.html?$/i.test(ruta))
    .filter((ruta) => !tieneNoindex(readFileSync(ruta, 'utf8')))
    .map((ruta) => relative(dir, ruta).replaceAll('\\', '/'))
    .sort()
}

/** Compila o copia un mockup de `dir` a `destino`. Devuelve "vite" o "estático". */
function construir(dir, destino) {
  const esVite = existsSync(join(dir, 'package.json'))

  if (esVite) {
    if (!existsSync(join(dir, 'package-lock.json'))) {
      throw new Error('Tiene package.json pero no package-lock.json. Ejecuta "npm install" en la carpeta y commitea el lockfile.')
    }
    ejecutar('npm ci --no-audit --no-fund', dir)
    ejecutar('npm run build -- --base=./', dir)
    const dist = join(dir, 'dist')
    if (!existsSync(join(dist, 'index.html'))) throw new Error('El build no generó dist/index.html.')
    cpSync(dist, destino, { recursive: true })
  } else {
    if (!existsSync(join(dir, 'index.html'))) throw new Error('No tiene index.html ni package.json.')
    console.log('Copiando la carpeta tal cual')
    cpSync(dir, destino, {
      recursive: true,
      filter: (src) => {
        const nombre = src.split(/[\\/]/).pop()
        return !EXCLUIR.has(nombre) && !esEnv(nombre)
      },
    })
  }

  const sinNoindex = htmlSinNoindex(destino)
  if (sinNoindex.length) {
    const donde = sinNoindex.map((f) => (esVite ? `dist/${f}` : f)).join(', ')
    throw new Error(`Falta <meta name="robots" content="noindex"> en: ${donde}.`)
  }
  return esVite ? 'vite' : 'estático'
}

function construirPanel() {
  if (!existsSync(join(ADMIN_DIR, 'package-lock.json'))) {
    throw new Error('admin/ tiene package.json pero no package-lock.json. Ejecuta "npm install" en admin/ y commitea el lockfile.')
  }
  ejecutar('npm ci --no-audit --no-fund', ADMIN_DIR)
  ejecutar('npm run build', ADMIN_DIR)
  const dist = join(ADMIN_DIR, 'dist')
  if (!existsSync(join(dist, 'index.html'))) throw new Error('El build no generó admin/dist/index.html.')
  const destino = join(OUT, 'admin')
  cpSync(dist, destino, { recursive: true })
  const sinNoindex = htmlSinNoindex(destino)
  if (sinNoindex.length) {
    reportarAviso(`Falta <meta name="robots" content="noindex"> en: ${sinNoindex.map((f) => `dist/${f}`).join(', ')}.`, {
      titulo: 'Panel admin',
      archivo: 'admin/index.html',
    })
  }
  return 'panel'
}

/** Crea un mockup temporal desde la plantilla (fuera del repo, sin tocar mockups.json) y lo compila. */
function probarPlantilla(tipo) {
  const tmp = mkdtempSync(join(tmpdir(), 'codecorex-plantilla-'))
  try {
    const dir = join(tmp, 'mockup')
    crearDesdePlantilla({ tipo, destino: dir, socio: 'socio-prueba', empresa: `plantilla-${tipo}`, rubro: 'Prueba', titulo: TITULO_PRUEBA })
    const destino = join(tmp, 'salida')
    const resultado = construir(dir, destino)
    const titulo = `<title>${escaparHtml(TITULO_PRUEBA)}</title>`
    if (!readFileSync(join(destino, 'index.html'), 'utf8').includes(titulo)) {
      throw new Error(`El index.html generado no tiene el título escapado (${titulo}).`)
    }
    return resultado
  } finally {
    try {
      rmSync(tmp, { recursive: true, force: true })
    } catch {
      // En Windows a veces queda node_modules bloqueado un instante; es una carpeta temporal.
    }
  }
}

// ── Principal ───────────────────────────────────────────────────────────────
comprobarSalida()
const todos = listarMockups()
const elegidos = seleccionar(todos)

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })

const resultados = []
function paso(item, fn) {
  grupo(item.grupo, () => {
    try {
      resultados.push({ ...item, ok: true, tipo: fn() })
    } catch (e) {
      resultados.push({ ...item, ok: false, motivo: e.message })
    }
  })
}

for (const m of elegidos.mockups) {
  paso({ id: m.id, grupo: `mockups/${m.id}`, titulo: `Falló el mockup ${m.id}`, archivo: `mockups/${m.id}` }, () =>
    construir(m.dir, join(OUT, m.socio, m.empresa)),
  )
}
if (elegidos.panel) {
  paso({ id: 'admin', grupo: 'admin/ (panel)', titulo: 'Falló el panel admin', archivo: 'admin' }, construirPanel)
}
for (const tipo of elegidos.plantillas) {
  const dir = `plantillas/${PLANTILLAS[tipo].dir}`
  paso({ id: dir, grupo: `${dir} (prueba, no se publica)`, titulo: `Falló la plantilla ${PLANTILLAS[tipo].dir}`, archivo: dir }, () =>
    probarPlantilla(tipo),
  )
}

// Galería y datos que lee
for (const archivo of ['index.html', 'gallery', 'mockups.json', 'equipo.json']) {
  if (existsSync(join(ROOT, archivo))) cpSync(join(ROOT, archivo), join(OUT, archivo), { recursive: true })
}

// Resumen
console.log(`\nSalida: ${relative(ROOT, OUT).replaceAll('\\', '/')}/`)
if (!elegidos.mockups.length) {
  if (args['changed-since']) console.log('No hay mockups que compilar (ninguno cambió).')
  else if (!args.only?.length) console.log('No hay mockups todavía.')
}
for (const r of resultados) {
  console.log(`${r.ok ? '✓' : '✗'} ${r.id.padEnd(30)} ${r.ok ? r.tipo : `FALLÓ: ${r.motivo}`}`)
}

const fallidos = resultados.filter((r) => !r.ok)
if (fallidos.length) {
  for (const f of fallidos) reportarError(f.motivo, { titulo: f.titulo, archivo: f.archivo })
  console.error(`\n${fallidos.length} de ${resultados.length} fallaron: ${fallidos.map((f) => f.id).join(', ')}`)
  process.exit(1)
}
const n = elegidos.mockups.length
console.log(`\n✓ ${n} mockup(s) listos${elegidos.panel ? ', panel admin listo' : ''}${elegidos.plantillas.length ? `, ${elegidos.plantillas.length} plantilla(s) probadas` : ''}.`)
