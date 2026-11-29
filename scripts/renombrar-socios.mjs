#!/usr/bin/env node
// Renombra carpetas de socio para que coincidan con el usuario de GitHub de cada miembro (en minúsculas).
// Actualiza de una vez: mockups/<socio>/, los registros de mockups.json (socio y ruta), equipo.json y CODEOWNERS.
//
// Uso:
//   npm run renombrar-socios                       # todos: socio → usuario de GitHub en minúsculas
//   npm run renombrar-socios -- --simular          # muestra qué haría, sin tocar nada
//   node scripts/renombrar-socios.mjs --de socio-2 --a otra-carpeta   # uno concreto, con el nombre que quieras
//
// Cambia las URLs publicadas (/<socio>/<empresa>/). Como toca carpetas de varios socios, el PR lo abre un admin.
import { existsSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import {
  CODEOWNERS,
  EQUIPO,
  MANIFEST,
  MOCKUPS_DIR,
  SLUG,
  SOCIOS_RESERVADOS,
  esObjeto,
  generarCodeowners,
  leerEquipo,
  leerManifiesto,
  validarEquipo,
} from './lib.mjs'

const { values: args } = parseArgs({
  options: {
    de: { type: 'string' },
    a: { type: 'string' },
    simular: { type: 'boolean', default: false },
  },
})

function fallar(mensaje) {
  console.error(`✗ ${mensaje}`)
  process.exit(1)
}

const equipo = leerEquipo()
const erroresEquipo = validarEquipo(equipo)
if (erroresEquipo.length) fallar(`Corrige equipo.json antes de renombrar:\n  ${erroresEquipo.join('\n  ')}`)
const manifiesto = leerManifiesto()
if (!Array.isArray(manifiesto) || !manifiesto.every(esObjeto)) fallar('mockups.json no es un array de registros. Ejecuta npm run validar.')

// 1. Qué renombrar
let renombres
if (args.de || args.a) {
  if (!args.de || !args.a) fallar('Usa --de y --a juntos (p. ej. --de socio-2 --a beto).')
  if (!equipo.some((m) => m.socio === args.de)) fallar(`Ningún miembro de equipo.json tiene la carpeta "${args.de}".`)
  renombres = [{ de: args.de, a: args.a }]
} else {
  renombres = equipo.map((m) => ({ de: m.socio, a: m.usuario.toLowerCase() })).filter((r) => r.de !== r.a)
}

if (renombres.length === 0) {
  console.log('✓ Todas las carpetas ya coinciden con el usuario de GitHub. No hay nada que renombrar.')
  process.exit(0)
}

// 2. Validar destinos antes de tocar nada
const destinos = new Set()
const origenes = new Set(renombres.map((r) => r.de))
for (const { de, a } of renombres) {
  if (!SLUG.test(a)) fallar(`"${a}" no sirve como carpeta: solo minúsculas, números y guiones simples.`)
  if (SOCIOS_RESERVADOS.includes(a)) fallar(`"${a}" está reservado (choca con /${a}/ del sitio). Elige otro con --de ${de} --a <nombre>.`)
  if (destinos.has(a)) fallar(`Dos socios acabarían en la misma carpeta "${a}".`)
  destinos.add(a)
  const ocupado = equipo.some((m) => m.socio === a && !origenes.has(a))
  if (ocupado || (existsSync(join(MOCKUPS_DIR, a)) && !origenes.has(a))) fallar(`Ya existe la carpeta mockups/${a}/ de otro socio.`)
}

console.log(args.simular ? 'Simulación (no se cambia nada):' : 'Renombrando:')
for (const { de, a } of renombres) {
  const n = manifiesto.filter((m) => m.socio === de).length
  console.log(`  mockups/${de}/ → mockups/${a}/   (${n} ${n === 1 ? 'mockup' : 'mockups'})`)
}
if (args.simular) process.exit(0)

// 3. Mover carpetas en dos pasos (vía nombre temporal) para soportar intercambios y cambios solo de mayúsculas.
const temporales = renombres.map(({ de, a }) => ({ de, a, tmp: `.renombrando-${de}-${Date.now()}` }))
for (const { de, tmp } of temporales) {
  if (existsSync(join(MOCKUPS_DIR, de))) renameSync(join(MOCKUPS_DIR, de), join(MOCKUPS_DIR, tmp))
}
for (const { a, tmp } of temporales) {
  if (existsSync(join(MOCKUPS_DIR, tmp))) renameSync(join(MOCKUPS_DIR, tmp), join(MOCKUPS_DIR, a))
}

// 4. Manifiestos y CODEOWNERS
const mapa = new Map(renombres.map((r) => [r.de, r.a]))
const nuevoManifiesto = manifiesto
  .map((m) => (mapa.has(m.socio) ? { ...m, socio: mapa.get(m.socio), ruta: `${mapa.get(m.socio)}/${m.empresa}/` } : m))
  .sort(
    (x, y) =>
      x.socio.localeCompare(y.socio, 'es', { numeric: true }) || x.empresa.localeCompare(y.empresa, 'es', { numeric: true }),
  )
const nuevoEquipo = equipo.map((m) => (mapa.has(m.socio) ? { ...m, socio: mapa.get(m.socio) } : m))

writeFileSync(MANIFEST, `${JSON.stringify(nuevoManifiesto, null, 2)}\n`)
writeFileSync(EQUIPO, `${JSON.stringify(nuevoEquipo, null, 2)}\n`)
writeFileSync(CODEOWNERS, generarCodeowners(nuevoEquipo))

console.log(`
✓ Listo. Revisa con "git status" y comprueba con "npm run validar".

Siguientes pasos (los hace un admin):
  git switch -c chore/renombrar-socios
  git add -A mockups mockups.json equipo.json .github/CODEOWNERS
  git commit -m "chore: carpetas de socio con el usuario de GitHub"
  git push -u origin chore/renombrar-socios

Las URLs publicadas cambian a /<usuario>/<empresa>/ al mergear.`)
