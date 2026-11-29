// Crea los archivos de un mockup nuevo a partir de una plantilla. Replica crearDesdePlantilla de
// scripts/lib.mjs byte a byte: cualquier cambio de marcadores o de escape hay que hacerlo en los dos sitios.
import type { ArchivoCambio, ArchivoPlantilla, DatosNuevoMockup, TipoPlantilla } from './tipos.ts'
import { SLUG, serializarJson } from './validacion.ts'

export interface InfoPlantilla {
  /** Carpeta dentro de plantillas/. */
  dir: string
  nombre: string
  descripcion: string
}

export const TIPOS_PLANTILLA: Record<TipoPlantilla, InfoPlantilla> = {
  html: { dir: 'html', nombre: 'HTML', descripcion: 'HTML/CSS/JS plano, se publica tal cual' },
  vite: { dir: 'vite-react-ts', nombre: 'Vite + React + TypeScript', descripcion: 'Vite + React + TypeScript, se compila' },
}

const escaparHtml = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Dentro de JSX el marcador es texto hijo: se emite como expresión con un string literal.
const comoJsx = (s: string): string => `{${JSON.stringify(s)}}`

// Archivos donde se reemplazan __TITULO__ y __RUBRO__, con el escape que necesita cada uno.
// Map y no objeto: una ruta como "constructor" no debe encontrar nada heredado.
const CON_MARCADORES = new Map<string, (s: string) => string>([
  ['index.html', escaparHtml],
  ['src/App.tsx', comoJsx],
])

const CON_NOMBRE_PAQUETE: readonly string[] = ['package.json', 'package-lock.json']

const IGNORADOS: readonly string[] = ['node_modules', 'dist']

const esObjeto = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

function ponerNombrePaquete(ruta: string, contenido: string, nombre: string): string {
  let json: unknown
  try {
    json = JSON.parse(contenido)
  } catch (error) {
    const motivo = error instanceof Error ? error.message : String(error)
    throw new Error(`El ${ruta} de la plantilla no es JSON válido (${motivo}). Corrige la plantilla antes de crear el mockup.`)
  }
  if (esObjeto(json)) {
    json.name = nombre
    const raiz = esObjeto(json.packages) ? json.packages[''] : undefined
    if (esObjeto(raiz)) raiz.name = nombre
  }
  return serializarJson(json)
}

/**
 * Archivos del mockup nuevo, con ruta `mockups/<socio>/<empresa>/<ruta>`. No toca mockups.json.
 * Ignora cualquier ruta con un segmento node_modules o dist.
 */
export function materializarPlantilla(archivos: ArchivoPlantilla[], datos: DatosNuevoMockup): ArchivoCambio[] {
  const { socio, empresa } = datos
  if (!SLUG.test(socio)) throw new Error(`El socio "${socio}" no es un slug válido: usa solo minúsculas, números y guiones.`)
  if (!SLUG.test(empresa)) {
    throw new Error(`La empresa "${empresa}" no es un slug válido: usa solo minúsculas, números y guiones (p. ej. veterinaria-san-roque).`)
  }
  const rubroTexto = datos.rubro.toLocaleLowerCase('es')
  const nombrePaquete = `mockup-${socio}-${empresa}`

  return archivos
    .filter((a) => !a.ruta.split('/').some((parte) => IGNORADOS.includes(parte)))
    .map(({ ruta, contenido }) => {
      const escapar = CON_MARCADORES.get(ruta)
      let texto = contenido
      if (escapar) {
        const titulo = escapar(datos.titulo)
        const rubro = escapar(rubroTexto)
        // Con función para que "$&" o "$$" del texto no se interpreten.
        texto = texto.replaceAll('__TITULO__', () => titulo).replaceAll('__RUBRO__', () => rubro)
      }
      if (CON_NOMBRE_PAQUETE.includes(ruta)) texto = ponerNombrePaquete(ruta, texto, nombrePaquete)
      return { ruta: `mockups/${socio}/${empresa}/${ruta}`, contenido: texto }
    })
}
