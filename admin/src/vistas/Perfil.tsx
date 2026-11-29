// Tu perfil: registro en equipo.json, tus mockups, tus PRs y la sesión del panel.
import { GitPullRequestArrow, LayoutGrid, LogOut, Monitor, Moon, Sun } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { useEquipo, useMockups, usePulls, useUsuario, useYo } from '../datos/consultas.ts'
import { planDeEquipoActual, useEnviarPR } from '../datos/enviar.ts'
import { tokenRecordado, useSesion, type Tema } from '../estado/sesion.ts'
import { actualizarMiembro } from '../lib/equipo.ts'
import { fechaHora, haceCuanto } from '../lib/fechas.ts'
import { ordenarMockups } from '../lib/manifiesto.ts'
import { camposEditables } from '../lib/permisos.ts'
import { textoRepo } from '../lib/repo.ts'
import type { Miembro, PullGitHub, RepoRef } from '../lib/tipos.ts'
import { META_POR_SOCIO } from '../lib/validacion.ts'
import { Boton, claseBoton } from '../ui/Boton.tsx'
import { CampoTexto } from '../ui/Campo.tsx'
import { useNotificaciones } from '../ui/avisos.tsx'
import {
  Aviso,
  Avatar,
  BarraProgreso,
  CabeceraVista,
  colorSocio,
  EnlaceExterno,
  ErrorCarga,
  Esqueleto,
  Insignia,
  InsigniaEstado,
  ListaCargando,
  PuntoSocio,
  Tarjeta,
  Vacio,
  type Tono,
} from '../ui/piezas.tsx'
import { cn } from '../lib/cn.ts'
import { Segmentado } from './compartido/controles.tsx'
import { rutaMockups, urlGitHub, urlSitio } from './compartido/enlaces.ts'

const MAX_PRS = 10

const TEMAS = [
  { valor: 'claro', texto: 'Claro', icono: <Sun className="size-4" aria-hidden="true" /> },
  { valor: 'oscuro', texto: 'Oscuro', icono: <Moon className="size-4" aria-hidden="true" /> },
  { valor: 'sistema', texto: 'Sistema', icono: <Monitor className="size-4" aria-hidden="true" /> },
] as const satisfies ReadonlyArray<{ valor: Tema; texto: string; icono: ReactNode }>



export function Perfil() {
  const usuario = useUsuario()
  const { yo, cargando } = useYo()
  const equipo = useEquipo()
  const repo = useSesion((s) => s.repo)

  const login = usuario.data?.login ?? null
  const nombre = yo?.nombre ?? usuario.data?.name ?? login ?? ''
  const socios = (equipo.data ?? []).map((m) => m.socio)

  return (
    <>
      <CabeceraVista titulo="Mi perfil" descripcion="Tu registro en el equipo, tus mockups, tus PRs y la sesión de este navegador." />

      {usuario.isPending ? (
        <div className="mb-6 flex items-center gap-4 rounded-xl border border-linea bg-superficie p-4" role="status" aria-label="Cargando tu perfil">
          <Esqueleto className="size-16 rounded-full" />
          <div className="space-y-2">
            <Esqueleto className="h-6 w-40" />
            <Esqueleto className="h-4 w-28" />
          </div>
        </div>
      ) : usuario.error ? (
        <Tarjeta className="mb-6">
          <ErrorCarga error={usuario.error} reintentar={() => void usuario.refetch()} />
        </Tarjeta>
      ) : (
        <Tarjeta className="mb-6 flex flex-wrap items-center gap-4 p-4">
          <Avatar login={login} tam="xl" />
          <div className="min-w-0">
            <h2 className="truncate text-xl font-semibold tracking-tight">{nombre}</h2>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-tenue">
              {login && <EnlaceExterno href={`https://github.com/${login}`}>@{login}</EnlaceExterno>}
              {yo && (
                <>
                  <Insignia tono={yo.rol === 'admin' ? 'acento' : 'neutro'}>{yo.rol === 'admin' ? 'Admin' : 'Socio'}</Insignia>
                  {!yo.activo && <Insignia tono="aviso">Inactivo</Insignia>}
                  <span className="inline-flex items-center gap-1.5">
                    <PuntoSocio color={colorSocio(yo.socio, socios)} />
                    <span className="font-mono text-xs">mockups/{yo.socio}/</span>
                  </span>
                </>
              )}
            </p>
          </div>
        </Tarjeta>
      )}

      {!cargando && login && !yo && equipo.data && (
        <Aviso tipo="aviso" className="mb-6">
          Tu usuario @{login} no está en equipo.json. Puedes ver todo, pero no proponer cambios. Pide a un admin que te añada desde{' '}
          <Link to="/equipo" className="font-medium text-acento underline underline-offset-2">
            Equipo
          </Link>
          .
        </Aviso>
      )}
      {yo && !yo.activo && (
        <Aviso tipo="aviso" className="mb-6">
          Tu registro está desactivado en equipo.json, así que no puedes proponer cambios. Pide a un admin que te reactive desde Equipo.
        </Aviso>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          {yo && equipo.data && camposEditables(yo, yo).includes('nombre') && <FormNombre key={yo.nombre} yo={yo} equipo={equipo.data} />}
          {yo && repo && <MisMockups yo={yo} repo={repo} color={colorSocio(yo.socio, socios)} />}
        </div>
        <div className="space-y-6">
          {login && repo && <MisPRs login={login} repo={repo} />}
          {repo && <Sesion repo={repo} />}
        </div>
      </div>
    </>
  )
}

function FormNombre({ yo, equipo }: { yo: Miembro; equipo: Miembro[] }) {
  const [nombre, setNombre] = useState(yo.nombre)
  const [error, setError] = useState<string | null>(null)
  const enviar = useEnviarPR()
  const mostrar = useNotificaciones((s) => s.mostrar)
  const sinCambios = nombre.trim() === yo.nombre

  function proponer(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!nombre.trim()) {
      setError('El nombre no puede quedar vacío.')
      return
    }
    try {
      actualizarMiembro(equipo, yo.usuario, { nombre }) // validación inmediata con los datos en pantalla
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo preparar el cambio.')
      return
    }
    enviar.mutate((ctx) => planDeEquipoActual(ctx, (actual) => actualizarMiembro(actual, yo.usuario, { nombre }), `renombrar a @${yo.usuario}`), {
      onSuccess: (pr) =>
        mostrar({
          tipo: 'exito',
          titulo: `Cambio propuesto en el PR #${pr.numero}`,
          detalle: (
            <>
              Tu nombre cambia cuando se mergee. <EnlaceExterno href={pr.url}>Ver PR</EnlaceExterno>
            </>
          ),
        }),
      onError: (err) => setError(`No se pudo abrir el PR. ${err.message}`),
    })
  }

  return (
    <Tarjeta titulo="Tu nombre">
      <form onSubmit={proponer} noValidate className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start">
        <CampoTexto
          className="min-w-0 flex-1"
          etiqueta="Nombre en el panel"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          error={error}
          ayuda="Lo ve el equipo en el panel y en la galería. Se cambia con un PR sobre equipo.json."
        />
        {/* mt-6.5 = alto de la etiqueta (20px) + separación (6px): alinea el botón con la caja de texto. */}
        <Boton type="submit" variante="primario" className="sm:mt-6.5" cargando={enviar.isPending} disabled={sinCambios} icono={<GitPullRequestArrow className="size-4" />}>
          Proponer cambio
        </Boton>
      </form>
    </Tarjeta>
  )
}

function MisMockups({ yo, repo, color }: { yo: Miembro; repo: RepoRef; color: string }) {
  const mockups = useMockups()
  const mios = ordenarMockups((mockups.data ?? []).filter((m) => m.socio === yo.socio))
  const listos = mios.filter((m) => m.estado === 'listo').length

  return (
    <Tarjeta
      titulo="Mis mockups"
      accion={
        <Link to={rutaMockups({ socio: yo.socio })} className="inline-flex min-h-10 items-center gap-1 text-sm text-acento hover:underline sm:min-h-0">
          <LayoutGrid className="size-4" aria-hidden="true" />
          Ver en Mockups
        </Link>
      }
    >
      {mockups.isPending ? (
        <ListaCargando filas={3} />
      ) : mockups.error ? (
        <ErrorCarga error={mockups.error} reintentar={() => void mockups.refetch()} />
      ) : (
        <>
          <div className="space-y-1.5 border-b border-linea px-4 py-3">
            <p className="text-sm">
              {listos} de {META_POR_SOCIO} listos
              {mios.length > listos && <span className="text-tenue"> · {mios.length - listos} en progreso</span>}
            </p>
            <BarraProgreso listos={listos} enProgreso={mios.length - listos} meta={META_POR_SOCIO} color={color} />
          </div>
          {mios.length === 0 ? (
            <Vacio
              titulo="Aún no tienes mockups"
              accion={
                <Link to={rutaMockups({ socio: yo.socio })} className={claseBoton('secundario')}>
                  Ir a Mockups
                </Link>
              }
            >
              Crea el primero desde Mockups; irá en mockups/{yo.socio}/.
            </Vacio>
          ) : (
            <ul className="divide-y divide-linea">
              {mios.map((m) => (
                <li key={m.empresa} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5 text-sm">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{m.titulo}</p>
                    <p className="truncate font-mono text-xs text-tenue">{m.empresa}</p>
                  </div>
                  <InsigniaEstado estado={m.estado} />
                  <EnlaceExterno href={urlSitio(repo, m.ruta)} className="min-h-10 sm:min-h-0">
                    Abrir<span className="sr-only"> {m.titulo}</span>
                  </EnlaceExterno>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </Tarjeta>
  )
}

function estadoPR(p: PullGitHub): { texto: string; tono: Tono } {
  if (p.merged_at !== null) return { texto: 'Mergeado', tono: 'exito' }
  if (p.state === 'closed') return { texto: 'Cerrado', tono: 'neutro' }
  if (p.draft) return { texto: 'Borrador', tono: 'neutro' }
  return { texto: 'Abierto', tono: 'acento' }
}

function MisPRs({ login, repo }: { login: string; repo: RepoRef }) {
  const pulls = usePulls()
  const mios = (pulls.data ?? []).filter((p) => p.user?.login.toLowerCase() === login.toLowerCase())
  // Primero los abiertos; dentro de cada grupo se mantiene el orden de GitHub (actualizados recientemente).
  const ordenados = [...mios.filter((p) => p.state === 'open'), ...mios.filter((p) => p.state !== 'open')].slice(0, MAX_PRS)

  return (
    <Tarjeta
      titulo="Mis PRs"
      accion={
        <EnlaceExterno href={urlGitHub(repo, `pulls?q=${encodeURIComponent(`is:pr author:${login}`)}`)} className="min-h-10 text-sm sm:min-h-0">
          Todos en GitHub
        </EnlaceExterno>
      }
    >
      {pulls.isPending ? (
        <ListaCargando filas={3} />
      ) : pulls.error ? (
        <ErrorCarga error={pulls.error} reintentar={() => void pulls.refetch()} />
      ) : ordenados.length === 0 ? (
        <Vacio titulo="No tienes PRs recientes">Los PRs que abras desde el panel o con git aparecen aquí.</Vacio>
      ) : (
        <ul className="divide-y divide-linea">
          {ordenados.map((p) => {
            const { texto, tono } = estadoPR(p)
            const fecha = new Date(p.merged_at ?? p.closed_at ?? p.created_at)
            return (
              <li key={p.number} className="flex items-start gap-3 px-4 py-2.5 text-sm">
                <div className="w-20 shrink-0 pt-0.5">
                  <Insignia tono={tono}>{texto}</Insignia>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="break-words">
                    <span className="text-tenue">#{p.number}</span> {p.title}
                  </p>
                  <p className="mt-0.5 text-xs text-tenue">
                    <time dateTime={fecha.toISOString()} title={fechaHora(fecha)}>
                      {haceCuanto(fecha)}
                    </time>
                  </p>
                </div>
                <EnlaceExterno href={p.html_url} className="min-h-10 shrink-0 sm:min-h-0">
                  Ver<span className="sr-only"> el PR #{p.number}</span>
                </EnlaceExterno>
              </li>
            )
          })}
        </ul>
      )}
    </Tarjeta>
  )
}

function Sesion({ repo }: { repo: RepoRef }) {
  const { tema, cambiarTema, cerrar } = useSesion()
  const recordado = tokenRecordado()

  return (
    <Tarjeta titulo="Sesión">
      <dl className="divide-y divide-linea text-sm">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3">
          <dt className="text-tenue">Repo conectado</dt>
          <dd>
            <EnlaceExterno href={urlGitHub(repo)} className="font-mono text-xs">
              {textoRepo(repo)}
            </EnlaceExterno>
          </dd>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3">
          <dt className="text-tenue">Token</dt>
          <dd className={cn(recordado && 'font-medium')}>{recordado ? 'Se recuerda en este dispositivo' : 'Se borra al cerrar la pestaña'}</dd>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
          <dt className="text-tenue">Tema</dt>
          <dd>
            <Segmentado etiqueta="Tema" opciones={TEMAS} valor={tema} alCambiar={cambiarTema} />
          </dd>
        </div>
      </dl>
      <div className="border-t border-linea px-4 py-3">
        <Boton icono={<LogOut className="size-4" />} onClick={cerrar}>
          Cerrar sesión
        </Boton>
        <p className="mt-2 text-xs text-tenue">Borra el token de este navegador. Para revocarlo del todo, hazlo desde los ajustes de GitHub.</p>
      </div>
    </Tarjeta>
  )
}
