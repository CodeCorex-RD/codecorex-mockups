// Lógica de mockups.json. Reglas iguales a scripts/validate-manifest.mjs (forma de cada registro).
import type { Estado, IdMockup, Miembro, Mockup, ProgresoSocio } from './tipos.ts'
import { ESTADOS, META_POR_SOCIO, SLUG, compararEs, esTextoNoVacio, opciones } from './validacion.ts'

export interface DatosMockup {
  socio: string
  empresa: string
  rubro: string
  titulo: string
  estado?: Estado
}

export interface ResumenMockups {
  total: number
  listos: number
  enProgreso: number
  empresas: number
  empresasConVariasVersiones: number
}

export const idMockup = (m: IdMockup): string => `${m.socio}/${m.empresa}`

const esMismo = (a: IdMockup, b: IdMockup): boolean => a.socio === b.socio && a.empresa === b.empresa

/** Nuevo array ordenado por socio y luego por empresa. */
export function ordenarMockups(ms: Mockup[]): Mockup[] {
  return [...ms].sort((a, b) => compararEs(a.socio, b.socio) || compararEs(a.empresa, b.empresa))
}

const CAMPOS = ['socio', 'empresa', 'rubro', 'titulo', 'ruta', 'estado'] as const satisfies readonly (keyof Mockup)[]

const NOMBRES_CAMPO: Record<keyof Mockup, string> = {
  socio: 'socio',
  empresa: 'empresa',
  rubro: 'rubro',
  titulo: 'título',
  ruta: 'ruta',
  estado: 'estado',
}

/** Errores de un registro; vacío si es válido. */
export function validarMockup(m: Mockup): string[] {
  const errores: string[] = []
  for (const campo of CAMPOS) {
    if (!esTextoNoVacio(m[campo])) errores.push(`El campo ${NOMBRES_CAMPO[campo]} está vacío: rellénalo.`)
  }
  const { socio, empresa, ruta, estado } = m
  if (esTextoNoVacio(socio) && !SLUG.test(socio)) {
    errores.push(`El socio "${socio}" no es un slug válido: usa solo minúsculas, números y guiones.`)
  }
  if (esTextoNoVacio(empresa) && !SLUG.test(empresa)) {
    errores.push(`La empresa "${empresa}" no es un slug válido: usa solo minúsculas, números y guiones (p. ej. veterinaria-san-roque).`)
  }
  if (esTextoNoVacio(estado) && !ESTADOS.includes(estado)) {
    errores.push(`El estado "${estado}" no es válido. Usa ${opciones(ESTADOS)}.`)
  }
  const rutaEsperada = `${socio}/${empresa}/`
  if (esTextoNoVacio(ruta) && ruta !== rutaEsperada) {
    errores.push(`La ruta "${ruta}" debería ser "${rutaEsperada}".`)
  }
  return errores
}

function comprobar(m: Mockup): void {
  const errores = validarMockup(m)
  if (errores.length) throw new Error(errores.join('\n'))
}

function buscar(ms: Mockup[], id: IdMockup): { i: number; actual: Mockup } {
  const i = ms.findIndex((m) => esMismo(m, id))
  const actual = ms[i]
  if (actual === undefined) throw new Error(`No existe el mockup ${idMockup(id)} en mockups.json. Recarga el panel por si otra persona lo cambió.`)
  return { i, actual }
}

/** Añade un registro (ruta calculada, estado "en progreso" por defecto) y devuelve la lista ordenada. */
export function agregarMockup(ms: Mockup[], datos: DatosMockup): Mockup[] {
  const nuevo: Mockup = {
    socio: datos.socio,
    empresa: datos.empresa,
    rubro: datos.rubro.trim(),
    titulo: datos.titulo.trim(),
    ruta: `${datos.socio}/${datos.empresa}/`,
    estado: datos.estado ?? 'en progreso',
  }
  if (ms.some((m) => esMismo(m, nuevo))) {
    throw new Error(`Ya existe el mockup ${idMockup(nuevo)}. Elige otro nombre de empresa (p. ej. ${nuevo.empresa}-v2).`)
  }
  comprobar(nuevo)
  return ordenarMockups([...ms, nuevo])
}

export function actualizarMockup(
  ms: Mockup[],
  id: IdMockup,
  cambios: Partial<Pick<Mockup, 'titulo' | 'rubro' | 'estado'>>,
): Mockup[] {
  const { i, actual } = buscar(ms, id)
  const nuevo: Mockup = {
    ...actual,
    ...(cambios.titulo !== undefined && { titulo: cambios.titulo.trim() }),
    ...(cambios.rubro !== undefined && { rubro: cambios.rubro.trim() }),
    ...(cambios.estado !== undefined && { estado: cambios.estado }),
  }
  comprobar(nuevo)
  return ms.map((m, j) => (j === i ? nuevo : m))
}

export function eliminarMockup(ms: Mockup[], id: IdMockup): Mockup[] {
  const { i } = buscar(ms, id)
  return ms.filter((_, j) => j !== i)
}

/** Rubro que ya usa otra versión de la empresa (para reutilizarlo al crear una nueva). */
export function rubroDeEmpresa(ms: Mockup[], empresa: string): string | undefined {
  return ms.find((m) => m.empresa === empresa)?.rubro
}

export function versionesDeEmpresa(ms: Mockup[], empresa: string): Mockup[] {
  return ordenarMockups(ms.filter((m) => m.empresa === empresa))
}

function contar(ms: Mockup[]): Pick<ProgresoSocio, 'total' | 'listos' | 'enProgreso'> {
  const listos = ms.filter((m) => m.estado === 'listo').length
  return { total: ms.length, listos, enProgreso: ms.length - listos }
}

/**
 * Progreso de cada socio: primero los miembros activos, luego los inactivos (ambos por socio) y al
 * final los socios que aparecen en mockups.json sin miembro en equipo.json.
 */
export function progresoPorSocio(ms: Mockup[], equipo: Miembro[]): ProgresoSocio[] {
  const porSocio = (a: Miembro, b: Miembro): number => compararEs(a.socio, b.socio)
  const miembros = [...equipo.filter((m) => m.activo).sort(porSocio), ...equipo.filter((m) => !m.activo).sort(porSocio)]
  const conMiembro = new Set(equipo.map((m) => m.socio))
  const huerfanos = [...new Set(ms.map((m) => m.socio))].filter((s) => !conMiembro.has(s)).sort(compararEs)

  const entrada = (socio: string, miembro: Miembro | null): ProgresoSocio => ({
    socio,
    miembro,
    ...contar(ms.filter((m) => m.socio === socio)),
    meta: META_POR_SOCIO,
  })
  return [...miembros.map((m) => entrada(m.socio, m)), ...huerfanos.map((s) => entrada(s, null))]
}

export function resumenMockups(ms: Mockup[]): ResumenMockups {
  const versiones = new Map<string, number>()
  for (const m of ms) versiones.set(m.empresa, (versiones.get(m.empresa) ?? 0) + 1)
  return {
    ...contar(ms),
    empresas: versiones.size,
    empresasConVariasVersiones: [...versiones.values()].filter((n) => n > 1).length,
  }
}
