// Acceso, solo desde tests, a los scripts Node del repo (scripts/lib.mjs) y a sus archivos.
// El panel replica parte de esa lógica: los tests comparan ambas salidas byte a byte.
//
// Es .js con su .d.ts (y no .ts) a propósito: tsconfig.app.json solo carga los tipos de
// vite/client, y así los tipos de Node no se cuelan en el código del panel.
// Rutas relativas a admin/, que es el directorio desde el que se ejecuta Vitest.
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'

export const RAIZ_REPO = resolve(process.cwd(), '..')

export function cargarLibScripts() {
  // require nativo de Node (admite ESM sin top-level await) y no import(): el runner de Vitest
  // no resuelve módulos fuera de admin/ en rutas con espacios.
  const ruta = resolve(RAIZ_REPO, 'scripts', 'lib.mjs')
  return createRequire(ruta)(ruta)
}

export function leerDelRepo(ruta) {
  return readFileSync(resolve(RAIZ_REPO, ruta), 'utf8')
}

/** Archivos de una carpeta con ruta relativa y separador "/", ordenados (sin entrar en node_modules ni dist). */
export function leerCarpeta(dir) {
  const recorrer = (carpeta) =>
    readdirSync(carpeta, { withFileTypes: true }).flatMap((d) => {
      if (d.isDirectory()) return d.name === 'node_modules' || d.name === 'dist' ? [] : recorrer(join(carpeta, d.name))
      return d.isFile() ? [join(carpeta, d.name)] : []
    })
  return recorrer(dir)
    .map((ruta) => ({ ruta: relative(dir, ruta).replaceAll('\\', '/'), contenido: readFileSync(ruta, 'utf8') }))
    .sort((a, b) => (a.ruta < b.ruta ? -1 : a.ruta > b.ruta ? 1 : 0))
}

export function leerPlantilla(dir) {
  return leerCarpeta(resolve(RAIZ_REPO, 'plantillas', dir))
}

/** Ejecuta crearDesdePlantilla de scripts/lib.mjs en una carpeta temporal y devuelve lo que generó. */
export function crearConScript(opciones) {
  const tmp = mkdtempSync(join(tmpdir(), 'codecorex-panel-'))
  try {
    const destino = join(tmp, 'mockup')
    cargarLibScripts().crearDesdePlantilla({ ...opciones, destino })
    return leerCarpeta(destino)
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
}
