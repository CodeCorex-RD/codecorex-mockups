// Utilidades para los tests de las vistas (no se importan desde el código de la app).
import { QueryClient, QueryClientProvider, type UseQueryResult } from '@tanstack/react-query'
import { render, type RenderResult } from '@testing-library/react'
import type { ReactNode } from 'react'
import { MemoryRouter } from 'react-router'
import { vi } from 'vitest'
import type { Miembro, RepoRef } from '../../lib/tipos.ts'

export const REPO_PRUEBA: RepoRef = { owner: 'CodeCorex', nombre: 'codecorex-mockups' }

export const ADMIN: Miembro = { usuario: 'ana', nombre: 'Ana', socio: 'socio-1', rol: 'admin', activo: true }
export const SOCIO: Miembro = { usuario: 'beto', nombre: 'Beto', socio: 'socio-2', rol: 'socio', activo: true }

interface OpcionesConsulta {
  error?: Error | null
  isPending?: boolean
}

/** Resultado de useQuery con solo los campos que leen las vistas. */
export function consulta<T>(data: T | undefined, { error = null, isPending = data === undefined && error === null }: OpcionesConsulta = {}): UseQueryResult<T, Error> {
  const parcial = { data, error, isPending, isError: error !== null, isSuccess: data !== undefined, refetch: vi.fn() }
  // @ts-expect-error -- las vistas solo usan data, error, isPending y refetch; el resto de UseQueryResult no hace falta en los tests.
  const resultado: UseQueryResult<T, Error> = parcial
  return resultado
}

export function renderizar(ui: ReactNode, ruta = '/'): RenderResult {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } })
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={[ruta]}>{ui}</MemoryRouter>
    </QueryClientProvider>,
  )
}
