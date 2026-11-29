import { describe, expect, it } from 'vitest'
import { fechaHora, haceCuanto } from './fechas.ts'

const AHORA = new Date('2026-11-28T12:00:00Z')
const hace = (seg: number): Date => new Date(AHORA.getTime() - seg * 1000)

describe('haceCuanto', () => {
  it('menos de 45 segundos es "ahora mismo"', () => {
    expect(haceCuanto(hace(0), AHORA)).toBe('ahora mismo')
    expect(haceCuanto(hace(44), AHORA)).toBe('ahora mismo')
    expect(haceCuanto(hace(-30), AHORA)).toBe('ahora mismo')
  })
  it('minutos, horas, días, meses y años', () => {
    expect(haceCuanto(hace(45), AHORA)).toBe('hace 1 minuto')
    expect(haceCuanto(hace(5 * 60), AHORA)).toBe('hace 5 minutos')
    expect(haceCuanto(hace(2 * 3600), AHORA)).toBe('hace 2 horas')
    expect(haceCuanto(hace(26 * 3600), AHORA)).toBe('ayer')
    expect(haceCuanto(hace(3 * 86400), AHORA)).toBe('hace 3 días')
    expect(haceCuanto(hace(60 * 86400), AHORA)).toBe('hace 2 meses')
    expect(haceCuanto(hace(800 * 86400), AHORA)).toBe('hace 2 años')
  })
  it('fechas futuras', () => {
    expect(haceCuanto(hace(-10 * 60), AHORA)).toBe('dentro de 10 minutos')
  })
  it('por defecto compara con la hora actual', () => {
    expect(haceCuanto(new Date())).toBe('ahora mismo')
  })
})

describe('fechaHora', () => {
  it('usa el formato medio en español', () => {
    const fecha = new Date(2026, 10, 28, 9, 5)
    expect(fechaHora(fecha)).toBe(new Intl.DateTimeFormat('es', { dateStyle: 'medium', timeStyle: 'short' }).format(fecha))
    expect(fechaHora(fecha)).toMatch(/28 nov 2026.*9:05/)
  })
})
