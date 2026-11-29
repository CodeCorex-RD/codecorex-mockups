#!/usr/bin/env node
// Regenera .github/CODEOWNERS desde equipo.json. No edites CODEOWNERS a mano: la validación
// del PR comprueba que coincide con lo que genera este script.
//
// Uso: npm run codeowners
import { writeFileSync } from 'node:fs'
import { CODEOWNERS, generarCodeowners, leerEquipo, reportarError, validarEquipo } from './lib.mjs'

let equipo
try {
  equipo = leerEquipo()
} catch (e) {
  reportarError(e.message, { archivo: 'equipo.json', titulo: 'Equipo' })
  process.exit(1)
}
const errores = validarEquipo(equipo)
if (errores.length) {
  for (const msg of errores) reportarError(msg, { archivo: 'equipo.json', titulo: 'Equipo' })
  console.error('\nCorrige equipo.json antes de generar CODEOWNERS.')
  process.exit(1)
}

writeFileSync(CODEOWNERS, generarCodeowners(equipo))
console.log('✓ .github/CODEOWNERS regenerado desde equipo.json.')
