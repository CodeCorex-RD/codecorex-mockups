// Servidor MSW compartido por los tests de la capa GitHub.
import { setupServer } from 'msw/node'

export const API = 'https://api.github.com'
export const REPO = { owner: 'codecorex', nombre: 'codecorex-mockups' }
export const BASE_REPO = `${API}/repos/codecorex/codecorex-mockups`

export const servidor = setupServer()

/** base64 de un texto UTF-8, como lo devuelve la API de contenidos (con salto de línea). */
export function aBase64(texto: string): string {
  const bytes = new TextEncoder().encode(texto)
  let binario = ''
  for (const b of bytes) binario += String.fromCharCode(b)
  const b64 = btoa(binario)
  return `${b64.slice(0, 20)}\n${b64.slice(20)}`
}
