import { describe, expect, it } from 'vitest'
import type { CommitGitHub, EventoActividad, PullGitHub } from './tipos.ts'
import { eventosDeCommits, eventosDePulls, filtrarActividad, fusionarActividad, mockupsMencionados } from './actividad.ts'

const IDS = ['socio-1/empresa-a', 'socio-1/empresa-a-v2', 'socio-2/empresa-b', 'socio-10/empresa-a']

describe('mockupsMencionados', () => {
  it('encuentra ids en ramas, también con sufijos', () => {
    expect(mockupsMencionados('mockup/socio-1/empresa-a', IDS)).toEqual(['socio-1/empresa-a'])
    expect(mockupsMencionados('mockup/socio-1/empresa-a-panel-1732800000', IDS)).toEqual(['socio-1/empresa-a'])
    expect(mockupsMencionados('mockup/socio-2/empresa-b-v2', IDS)).toEqual(['socio-2/empresa-b'])
  })
  it('si un id más largo también es conocido, gana el más largo', () => {
    expect(mockupsMencionados('mockup/socio-1/empresa-a-v2', IDS)).toEqual(['socio-1/empresa-a-v2'])
  })
  it('no cuenta coincidencias parciales', () => {
    expect(mockupsMencionados('socio-1/empresa-ab', IDS)).toEqual([])
    expect(mockupsMencionados('mi-socio-1/empresa-a', IDS)).toEqual([])
    expect(mockupsMencionados('xsocio-1/empresa-a', IDS)).toEqual([])
    expect(mockupsMencionados('socio-11/empresa-a', IDS)).toEqual([])
    expect(mockupsMencionados('feat(socio-1): mockup de empresa-a', IDS)).toEqual([])
  })
  it('acepta signos de puntuación alrededor y devuelve sin duplicados en orden de aparición', () => {
    expect(
      mockupsMencionados('feat: socio-2/empresa-b y (socio-1/empresa-a), otra vez socio-2/empresa-b. Y mockups/socio-10/empresa-a/', IDS),
    ).toEqual(['socio-2/empresa-b', 'socio-1/empresa-a', 'socio-10/empresa-a'])
  })
  it('no distingue mayúsculas en el texto', () => {
    expect(mockupsMencionados('Mockup/Socio-1/Empresa-A', IDS)).toEqual(['socio-1/empresa-a'])
  })
  it('sin ids conocidos o sin texto no hay menciones', () => {
    expect(mockupsMencionados('socio-1/empresa-a', [])).toEqual([])
    expect(mockupsMencionados('', IDS)).toEqual([])
    expect(mockupsMencionados('socio-1/empresa-a', ['', 'socio-1/empresa-a'])).toEqual(['socio-1/empresa-a'])
  })
})

const commit = (sha: string, message: string, extra: Partial<CommitGitHub> = {}): CommitGitHub => ({
  sha,
  html_url: `https://github.com/o/r/commit/${sha}`,
  commit: { message, author: { name: 'Uno', date: '2026-11-28T10:00:00Z' } },
  author: { login: 'usuario1', avatar_url: 'https://avatars/u1' },
  ...extra,
})

describe('eventosDeCommits', () => {
  it('convierte commits en eventos', () => {
    const [e] = eventosDeCommits([commit('abc', 'feat(socio-1): mockup socio-1/empresa-a\n\nDetalle de socio-2/empresa-b')], IDS)
    expect(e).toEqual({
      id: 'commit:abc',
      tipo: 'commit',
      fecha: new Date('2026-11-28T10:00:00Z'),
      usuario: 'usuario1',
      avatar: 'https://avatars/u1',
      titulo: 'feat(socio-1): mockup socio-1/empresa-a',
      url: 'https://github.com/o/r/commit/abc',
      mockups: ['socio-1/empresa-a', 'socio-2/empresa-b'],
    } satisfies EventoActividad)
  })
  it('el título es la primera línea también con saltos CRLF', () => {
    expect(eventosDeCommits([commit('crlf', 'fix: algo\r\n\r\ncuerpo')], IDS)[0]?.titulo).toBe('fix: algo')
  })
  it('sin autor de GitHub ni fecha', () => {
    const [e] = eventosDeCommits([commit('def', 'chore: x', { author: null, commit: { message: 'chore: x', author: null } })], IDS)
    expect(e?.usuario).toBeNull()
    expect(e?.avatar).toBeNull()
    expect(e?.fecha.getTime()).toBe(0)
  })
})

const pull = (number: number, extra: Partial<PullGitHub> = {}): PullGitHub => ({
  number,
  title: `PR ${number}`,
  state: 'open',
  merged_at: null,
  created_at: '2026-11-27T10:00:00Z',
  closed_at: null,
  html_url: `https://github.com/o/r/pull/${number}`,
  user: { login: 'usuario2', avatar_url: 'https://avatars/u2' },
  head: { ref: 'mockup/socio-2/empresa-b' },
  ...extra,
})

describe('eventosDePulls', () => {
  it('abierto, mergeado y cerrado sin merge', () => {
    const [abierto, mergeado, cerrado] = eventosDePulls(
      [
        pull(1, { title: 'Arregla socio-1/empresa-a' }),
        pull(2, { state: 'closed', merged_at: '2026-11-28T08:00:00Z', closed_at: '2026-11-28T08:00:00Z' }),
        pull(3, { state: 'closed', closed_at: '2026-11-28T09:00:00Z', user: null, head: { ref: 'fix/otra-cosa' } }),
      ],
      IDS,
    )
    expect(abierto).toEqual({
      id: 'pr:1',
      tipo: 'pr-abierto',
      fecha: new Date('2026-11-27T10:00:00Z'),
      usuario: 'usuario2',
      avatar: 'https://avatars/u2',
      titulo: 'Arregla socio-1/empresa-a',
      url: 'https://github.com/o/r/pull/1',
      mockups: ['socio-2/empresa-b', 'socio-1/empresa-a'],
    } satisfies EventoActividad)
    expect(mergeado).toMatchObject({ id: 'pr:2', tipo: 'pr-mergeado', fecha: new Date('2026-11-28T08:00:00Z') })
    expect(cerrado).toMatchObject({ id: 'pr:3', tipo: 'pr-cerrado', fecha: new Date('2026-11-28T09:00:00Z'), usuario: null, avatar: null, mockups: [] })
  })
  it('cerrado sin closed_at usa created_at', () => {
    const [e] = eventosDePulls([pull(4, { state: 'closed' })], IDS)
    expect(e?.fecha).toEqual(new Date('2026-11-27T10:00:00Z'))
  })
})

const ev = (id: string, fecha: string, extra: Partial<EventoActividad> = {}): EventoActividad => ({
  id,
  tipo: 'commit',
  fecha: new Date(fecha),
  usuario: 'usuario1',
  avatar: null,
  titulo: id,
  url: '',
  mockups: [],
  ...extra,
})

describe('fusionarActividad', () => {
  it('une listas sin duplicados por id y ordena por fecha descendente', () => {
    const a = [ev('commit:1', '2026-11-28T10:00:00Z'), ev('pr:1', '2026-11-26T10:00:00Z')]
    const b = [ev('commit:1', '2026-11-28T10:00:00Z', { titulo: 'repetido' }), ev('commit:2', '2026-11-27T10:00:00Z')]
    const r = fusionarActividad(a, b, [])
    expect(r.map((e) => e.id)).toEqual(['commit:1', 'commit:2', 'pr:1'])
    expect(r[0]?.titulo).toBe('commit:1')
    expect(fusionarActividad()).toEqual([])
  })
})

describe('filtrarActividad', () => {
  const eventos = [
    ev('commit:1', '2026-11-28T10:00:00Z', { usuario: 'Usuario1', mockups: ['socio-1/empresa-a'] }),
    ev('pr:1', '2026-11-28T09:00:00Z', { tipo: 'pr-abierto', usuario: 'usuario2', mockups: ['socio-10/empresa-a', 'socio-2/empresa-b'] }),
    ev('pr:2', '2026-11-28T08:00:00Z', { tipo: 'pr-mergeado', usuario: null }),
  ]
  const ids = (r: EventoActividad[]): string[] => r.map((e) => e.id)

  it('sin filtro devuelve todo', () => {
    expect(ids(filtrarActividad(eventos, {}))).toEqual(['commit:1', 'pr:1', 'pr:2'])
    expect(ids(filtrarActividad(eventos, { usuario: '', socio: '', tipos: [] }))).toEqual(['commit:1', 'pr:1', 'pr:2'])
  })
  it('por usuario sin distinguir mayúsculas (admite @)', () => {
    expect(ids(filtrarActividad(eventos, { usuario: 'USUARIO1' }))).toEqual(['commit:1'])
    expect(ids(filtrarActividad(eventos, { usuario: '@usuario2' }))).toEqual(['pr:1'])
  })
  it('por socio: algún mockup de su carpeta (socio-1 no incluye socio-10)', () => {
    expect(ids(filtrarActividad(eventos, { socio: 'socio-1' }))).toEqual(['commit:1'])
    expect(ids(filtrarActividad(eventos, { socio: 'socio-2' }))).toEqual(['pr:1'])
  })
  it('por tipos y combinando filtros', () => {
    expect(ids(filtrarActividad(eventos, { tipos: ['pr-abierto', 'pr-mergeado'] }))).toEqual(['pr:1', 'pr:2'])
    expect(ids(filtrarActividad(eventos, { tipos: ['commit'], usuario: 'usuario2' }))).toEqual([])
  })
})
