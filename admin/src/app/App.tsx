import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Component, lazy, Suspense, useEffect, type ReactNode } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router'
import { ErrorGitHub } from '../github/cliente.ts'
import { aplicarTema, useSesion } from '../estado/sesion.ts'
import { ZonaNotificaciones } from '../ui/avisos.tsx'
import { Boton } from '../ui/Boton.tsx'
import { Aviso, ListaCargando } from '../ui/piezas.tsx'
import { Login } from '../vistas/Login.tsx'
import { Layout } from './Layout.tsx'

const Resumen = lazy(() => import('../vistas/Resumen.tsx').then((m) => ({ default: m.Resumen })))
const Mockups = lazy(() => import('../vistas/Mockups.tsx').then((m) => ({ default: m.Mockups })))
const Despliegues = lazy(() => import('../vistas/Despliegues.tsx').then((m) => ({ default: m.Despliegues })))
const Actividad = lazy(() => import('../vistas/Actividad.tsx').then((m) => ({ default: m.Actividad })))
const Equipo = lazy(() => import('../vistas/Equipo.tsx').then((m) => ({ default: m.Equipo })))
const Perfil = lazy(() => import('../vistas/Perfil.tsx').then((m) => ({ default: m.Perfil })))

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // Un token inválido no mejora reintentando.
      retry: (fallos, error) => !(error instanceof ErrorGitHub && [401, 403, 404].includes(error.estado)) && fallos < 2,
    },
  },
})

interface EstadoLimite {
  error: Error | null
}

/**
 * Captura errores al pintar una vista. El caso típico: se publicó una versión nueva del panel mientras
 * lo tenías abierto y los archivos de la versión anterior ya no existen. Recargar lo arregla.
 */
class LimiteErrores extends Component<{ children: ReactNode }, EstadoLimite> {
  state: EstadoLimite = { error: null }

  static getDerivedStateFromError(error: Error): EstadoLimite {
    return { error }
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children
    const versionNueva = /dynamically imported module|Importing a module script failed|error loading dynamically/i.test(error.message)
    return (
      <div className="mx-auto max-w-xl p-6">
        <Aviso tipo={versionNueva ? 'info' : 'error'} titulo={versionNueva ? 'Hay una versión nueva del panel' : 'Algo falló al mostrar esta sección'}>
          <p>{versionNueva ? 'Se publicó una actualización mientras tenías el panel abierto. Recarga para usarla; no pierdes la sesión.' : error.message}</p>
          <Boton variante="primario" tamano="sm" className="mt-3" onClick={() => window.location.reload()}>
            Recargar
          </Boton>
        </Aviso>
      </div>
    )
  }
}

function Rutas() {
  const token = useSesion((s) => s.token)
  const repo = useSesion((s) => s.repo)
  if (!token || !repo) return <Login />

  return (
    <LimiteErrores>
    <Suspense fallback={<ListaCargando />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Resumen />} />
          <Route path="mockups" element={<Mockups />} />
          <Route path="despliegues" element={<Despliegues />} />
          <Route path="actividad" element={<Actividad />} />
          <Route path="equipo" element={<Equipo />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
    </LimiteErrores>
  )
}

export function App() {
  const tema = useSesion((s) => s.tema)

  useEffect(() => {
    aplicarTema(tema)
    if (tema !== 'sistema') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const alCambiar = () => aplicarTema('sistema')
    mq.addEventListener('change', alCambiar)
    return () => mq.removeEventListener('change', alCambiar)
  }, [tema])

  return (
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <Rutas />
      </HashRouter>
      <ZonaNotificaciones />
    </QueryClientProvider>
  )
}
