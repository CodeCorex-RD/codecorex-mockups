// Borrador de cambios sobre los mockups. Guarda operaciones, no el mockups.json resultante:
// al enviar se reaplican sobre la versión más reciente de main para no pisar cambios ajenos.
import { create } from 'zustand'
import { agregarMockup, actualizarMockup, eliminarMockup, idMockup } from '../lib/manifiesto.ts'
import type { DatosNuevoMockup, Estado, IdMockup, Mockup } from '../lib/tipos.ts'

export type Operacion =
  | { tipo: 'agregar'; datos: DatosNuevoMockup; estado?: Estado }
  | { tipo: 'actualizar'; id: IdMockup; cambios: Partial<Pick<Mockup, 'titulo' | 'rubro' | 'estado'>> }
  | { tipo: 'eliminar'; id: IdMockup }

const idDe = (op: Operacion) => (op.tipo === 'agregar' ? idMockup(op.datos) : idMockup(op.id))

/** Aplica las operaciones en orden. Lanza con un mensaje claro si alguna ya no encaja (p. ej. otro la borró). */
export function aplicarOperaciones(base: Mockup[], ops: Operacion[]): Mockup[] {
  return ops.reduce((ms, op) => {
    switch (op.tipo) {
      case 'agregar':
        return agregarMockup(ms, { ...op.datos, estado: op.estado })
      case 'actualizar':
        return actualizarMockup(ms, op.id, op.cambios)
      case 'eliminar':
        return eliminarMockup(ms, op.id)
    }
  }, base)
}

export function describirOperacion(op: Operacion): string {
  const id = idDe(op)
  switch (op.tipo) {
    case 'agregar':
      return `Nuevo mockup ${id} (${op.datos.tipo === 'vite' ? 'Vite + React' : 'HTML'}): "${op.datos.titulo}"`
    case 'eliminar':
      return `Eliminar ${id} y su carpeta`
    case 'actualizar': {
      const partes = Object.entries(op.cambios).map(([campo, valor]) => `${campo} → "${valor}"`)
      return `Editar ${id}: ${partes.join(', ')}`
    }
  }
}

interface EstadoBorrador {
  ops: Operacion[]
  agregar: (datos: DatosNuevoMockup) => void
  actualizar: (id: IdMockup, cambios: Partial<Pick<Mockup, 'titulo' | 'rubro' | 'estado'>>) => void
  eliminar: (id: IdMockup) => void
  quitar: (indice: number) => void
  descartar: () => void
}

export const useBorrador = create<EstadoBorrador>((set) => ({
  ops: [],
  agregar: (datos) => set((s) => ({ ops: [...s.ops, { tipo: 'agregar', datos }] })),
  actualizar: (id, cambios) =>
    set((s) => {
      const clave = idMockup(id)
      // Editar algo creado en este mismo borrador: se fusiona en el alta.
      const alta = s.ops.findIndex((op) => op.tipo === 'agregar' && idDe(op) === clave)
      if (alta >= 0) {
        const op = s.ops[alta]
        if (op?.tipo !== 'agregar') return s
        const { estado, ...resto } = cambios
        const fusion: Operacion = { ...op, datos: { ...op.datos, ...resto }, estado: estado ?? op.estado }
        return { ops: s.ops.map((o, i) => (i === alta ? fusion : o)) }
      }
      // Dos ediciones del mismo mockup se juntan en una.
      const previa = s.ops.findIndex((op) => op.tipo === 'actualizar' && idDe(op) === clave)
      if (previa >= 0) {
        const op = s.ops[previa]
        if (op?.tipo !== 'actualizar') return s
        return { ops: s.ops.map((o, i) => (i === previa ? { ...op, cambios: { ...op.cambios, ...cambios } } : o)) }
      }
      return { ops: [...s.ops, { tipo: 'actualizar', id, cambios }] }
    }),
  eliminar: (id) =>
    set((s) => {
      const clave = idMockup(id)
      // Borrar algo creado en este borrador: simplemente se olvida el alta.
      if (s.ops.some((op) => op.tipo === 'agregar' && idDe(op) === clave)) {
        return { ops: s.ops.filter((op) => idDe(op) !== clave) }
      }
      return { ops: [...s.ops.filter((op) => idDe(op) !== clave), { tipo: 'eliminar', id }] }
    }),
  quitar: (indice) => set((s) => ({ ops: s.ops.filter((_, i) => i !== indice) })),
  descartar: () => set({ ops: [] }),
}))

/** Ids "socio/empresa" afectados por el borrador. */
export const idsAfectados = (ops: Operacion[]) => [...new Set(ops.map(idDe))]
