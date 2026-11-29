#!/usr/bin/env node
// Verifica equipo.json (usuarios y roles) y que el resto del repo esté de acuerdo con él:
//   - forma de cada miembro, usuario y socio únicos, al menos un admin activo;
//   - cada miembro activo tiene carpeta mockups/<socio>/ y cada carpeta de mockups/ es de un miembro;
//   - cada registro de mockups.json es de un socio de equipo.json;
//   - .github/CODEOWNERS es exactamente el que genera `npm run codeowners`.
//
// Uso: node scripts/validate-equipo.mjs
import { existsSync, readFileSync } from 'node:fs'
import { CODEOWNERS, esObjeto, generarCodeowners, leerEquipo, leerManifiesto, listarSocios, reportarError, validarEquipo } from './lib.mjs'

const errores = []
const error = (msg, archivo = 'equipo.json') => errores.push({ msg, archivo })

function terminar() {
  if (errores.length) {
    for (const { msg, archivo } of errores) reportarError(msg, { archivo, titulo: 'Equipo' })
    console.error(`\n${errores.length} error(es) en equipo.json o en lo que depende de él.`)
    process.exit(1)
  }
}

let equipo
try {
  equipo = leerEquipo()
} catch (e) {
  error(e.code === 'ENOENT' ? 'No existe equipo.json en la raíz del repo.' : e.message)
  terminar()
}

for (const msg of validarEquipo(equipo)) error(msg)
terminar() // El resto de comprobaciones necesita un equipo.json bien formado.

// Carpetas de socio ↔ miembros
const carpetas = new Set(listarSocios())
const porSocio = new Map(equipo.map((m) => [m.socio, m]))
for (const m of equipo) {
  if (m.activo && !carpetas.has(m.socio)) {
    error(`@${m.usuario} está activo pero no existe la carpeta mockups/${m.socio}/. Créala con un .gitkeep dentro.`)
  }
}
for (const socio of carpetas) {
  if (!porSocio.has(socio)) error(`La carpeta mockups/${socio}/ no corresponde a ningún socio de equipo.json.`, `mockups/${socio}`)
}

// Registros de mockups.json ↔ socios
let manifiesto = []
try {
  manifiesto = leerManifiesto()
} catch {
  // validate-manifest.mjs ya informa de un mockups.json roto.
}
if (Array.isArray(manifiesto)) {
  manifiesto.forEach((r, i) => {
    if (esObjeto(r) && typeof r.socio === 'string' && !porSocio.has(r.socio)) {
      error(`mockups.json[${i}]: el socio "${r.socio}" no existe en equipo.json.`, 'mockups.json')
    }
  })
}

// CODEOWNERS generado
const esperado = generarCodeowners(equipo)
const actual = existsSync(CODEOWNERS) ? readFileSync(CODEOWNERS, 'utf8') : null
// En local, Git para Windows puede convertir LF en CRLF al hacer checkout; en CI se compara byte a byte.
const iguales = actual === esperado || (process.env.GITHUB_ACTIONS !== 'true' && actual?.replace(/\r\n/g, '\n') === esperado)
if (!iguales) error('CODEOWNERS no coincide con equipo.json. Ejecuta npm run codeowners.', '.github/CODEOWNERS')

terminar()
const activos = equipo.filter((m) => m.activo)
console.log(
  `✓ equipo.json válido: ${activos.length} miembro(s) activo(s) de ${equipo.length}, ` +
    `${activos.filter((m) => m.rol === 'admin').length} admin(s). CODEOWNERS al día.`,
)
