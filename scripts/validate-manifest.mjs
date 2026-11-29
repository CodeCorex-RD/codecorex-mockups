#!/usr/bin/env node
// Verifica que mockups.json y las carpetas de mockups/ estén sincronizados:
// cada carpeta mockups/<socio>/<empresa>/ tiene su registro y cada registro su carpeta.
//
// Uso: node scripts/validate-manifest.mjs
import { CAMPOS, ESTADOS, SLUG, esObjeto, leerManifiesto, listarMockups, reportarError } from './lib.mjs'

const errores = []
const avisos = []
const error = (msg) => errores.push(msg)

let manifiesto
try {
  manifiesto = leerManifiesto()
} catch (e) {
  reportarError(e.message, { archivo: 'mockups.json', titulo: 'Manifiesto inválido' })
  process.exit(1)
}

if (!Array.isArray(manifiesto)) {
  reportarError('mockups.json debe ser un array de registros.', { archivo: 'mockups.json' })
  process.exit(1)
}

// 1. Forma de cada registro
const vistos = new Map()
manifiesto.forEach((registro, i) => {
  const donde = `mockups.json[${i}]`
  if (!esObjeto(registro)) {
    error(`${donde}: debe ser un objeto con los campos ${CAMPOS.join(', ')} (encontré ${JSON.stringify(registro)}).`)
    return
  }

  for (const campo of CAMPOS) {
    if (typeof registro[campo] !== 'string' || registro[campo].trim() === '') {
      error(`${donde}: falta el campo "${campo}" o está vacío.`)
    }
  }
  const extra = Object.keys(registro).filter((k) => !CAMPOS.includes(k))
  if (extra.length) error(`${donde}: campos no reconocidos: ${extra.join(', ')}.`)

  const { socio, empresa, ruta, estado } = registro
  if (typeof socio === 'string' && !SLUG.test(socio)) error(`${donde}: socio "${socio}" debe ser un slug (a-z, 0-9, guiones).`)
  if (typeof empresa === 'string' && !SLUG.test(empresa)) error(`${donde}: empresa "${empresa}" debe ser un slug (a-z, 0-9, guiones).`)
  if (typeof estado === 'string' && !ESTADOS.includes(estado)) {
    error(`${donde}: estado "${estado}" no es válido. Usa: ${ESTADOS.map((e) => `"${e}"`).join(' o ')}.`)
  }
  const rutaEsperada = `${socio}/${empresa}/`
  if (typeof ruta === 'string' && ruta !== rutaEsperada) {
    error(`${donde}: ruta "${ruta}" debería ser "${rutaEsperada}".`)
  }

  const id = `${socio}/${empresa}`
  if (vistos.has(id)) error(`${donde}: ${id} está duplicado (ya aparece en mockups.json[${vistos.get(id)}]).`)
  else vistos.set(id, i)
})

// 2. Carpetas ↔ registros
const carpetas = listarMockups()
const idsCarpetas = new Set(carpetas.map((m) => m.id))

for (const { id } of carpetas) {
  if (!vistos.has(id)) error(`La carpeta mockups/${id}/ no tiene registro en mockups.json.`)
}
for (const [id, i] of vistos) {
  if (!idsCarpetas.has(id)) error(`mockups.json[${i}] (${id}) no tiene carpeta en mockups/${id}/.`)
}

// 3. Coherencia: misma empresa → mismo rubro (aviso, no bloquea)
const rubros = new Map()
for (const { empresa, rubro } of manifiesto.filter(esObjeto)) {
  if (!rubros.has(empresa)) rubros.set(empresa, new Set())
  rubros.get(empresa).add(rubro)
}
for (const [empresa, set] of rubros) {
  if (set.size > 1) avisos.push(`La empresa "${empresa}" tiene rubros distintos: ${[...set].join(' / ')}.`)
}

for (const aviso of avisos) console.warn(`⚠ ${aviso}`)

if (errores.length) {
  for (const msg of errores) reportarError(msg, { archivo: 'mockups.json', titulo: 'Manifiesto' })
  console.error(`\n${errores.length} error(es) en el manifiesto.`)
  process.exit(1)
}

console.log(`✓ mockups.json válido: ${manifiesto.length} registro(s), ${carpetas.length} carpeta(s).`)
