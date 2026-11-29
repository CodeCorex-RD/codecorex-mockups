// Convierte el borrador (o un cambio de equipo) en un PR.
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { leerJson, leerPlantilla, listarArchivos } from '../github/api.ts'
import type { ClienteGitHub } from '../github/cliente.ts'
import { crearPRConCambios, nombreRama, type ResultadoPR } from '../github/crearPR.ts'
import { aplicarOperaciones, describirOperacion, idsAfectados, type Operacion } from '../estado/borrador.ts'
import { generarCodeowners } from '../lib/equipo.ts'
import { materializarPlantilla, TIPOS_PLANTILLA } from '../lib/plantilla.ts'
import { serializarJson } from '../lib/validacion.ts'
import type { ArchivoCambio, Miembro, Mockup, RepoRef } from '../lib/tipos.ts'
import { useConexion, useRepo, useUsuario } from './consultas.ts'

const PIE = (login: string) => `\n\n---\nCreado desde el panel de administración por @${login}.`

export interface PlanPR {
  titulo: string
  cuerpo: string
  prefijoRama: string
  cambios: ArchivoCambio[]
}

/** Arma el PR de un borrador de mockups contra el estado actual de `base`. */
export async function planDeBorrador(
  c: ClienteGitHub,
  repo: RepoRef,
  base: string,
  ops: Operacion[],
  login: string,
): Promise<PlanPR> {
  const actual = await leerJson<Mockup[]>(c, repo, 'mockups.json', base)
  const nuevo = aplicarOperaciones(actual, ops)
  const cambios: ArchivoCambio[] = [{ ruta: 'mockups.json', contenido: serializarJson(nuevo) }]

  for (const op of ops) {
    if (op.tipo === 'agregar') {
      const archivos = await leerPlantilla(c, repo, TIPOS_PLANTILLA[op.datos.tipo].dir, base)
      cambios.push(...materializarPlantilla(archivos, op.datos))
    }
    if (op.tipo === 'eliminar') {
      const rutas = await listarArchivos(c, repo, `mockups/${op.id.socio}/${op.id.empresa}/`, base)
      cambios.push(...rutas.map((ruta) => ({ ruta, contenido: null })))
    }
  }

  const ids = idsAfectados(ops)
  const socios = [...new Set(ids.map((id) => id.split('/')[0]))]
  const ambito = socios.length === 1 ? socios[0] : 'panel'
  const unico = ops.length === 1 ? ops[0] : undefined
  let titulo: string
  if (unico?.tipo === 'agregar') titulo = `feat(${ambito}): nuevo mockup ${unico.datos.empresa}`
  else if (unico?.tipo === 'eliminar') titulo = `chore(${ambito}): eliminar mockup ${unico.id.empresa}`
  else if (unico?.tipo === 'actualizar' && unico.cambios.estado && Object.keys(unico.cambios).length === 1)
    titulo = `chore(${ambito}): ${unico.id.empresa} pasa a "${unico.cambios.estado}"`
  else if (unico?.tipo === 'actualizar') titulo = `chore(${ambito}): editar mockup ${unico.id.empresa}`
  else titulo = `chore(${ambito}): ${ops.length} cambios en mockups`

  return {
    titulo,
    cuerpo: `## Cambios\n\n${ops.map((op) => `- ${describirOperacion(op)}`).join('\n')}${PIE(login)}`,
    prefijoRama: ids.length === 1 ? `mockup/${ids[0]}` : `panel/${login}`,
    cambios,
  }
}

export interface ContextoEnvio {
  base: string
  login: string
  cliente: ClienteGitHub
  repo: RepoRef
}

/**
 * Relee equipo.json de la rama base y le aplica `transformar` antes de armar el PR,
 * para no pisar cambios que otro admin haya mergeado mientras tenías el panel abierto.
 */
export async function planDeEquipoActual(
  ctx: ContextoEnvio,
  transformar: (equipo: Miembro[]) => Miembro[],
  descripcion: string,
): Promise<PlanPR> {
  const actual = await leerJson<Miembro[]>(ctx.cliente, ctx.repo, 'equipo.json', ctx.base)
  return planDeEquipo(actual, transformar(actual), descripcion, ctx.login)
}

/** Arma el PR de un cambio de equipo.json (+ CODEOWNERS + carpetas de socio nuevas). */
export function planDeEquipo(antes: Miembro[], despues: Miembro[], descripcion: string, login: string): PlanPR {
  const cambios: ArchivoCambio[] = [
    { ruta: 'equipo.json', contenido: serializarJson(despues) },
    { ruta: '.github/CODEOWNERS', contenido: generarCodeowners(despues) },
  ]
  const sociosAntes = new Set(antes.map((m) => m.socio))
  for (const m of despues) {
    if (!sociosAntes.has(m.socio)) cambios.push({ ruta: `mockups/${m.socio}/.gitkeep`, contenido: '' })
  }
  return {
    titulo: `chore(equipo): ${descripcion}`,
    cuerpo: `## Cambios\n\n- ${descripcion}${PIE(login)}`,
    prefijoRama: `equipo/${login}`,
    cambios,
  }
}

/** Mutación genérica: recibe una función que arma el plan y abre el PR en la rama por defecto. */
export function useEnviarPR() {
  const { cliente, repo, clave } = useConexion()
  const info = useRepo()
  const usuario = useUsuario()
  const qc = useQueryClient()

  return useMutation<ResultadoPR, Error, (ctx: ContextoEnvio) => Promise<PlanPR> | PlanPR>({
    mutationFn: async (armar) => {
      const base = info.data?.default_branch
      const login = usuario.data?.login
      if (!base || !login) throw new Error('Todavía estoy cargando el repo. Espera un segundo y vuelve a intentarlo.')
      const plan = await armar({ base, login, cliente, repo })
      return crearPRConCambios(cliente, repo, {
        base,
        rama: nombreRama(plan.prefijoRama),
        titulo: plan.titulo,
        cuerpo: plan.cuerpo,
        cambios: plan.cambios,
      })
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['pulls', clave] })
      void qc.invalidateQueries({ queryKey: ['commits', clave] })
      void qc.invalidateQueries({ queryKey: ['runs', clave] })
    },
  })
}
