// Tipos de repo-node.test-utils.js (helpers de tests que usan Node). Ver el comentario de ese archivo.
import type { ArchivoPlantilla, DatosNuevoMockup, Miembro } from './tipos.ts'

/** Lo que usamos de scripts/lib.mjs (JS sin tipos). */
export interface LibScripts {
  generarCodeowners(equipo: Miembro[]): string
  validarEquipo(equipo: unknown): string[]
  crearDesdePlantilla(opciones: DatosNuevoMockup & { destino: string }): void
  PLANTILLAS: Record<string, { dir: string; descripcion: string }>
}

export const RAIZ_REPO: string
export function cargarLibScripts(): LibScripts
/** Lee un archivo del repo (ruta relativa a la raíz). */
export function leerDelRepo(ruta: string): string
export function leerCarpeta(dir: string): ArchivoPlantilla[]
/** Archivos de plantillas/<dir>/. */
export function leerPlantilla(dir: string): ArchivoPlantilla[]
/** Lo que genera crearDesdePlantilla de scripts/lib.mjs, con rutas relativas a la carpeta del mockup. */
export function crearConScript(opciones: DatosNuevoMockup): ArchivoPlantilla[]
