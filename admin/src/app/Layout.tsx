import { History, LayoutDashboard, LayoutGrid, LogOut, Menu, Monitor, Moon, Rocket, Sun, UserRound, Users, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import { useDespliegues, useRepo, useYo } from '../datos/consultas.ts'
import { useBorrador } from '../estado/borrador.ts'
import { useSesion, type Tema } from '../estado/sesion.ts'
import { cn } from '../lib/cn.ts'
import { textoRepo } from '../lib/repo.ts'
import { Avatar, Insignia } from '../ui/piezas.tsx'
import { BandejaBorrador } from './BandejaBorrador.tsx'

interface ItemNav {
  a: string
  texto: string
  icono: ReactNode
  fin?: boolean
}

const NAV: ItemNav[] = [
  { a: '/', texto: 'Resumen', icono: <LayoutDashboard className="size-4" />, fin: true },
  { a: '/mockups', texto: 'Mockups', icono: <LayoutGrid className="size-4" /> },
  { a: '/despliegues', texto: 'Despliegues', icono: <Rocket className="size-4" /> },
  { a: '/actividad', texto: 'Actividad', icono: <History className="size-4" /> },
  { a: '/equipo', texto: 'Equipo', icono: <Users className="size-4" /> },
  { a: '/perfil', texto: 'Mi perfil', icono: <UserRound className="size-4" /> },
]

const TEMAS: Array<{ valor: Tema; texto: string; icono: ReactNode }> = [
  { valor: 'claro', texto: 'Claro', icono: <Sun className="size-4" /> },
  { valor: 'oscuro', texto: 'Oscuro', icono: <Moon className="size-4" /> },
  { valor: 'sistema', texto: 'Sistema', icono: <Monitor className="size-4" /> },
]

function SelectorTema() {
  const { tema, cambiarTema } = useSesion()
  return (
    <div role="radiogroup" aria-label="Tema" className="flex rounded-lg border border-linea p-0.5">
      {TEMAS.map((t) => (
        <button
          key={t.valor}
          type="button"
          role="radio"
          aria-checked={tema === t.valor}
          title={t.texto}
          onClick={() => cambiarTema(t.valor)}
          className={cn('flex flex-1 items-center justify-center rounded-md py-1.5 text-tenue hover:text-tinta', tema === t.valor && 'bg-superficie-2 text-tinta')}
        >
          {t.icono}
          <span className="sr-only">{t.texto}</span>
        </button>
      ))}
    </div>
  )
}

function Lateral({ alNavegar }: { alNavegar?: () => void }) {
  const { repo, cerrar } = useSesion()
  const { yo, login } = useYo()
  const despliegues = useDespliegues()
  const pendientes = useBorrador((s) => s.ops.length)
  const enCurso = despliegues.data?.filter((d) => d.estado === 'en curso' || d.estado === 'en cola').length ?? 0

  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <div className="px-2">
        <p className="text-base font-semibold">Codecorex</p>
        <p className="truncate text-xs text-tenue">{repo ? textoRepo(repo) : ''}</p>
      </div>

      <nav aria-label="Principal" className="flex flex-col gap-0.5">
        {NAV.map((item) => (
          <NavLink
            key={item.a}
            to={item.a}
            end={item.fin}
            onClick={alNavegar}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-tenue transition-colors hover:bg-superficie-2 hover:text-tinta',
                isActive && 'bg-acento-suave font-medium text-acento hover:bg-acento-suave hover:text-acento',
              )
            }
          >
            {item.icono}
            <span className="flex-1">{item.texto}</span>
            {item.a === '/mockups' && pendientes > 0 && <Insignia tono="aviso">{pendientes}</Insignia>}
            {item.a === '/despliegues' && enCurso > 0 && <Insignia tono="acento">{enCurso}</Insignia>}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-3">
        <SelectorTema />
        <div className="flex items-center gap-2.5 rounded-lg border border-linea p-2.5">
          <Avatar login={login} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{yo?.nombre ?? login ?? '…'}</p>
            <p className="truncate text-xs text-tenue">{yo ? (yo.rol === 'admin' ? 'Admin' : 'Socio') + ` · ${yo.socio}` : 'Sin rol en equipo.json'}</p>
          </div>
          <button type="button" onClick={cerrar} className="rounded-md p-1.5 text-tenue hover:bg-superficie-2 hover:text-tinta" title="Cerrar sesión">
            <LogOut className="size-4" />
            <span className="sr-only">Cerrar sesión</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export function Layout() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const { pathname } = useLocation()
  const repo = useRepo()

  useEffect(() => setMenuAbierto(false), [pathname])

  return (
    <div className="min-h-dvh lg:flex">
      {/* Escritorio */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 border-r border-linea bg-superficie lg:block">
        <Lateral />
      </aside>

      {/* Móvil */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-linea bg-superficie px-4 py-2.5 lg:hidden">
        <p className="font-semibold">Codecorex</p>
        <button type="button" onClick={() => setMenuAbierto(true)} className="rounded-md p-2 hover:bg-superficie-2" aria-label="Abrir menú" aria-expanded={menuAbierto}>
          <Menu className="size-5" />
        </button>
      </div>
      {menuAbierto && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" className="absolute inset-0 bg-tinta/40" aria-label="Cerrar menú" onClick={() => setMenuAbierto(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-full border-r border-linea bg-superficie shadow-xl">
            <button type="button" onClick={() => setMenuAbierto(false)} className="absolute top-3 right-3 rounded-md p-2 hover:bg-superficie-2" aria-label="Cerrar menú">
              <X className="size-5" />
            </button>
            <Lateral alNavegar={() => setMenuAbierto(false)} />
          </aside>
        </div>
      )}

      <main className="min-w-0 flex-1 px-4 pt-6 pb-28 sm:px-6 lg:px-10 lg:pt-10">
        <div className="mx-auto max-w-6xl">
          {repo.data && repo.data.permissions && !repo.data.permissions.push && (
            <p className="mb-6 rounded-lg border border-aviso/30 bg-aviso-suave px-3.5 py-2.5 text-sm">
              Tu cuenta solo puede leer este repo. Para proponer cambios pide al dueño que te invite como colaborador.
            </p>
          )}
          <Outlet />
        </div>
      </main>

      <BandejaBorrador />
    </div>
  )
}
