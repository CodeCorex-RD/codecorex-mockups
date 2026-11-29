import { describe, expect, it } from 'vitest'
import { detectarRepo, parsearRepo, textoRepo } from './repo.ts'

describe('detectarRepo', () => {
  it('lee owner y repo de una URL de GitHub Pages', () => {
    expect(detectarRepo({ hostname: 'codecorex.github.io', pathname: '/codecorex-mockups/admin/' })).toEqual({
      owner: 'codecorex',
      nombre: 'codecorex-mockups',
    })
    expect(detectarRepo({ hostname: 'Mi-Org.GitHub.io', pathname: '/repo' })).toEqual({ owner: 'mi-org', nombre: 'repo' })
  })
  it('devuelve null fuera de GitHub Pages o sin repo en la ruta', () => {
    expect(detectarRepo({ hostname: 'localhost', pathname: '/codecorex-mockups/admin/' })).toBeNull()
    expect(detectarRepo({ hostname: 'github.io', pathname: '/x/' })).toBeNull()
    expect(detectarRepo({ hostname: 'a.b.github.io', pathname: '/x/' })).toBeNull()
    expect(detectarRepo({ hostname: 'codecorex.github.io', pathname: '/' })).toBeNull()
    expect(detectarRepo({ hostname: 'codecorex.github.io', pathname: '/mal%20nombre/' })).toBeNull()
    expect(detectarRepo({ hostname: '-mal.github.io', pathname: '/repo/' })).toBeNull()
  })
})

describe('parsearRepo', () => {
  it('acepta "owner/repo" con espacios alrededor', () => {
    expect(parsearRepo('  codecorex/codecorex-mockups  ')).toEqual({ owner: 'codecorex', nombre: 'codecorex-mockups' })
    expect(parsearRepo('Org-1/mi.repo_2')).toEqual({ owner: 'Org-1', nombre: 'mi.repo_2' })
  })
  it('acepta URLs de github.com, con .git o subrutas', () => {
    const esperado = { owner: 'codecorex', nombre: 'codecorex-mockups' }
    expect(parsearRepo('https://github.com/codecorex/codecorex-mockups')).toEqual(esperado)
    expect(parsearRepo('https://github.com/codecorex/codecorex-mockups.git')).toEqual(esperado)
    expect(parsearRepo('https://github.com/codecorex/codecorex-mockups/')).toEqual(esperado)
    expect(parsearRepo('https://www.github.com/codecorex/codecorex-mockups/pulls?q=1')).toEqual(esperado)
    expect(parsearRepo('http://github.com/codecorex/codecorex-mockups#readme')).toEqual(esperado)
    expect(parsearRepo('github.com/codecorex/codecorex-mockups')).toEqual(esperado)
  })
  it('rechaza textos que no son un repo', () => {
    for (const mal of ['', 'codecorex', 'a/b/c', '-a/b', 'a/b c', 'a/b$', 'a/..', 'a/.', 'https://gitlab.com/a/b', 'https://github.com/a', 'a b/c']) {
      expect(parsearRepo(mal), mal).toBeNull()
    }
  })
})

describe('textoRepo', () => {
  it('devuelve "owner/repo"', () => {
    expect(textoRepo({ owner: 'codecorex', nombre: 'codecorex-mockups' })).toBe('codecorex/codecorex-mockups')
  })
})
