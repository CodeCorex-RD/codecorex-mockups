import { describe, expect, it } from 'vitest'
import type { AnotacionGitHub, Despliegue, RunGitHub } from './tipos.ts'
import { estadoDeRun, extraerFallos, flujoDeRun, formatearDuracion, normalizarRun, resumenDespliegues } from './despliegues.ts'

function run(extra: Partial<RunGitHub> = {}): RunGitHub {
  return {
    id: 1,
    name: 'Deploy a GitHub Pages',
    display_title: 'feat: nuevo mockup',
    status: 'completed',
    conclusion: 'success',
    event: 'push',
    head_branch: 'main',
    head_sha: 'abc',
    path: '.github/workflows/deploy.yml',
    run_started_at: '2026-11-28T10:00:00Z',
    created_at: '2026-11-28T09:59:50Z',
    updated_at: '2026-11-28T10:02:05.600Z',
    html_url: 'https://github.com/o/r/actions/runs/1',
    actor: { login: 'usuario1', avatar_url: 'https://avatars/u1' },
    ...extra,
  }
}

describe('flujoDeRun', () => {
  it('reconoce deploy y validar, con o sin @ref', () => {
    expect(flujoDeRun({ path: '.github/workflows/deploy.yml' })).toBe('deploy')
    expect(flujoDeRun({ path: '.github/workflows/deploy.yml@refs/heads/main' })).toBe('deploy')
    expect(flujoDeRun({ path: '.github/workflows/validate.yml' })).toBe('validar')
    expect(flujoDeRun({ path: '.github/workflows/validate.yml@refs/pull/3/merge' })).toBe('validar')
  })
  it('el resto es "otro"', () => {
    expect(flujoDeRun({ path: 'dynamic/pages/pages-build-deployment' })).toBe('otro')
    expect(flujoDeRun({ path: '.github/workflows/deploy.yaml' })).toBe('otro')
    expect(flujoDeRun({ path: 'otra/.github/workflows/deploy.yml' })).toBe('otro')
  })
})

describe('estadoDeRun', () => {
  it('traduce las conclusiones de los runs terminados', () => {
    expect(estadoDeRun('completed', 'success')).toBe('exito')
    for (const c of ['failure', 'timed_out', 'action_required', 'startup_failure']) expect(estadoDeRun('completed', c)).toBe('fallo')
    expect(estadoDeRun('completed', 'cancelled')).toBe('cancelado')
    for (const c of ['skipped', 'neutral', 'stale']) expect(estadoDeRun('completed', c)).toBe('omitido')
  })
  it('traduce los estados de los runs sin terminar', () => {
    expect(estadoDeRun('in_progress', null)).toBe('en curso')
    for (const s of ['queued', 'waiting', 'requested', 'pending']) expect(estadoDeRun(s, null)).toBe('en cola')
  })
  it('casos raros: conclusión desconocida o sin status', () => {
    expect(estadoDeRun('completed', null)).toBe('omitido')
    expect(estadoDeRun('completed', 'algo-nuevo')).toBe('omitido')
    expect(estadoDeRun(null, 'success')).toBe('exito')
    expect(estadoDeRun(null, null)).toBe('en cola')
    expect(estadoDeRun('otro', null)).toBe('en cola')
  })
})

describe('normalizarRun', () => {
  it('convierte un run terminado', () => {
    expect(normalizarRun(run())).toEqual({
      id: 1,
      flujo: 'deploy',
      titulo: 'feat: nuevo mockup',
      estado: 'exito',
      rama: 'main',
      evento: 'push',
      actor: 'usuario1',
      avatar: 'https://avatars/u1',
      inicio: new Date('2026-11-28T10:00:00Z'),
      duracionSeg: 126,
      url: 'https://github.com/o/r/actions/runs/1',
    } satisfies Despliegue)
  })
  it('usa created_at si no hay run_started_at y deja la duración en null si sigue en curso', () => {
    const d = normalizarRun(run({ run_started_at: undefined, status: 'in_progress', conclusion: null, actor: null }))
    expect(d.inicio).toEqual(new Date('2026-11-28T09:59:50Z'))
    expect(d.duracionSeg).toBeNull()
    expect(d.estado).toBe('en curso')
    expect(d.actor).toBeNull()
    expect(d.avatar).toBeNull()
    expect(normalizarRun(run({ run_started_at: null })).duracionSeg).toBe(136)
  })
  it('nunca da duraciones negativas', () => {
    expect(normalizarRun(run({ updated_at: '2026-11-28T09:00:00Z' })).duracionSeg).toBe(0)
  })
})

describe('extraerFallos', () => {
  const a = (title: string | null, message: string, annotation_level: AnotacionGitHub['annotation_level'] = 'failure'): AnotacionGitHub => ({
    path: '.github',
    annotation_level,
    title,
    message,
  })
  it('identifica mockups, el panel y el resto, sin duplicados y solo fallos', () => {
    const fallos = extraerFallos([
      a('Falló el mockup socio-1/empresa-a', 'Falta <meta name="robots" content="noindex"> en: index.html.'),
      a('Falló el mockup socio-1/empresa-a', 'Falta <meta name="robots" content="noindex"> en: index.html.'),
      a('Falló el mockup socio-2/empresa-b', '"npm run build -- --base=./" terminó con código 1.'),
      a('Falló el panel admin', 'El build no generó admin/dist/index.html.'),
      a('Falló la plantilla vite-react-ts', 'El build no generó dist/index.html.'),
      a(null, 'Process completed with exit code 1.'),
      a('Falló el mockup socio-3/empresa-c', 'aviso', 'warning'),
      a('Falló el mockup socio-3/empresa-c', 'nota', 'notice'),
    ])
    expect(fallos).toEqual([
      { objetivo: 'socio-1/empresa-a', mensaje: 'Falta <meta name="robots" content="noindex"> en: index.html.' },
      { objetivo: 'socio-2/empresa-b', mensaje: '"npm run build -- --base=./" terminó con código 1.' },
      { objetivo: 'panel admin', mensaje: 'El build no generó admin/dist/index.html.' },
      { objetivo: null, mensaje: 'El build no generó dist/index.html.' },
      { objetivo: null, mensaje: 'Process completed with exit code 1.' },
    ])
  })
  it('el mismo mensaje en objetivos distintos no es duplicado', () => {
    expect(extraerFallos([a('Falló el mockup a/b', 'x'), a('Falló el mockup a/c', 'x')])).toHaveLength(2)
  })
})

describe('resumenDespliegues', () => {
  let id = 0
  const d = (estado: Despliegue['estado'], minuto: number, flujo: Despliegue['flujo'] = 'deploy'): Despliegue => ({
    ...normalizarRun(run({ id: ++id })),
    flujo,
    estado,
    inicio: new Date(Date.UTC(2026, 10, 28, 10, minuto)),
  })

  it('sin despliegues', () => {
    expect(resumenDespliegues([])).toEqual({ ultimoDeploy: null, ultimoDeployExitoso: null, enCurso: 0, tasaExitoDeploy: null })
  })

  it('último deploy, último exitoso, en curso y tasa de éxito', () => {
    const exito = d('exito', 1)
    const enCurso = d('en curso', 5)
    const lista = [d('fallo', 2), exito, enCurso, d('en cola', 4), d('cancelado', 3), d('fallo', 6, 'validar'), d('en curso', 7, 'validar')]
    const r = resumenDespliegues(lista)
    expect(r.ultimoDeploy).toBe(enCurso)
    expect(r.ultimoDeployExitoso).toBe(exito)
    expect(r.enCurso).toBe(3)
    expect(r.tasaExitoDeploy).toBe(0.5)
  })

  it('la tasa usa solo los últimos 20 deploys terminados en éxito o fallo', () => {
    const viejos = Array.from({ length: 10 }, (_, i) => d('fallo', i))
    const nuevos = Array.from({ length: 20 }, (_, i) => d(i < 15 ? 'exito' : 'fallo', 30 + i))
    expect(resumenDespliegues([...viejos, ...nuevos, d('omitido', 59)]).tasaExitoDeploy).toBe(0.75)
    expect(resumenDespliegues([d('cancelado', 1)]).tasaExitoDeploy).toBeNull()
  })
})

describe('formatearDuracion', () => {
  it('formatea segundos, minutos y horas', () => {
    expect(formatearDuracion(null)).toBe('En curso')
    expect(formatearDuracion(0)).toBe('0 s')
    expect(formatearDuracion(45)).toBe('45 s')
    expect(formatearDuracion(59.6)).toBe('1 min 00 s')
    expect(formatearDuracion(185)).toBe('3 min 05 s')
    expect(formatearDuracion(3599)).toBe('59 min 59 s')
    expect(formatearDuracion(3600)).toBe('1 h 00 min')
    expect(formatearDuracion(3720)).toBe('1 h 02 min')
    expect(formatearDuracion(-5)).toBe('0 s')
  })
})
