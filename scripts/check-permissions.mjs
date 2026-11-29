#!/usr/bin/env node
// Comprueba que el autor de un PR solo cambie lo que su rol le permite (ver equipo.json):
//   - admin → cualquier archivo;
//   - socio → solo mockups/<su socio>/, sus registros de mockups.json y el "nombre" de su
//     propio registro en equipo.json.
// Compara <base>...HEAD, igual que la vista "Files changed" del PR. Los roles se leen del
// equipo.json de la base, no del PR, para que nadie pueda darse permisos en su propio PR.
//
// Uso: node scripts/check-permissions.mjs --author <login> --base <ref>
//   ej.: node scripts/check-permissions.mjs --author usuario2 --base origin/main
import { execFileSync } from 'node:child_process'
import { parseArgs } from 'node:util'
import { ROOT, esObjeto, reportarAviso, reportarError, validarEquipo } from './lib.mjs'

const { values: args } = parseArgs({
  options: {
    author: { type: 'string' },
    base: { type: 'string' },
  },
})

function fallar(mensaje, opciones = { titulo: 'Permisos' }) {
  reportarError(mensaje, opciones)
  process.exit(1)
}

const autor = args.author?.trim().replace(/^@/, '')
if (!autor || !args.base) fallar('Uso: node scripts/check-permissions.mjs --author <login> --base <ref>')

const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
/** Contenido de un archivo en una revisión, o null si no existe ahí. */
function mostrar(rev, archivo) {
  try {
    return git('show', `${rev}:${archivo}`)
  } catch {
    return null
  }
}
function parsear(texto, nombre) {
  try {
    return { ok: true, valor: JSON.parse(texto) }
  } catch (e) {
    return { ok: false, error: `${nombre} no es JSON válido: ${e.message}` }
  }
}
/** JSON con las claves ordenadas, para comparar registros sin depender del orden de los campos. */
const estable = (v) =>
  Array.isArray(v)
    ? `[${v.map(estable).join(',')}]`
    : esObjeto(v)
      ? `{${Object.keys(v)
          .sort()
          .map((k) => `${JSON.stringify(k)}:${estable(v[k])}`)
          .join(',')}}`
      : JSON.stringify(v)

// ── Qué cambió ──────────────────────────────────────────────────────────────
let mergeBase, cambiados
try {
  mergeBase = git('merge-base', args.base, 'HEAD').trim()
  cambiados = git('-c', 'core.quotePath=false', 'diff', '--name-only', '-z', '--no-renames', `${args.base}...HEAD`)
    .split('\0')
    .filter(Boolean)
} catch {
  fallar(`No pude comparar contra "${args.base}". ¿El checkout tiene fetch-depth: 0?`, { titulo: 'git diff' })
}

// ── Quién es el autor ───────────────────────────────────────────────────────
let textoEquipo = mostrar(mergeBase, 'equipo.json')
const equipoEnBase = textoEquipo !== null
if (!equipoEnBase) {
  textoEquipo = mostrar('HEAD', 'equipo.json')
  if (textoEquipo === null) fallar('No existe equipo.json ni en la base ni en el PR.', { titulo: 'Permisos', archivo: 'equipo.json' })
  reportarAviso('La base no tiene equipo.json: se usan los roles del PR.', { titulo: 'Permisos', archivo: 'equipo.json' })
}
const leido = parsear(textoEquipo, 'equipo.json')
if (!leido.ok) fallar(leido.error, { titulo: 'Permisos', archivo: 'equipo.json' })
const equipo = leido.valor
const erroresEquipo = validarEquipo(equipo)
if (erroresEquipo.length) {
  fallar(`equipo.json de ${equipoEnBase ? 'la base' : 'el PR'} no es válido: ${erroresEquipo.join(' ')}`, { titulo: 'Permisos', archivo: 'equipo.json' })
}

const indicePropio = equipo.findIndex((m) => m.usuario.toLowerCase() === autor.toLowerCase())
const miembro = equipo[indicePropio]
if (!miembro?.activo) fallar(`@${autor} no está en equipo.json como miembro activo.`, { titulo: 'Permisos', archivo: 'equipo.json' })

if (miembro.rol === 'admin') {
  console.log(`✓ @${miembro.usuario} es admin: puede cambiar cualquier archivo (${cambiados.length} cambiado(s)).`)
  process.exit(0)
}

// ── Socio: revisar cada archivo ─────────────────────────────────────────────
const { socio } = miembro
const problemas = []
const problema = (archivo, msg) => problemas.push({ archivo, msg })

function revisarManifiesto() {
  const textoHead = mostrar('HEAD', 'mockups.json')
  if (textoHead === null) return problema('mockups.json', 'mockups.json: no puedes borrar el manifiesto.')
  const base = parsear(mostrar(mergeBase, 'mockups.json') ?? '[]', 'mockups.json de la base')
  const head = parsear(textoHead, 'mockups.json')
  if (!head.ok) return problema('mockups.json', head.error)
  const lista = (r) => (r.ok && Array.isArray(r.valor) ? r.valor : [])
  if (!Array.isArray(head.valor)) return problema('mockups.json', 'mockups.json debe ser un array de registros.')

  // Los registros que no son del socio tienen que quedar exactamente igual (el orden da igual).
  const ajenos = (registros) => registros.filter((r) => !(esObjeto(r) && r.socio === socio))
  const cuenta = new Map()
  const etiquetas = new Map()
  for (const [registros, signo] of [
    [ajenos(lista(base)), -1],
    [ajenos(head.valor), 1],
  ]) {
    for (const r of registros) {
      const clave = estable(r)
      cuenta.set(clave, (cuenta.get(clave) ?? 0) + signo)
      etiquetas.set(clave, esObjeto(r) && r.socio && r.empresa ? `${r.socio}/${r.empresa}` : JSON.stringify(r))
    }
  }
  const tocados = new Set([...cuenta].filter(([, n]) => n !== 0).map(([clave]) => etiquetas.get(clave)))
  for (const etiqueta of tocados) {
    problema('mockups.json', `mockups.json: no puedes añadir, quitar ni modificar el registro ${etiqueta}; solo los de ${socio}.`)
  }
}

function revisarEquipo() {
  if (!equipoEnBase) return problema('equipo.json', 'equipo.json es nuevo en este PR: solo un admin puede crearlo.')
  const textoHead = mostrar('HEAD', 'equipo.json')
  if (textoHead === null) return problema('equipo.json', 'equipo.json: no puedes borrarlo.')
  const head = parsear(textoHead, 'equipo.json')
  if (!head.ok) return problema('equipo.json', head.error)
  if (!Array.isArray(head.valor) || head.valor.length !== equipo.length) {
    return problema('equipo.json', 'equipo.json: no puedes añadir ni quitar miembros; solo cambiar tu "nombre".')
  }
  equipo.forEach((antes, i) => {
    const despues = head.valor[i]
    const quien = `equipo.json[${i}] (@${antes.usuario})`
    if (!esObjeto(despues)) return problema('equipo.json', `${quien}: no puedes cambiar este registro.`)
    const mismoMiembro = i === indicePropio && despues.usuario === antes.usuario
    const claves = [...new Set([...Object.keys(antes), ...Object.keys(despues)])]
    const cambiadas = claves.filter((k) => estable(antes[k]) !== estable(despues[k]))
    const prohibidas = cambiadas.filter((k) => !(mismoMiembro && k === 'nombre'))
    if (prohibidas.length) {
      const queCampo = prohibidas.map((k) => `"${k}"`).join(', ')
      problema('equipo.json', `${quien}: no puedes cambiar ${queCampo}; solo el "nombre" de tu propio registro.`)
    }
  })
}

for (const archivo of cambiados) {
  if (archivo.startsWith(`mockups/${socio}/`)) continue
  if (archivo === 'mockups.json') revisarManifiesto()
  else if (archivo === 'equipo.json') revisarEquipo()
  else problema(archivo, `No puedes cambiar ${archivo}: como socio solo puedes tocar mockups/${socio}/, tus registros de mockups.json y tu "nombre" en equipo.json.`)
}

if (problemas.length) {
  for (const { archivo, msg } of problemas) reportarError(msg, { titulo: 'Permisos', archivo })
  console.error(`\n${problemas.length} cambio(s) no permitido(s) para @${miembro.usuario} (socio ${socio}). Si hace falta, pide a un admin que lo haga.`)
  process.exit(1)
}
console.log(`✓ @${miembro.usuario} (socio ${socio}): los ${cambiados.length} archivo(s) cambiados están permitidos.`)
