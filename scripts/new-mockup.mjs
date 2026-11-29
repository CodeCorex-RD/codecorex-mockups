#!/usr/bin/env node
// Crea un mockup nuevo a partir de una plantilla y lo registra en mockups.json.
//
// Uso interactivo (pregunta lo que falte):
//   npm run nuevo
// Uso directo:
//   node scripts/new-mockup.mjs --socio socio-2 --empresa empresa-c --tipo vite \
//     --rubro "Veterinaria" --titulo "Veterinaria San Roque: turnos online"
import { existsSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { stdin, stdout } from 'node:process'
import { createInterface } from 'node:readline/promises'
import { parseArgs } from 'node:util'
import { MANIFEST, MOCKUPS_DIR, PLANTILLAS, ROOT, SLUG, crearDesdePlantilla, esObjeto, leerManifiesto, listarSocios } from './lib.mjs'

const { values: args } = parseArgs({
  options: {
    socio: { type: 'string' },
    empresa: { type: 'string' },
    tipo: { type: 'string' },
    rubro: { type: 'string' },
    titulo: { type: 'string' },
  },
})

function fallar(mensaje) {
  console.error(`✗ ${mensaje}`)
  process.exit(1)
}

const socios = listarSocios()
let manifiesto
try {
  manifiesto = leerManifiesto()
} catch (e) {
  fallar(e.message)
}
if (!Array.isArray(manifiesto)) fallar('mockups.json debe ser un array de registros. Corrígelo antes de crear un mockup.')

const rl = stdin.isTTY ? createInterface({ input: stdin, output: stdout }) : null
async function pedir(flag, pregunta, { porDefecto } = {}) {
  const valor = args[flag]
  if (valor) return valor.trim()
  if (!rl) {
    if (porDefecto) return porDefecto
    fallar(`Falta --${flag} (no hay terminal interactiva para preguntarlo).`)
  }
  const sufijo = porDefecto ? ` [${porDefecto}]` : ''
  const respuesta = (await rl.question(`${pregunta}${sufijo}: `)).trim()
  return respuesta || porDefecto || ''
}

try {
  const socio = await pedir('socio', `Socio (${socios.join(', ')})`)
  if (!socios.includes(socio)) fallar(`"${socio}" no es una carpeta de socio. Opciones: ${socios.join(', ')}.`)

  const empresa = await pedir('empresa', 'Empresa (slug, ej. empresa-c o veterinaria-san-roque)')
  if (!SLUG.test(empresa)) fallar(`"${empresa}" no es un slug válido: solo minúsculas, números y guiones.`)
  const destino = join(MOCKUPS_DIR, socio, empresa)
  if (existsSync(destino)) fallar(`Ya existe mockups/${socio}/${empresa}/.`)

  const tipo = await pedir('tipo', `Tipo (html = ${PLANTILLAS.html.descripcion}; vite = ${PLANTILLAS.vite.descripcion})`, {
    porDefecto: 'html',
  })
  if (!PLANTILLAS[tipo]) fallar(`Tipo "${tipo}" no existe. Usa html o vite.`)

  // Si otro socio ya hizo esta empresa, se reutiliza el rubro para que la galería las compare.
  const otraVersion = manifiesto.find((m) => esObjeto(m) && m.empresa === empresa)
  const rubro = await pedir('rubro', 'Rubro (ej. Veterinaria)', { porDefecto: otraVersion?.rubro })
  if (!rubro) fallar('El rubro no puede quedar vacío.')
  const titulo = await pedir('titulo', 'Título que se verá en la galería')
  if (!titulo) fallar('El título no puede quedar vacío.')

  // 1-3. Copiar la plantilla y rellenarla. El .gitkeep de la carpeta del socio se queda: build-site lo ignora.
  crearDesdePlantilla({ tipo, destino, socio, empresa, rubro, titulo })

  // 4. Registro en mockups.json, ordenado por socio y empresa
  manifiesto.push({ socio, empresa, rubro, titulo, ruta: `${socio}/${empresa}/`, estado: 'en progreso' })
  const clave = (m, campo) => (esObjeto(m) && typeof m[campo] === 'string' ? m[campo] : '')
  manifiesto.sort(
    (a, b) =>
      clave(a, 'socio').localeCompare(clave(b, 'socio'), 'es', { numeric: true }) ||
      clave(a, 'empresa').localeCompare(clave(b, 'empresa'), 'es', { numeric: true }),
  )
  writeFileSync(MANIFEST, `${JSON.stringify(manifiesto, null, 2)}\n`)

  const carpeta = relative(ROOT, destino).replaceAll('\\', '/')
  console.log(`
✓ Mockup creado en ${carpeta}/ y registrado en mockups.json (estado: "en progreso").
${otraVersion ? `  ${otraVersion.socio} ya tiene una versión de ${empresa}: la galería las mostrará para comparar.\n` : ''}
Siguientes pasos:
${
  tipo === 'vite'
    ? `  cd ${carpeta}
  npm install
  npm run dev                 # http://localhost:5173 con recarga automática`
    : `  npx serve ${carpeta}      # o abre ${carpeta}/index.html en el navegador`
}

Cuando quieras verlo dentro de la galería, igual que en producción:
  npm run build && npm run ver   # desde la raíz del repo → http://localhost:3000
`)
} finally {
  rl?.close()
}
