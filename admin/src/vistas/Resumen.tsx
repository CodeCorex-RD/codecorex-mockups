import { GitPullRequest, LayoutGrid, Rocket } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useActividad, useDespliegues, useEquipo, useMockups, usePulls, useYo } from '../datos/consultas.ts'
import { useSesion } from '../estado/sesion.ts'
import { resumenDespliegues } from '../lib/despliegues.ts'
import { haceCuanto, fechaHora } from '../lib/fechas.ts'
import { progresoPorSocio, resumenMockups } from '../lib/manifiesto.ts'
import { miembroDe } from '../lib/permisos.ts'
import { claseBoton } from '../ui/Boton.tsx'
import {
  Avatar,
  BarraProgreso,
  CabeceraVista,
  colorSocio,
  EnlaceExterno,
  ErrorCarga,
  Esqueleto,
  InsigniaRun,
  ListaCargando,
  PuntoSocio,
  Tarjeta,
  Vacio,
} from '../ui/piezas.tsx'

function Cifra({ etiqueta, valor, detalle }: { etiqueta: string; valor: ReactNode; detalle?: ReactNode }) {
  return (
    <div className="rounded-xl border border-linea bg-superficie p-4">
      <p className="text-sm text-tenue">{etiqueta}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{valor}</p>
      {detalle && <div className="mt-1 text-xs text-tenue">{detalle}</div>}
    </div>
  )
}

export function Resumen() {
  const repo = useSesion((s) => s.repo)
  const mockups = useMockups()
  const equipo = useEquipo()
  const despliegues = useDespliegues()
  const pulls = usePulls()
  const actividad = useActividad()
  const { yo } = useYo()

  const ms = mockups.data ?? []
  const miembros = equipo.data ?? []
  const r = resumenMockups(ms)
  const progreso = progresoPorSocio(ms, miembros).filter((p) => p.miembro?.activo !== false)
  const meta = progreso.reduce((suma, p) => suma + p.meta, 0)
  const deploys = resumenDespliegues(despliegues.data ?? [])
  const abiertos = (pulls.data ?? []).filter((p) => p.state === 'open')
  const socios = miembros.map((m) => m.socio)
  const sitio = repo ? `https://${repo.owner.toLowerCase()}.github.io/${repo.nombre}/` : null

  return (
    <>
      <CabeceraVista
        titulo={yo ? `Hola, ${yo.nombre.split(' ')[0]}` : 'Resumen'}
        descripcion="Cómo van los mockups, qué está pendiente de revisión y qué se publicó."
        acciones={
          <>
            {sitio && <EnlaceExterno href={sitio}>Ver galería publicada</EnlaceExterno>}
            <Link to="/mockups" className={claseBoton('primario')}>
              <LayoutGrid className="size-4" aria-hidden="true" />
              Ir a mockups
            </Link>
          </>
        }
      />

      <ErrorCarga error={mockups.error ?? equipo.error} reintentar={() => void Promise.all([mockups.refetch(), equipo.refetch()])} />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {mockups.isPending ? (
          Array.from({ length: 4 }, (_, i) => <Esqueleto key={i} className="h-24" />)
        ) : (
          <>
            <Cifra etiqueta="Mockups" valor={meta ? `${r.total} de ${meta}` : r.total} detalle={`${r.empresas} empresas`} />
            <Cifra etiqueta="Listos" valor={r.listos} detalle={r.total ? `${Math.round((r.listos / r.total) * 100)} % del total` : 'Ninguno todavía'} />
            <Cifra
              etiqueta="Para comparar"
              valor={r.empresasConVariasVersiones}
              detalle={r.empresasConVariasVersiones === 1 ? 'empresa con varias versiones' : 'empresas con varias versiones'}
            />
            <Cifra
              etiqueta="Última publicación"
              valor={deploys.ultimoDeploy ? <InsigniaRun estado={deploys.ultimoDeploy.estado} /> : '—'}
              detalle={
                deploys.ultimoDeploy ? (
                  <span title={fechaHora(deploys.ultimoDeploy.inicio)}>{haceCuanto(deploys.ultimoDeploy.inicio)}</span>
                ) : (
                  'Se publica al mergear en main'
                )
              }
            />
          </>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Tarjeta titulo="Progreso por socio" className="lg:col-span-3" accion={<Link to="/equipo" className="text-sm text-acento hover:underline">Ver equipo</Link>}>
          {equipo.isPending || mockups.isPending ? (
            <ListaCargando filas={4} />
          ) : progreso.length === 0 ? (
            <Vacio titulo="Todavía no hay socios en equipo.json" />
          ) : (
            <ul className="divide-y divide-linea">
              {progreso.map((p) => (
                <li key={p.socio}>
                  <Link to={`/mockups?socio=${p.socio}`} className="flex items-center gap-3 px-4 py-3 hover:bg-superficie-2">
                    <Avatar login={p.miembro?.usuario ?? null} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="flex min-w-0 items-center gap-2 font-medium">
                          <PuntoSocio color={colorSocio(p.socio, socios)} />
                          <span className="truncate">{p.miembro?.nombre ?? p.socio}</span>
                        </span>
                        <span className="shrink-0 text-tenue tabular-nums">
                          {p.listos} de {p.meta} listos{p.enProgreso ? ` · ${p.enProgreso} en progreso` : ''}
                        </span>
                      </div>
                      <div className="mt-2">
                        <BarraProgreso listos={p.listos} enProgreso={p.enProgreso} meta={p.meta} color={colorSocio(p.socio, socios)} />
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Tarjeta>

        <Tarjeta titulo={`Pendiente de revisión${abiertos.length ? ` (${abiertos.length})` : ''}`} className="lg:col-span-2">
          {pulls.isPending ? (
            <ListaCargando filas={3} />
          ) : abiertos.length === 0 ? (
            <Vacio icono={<GitPullRequest className="size-6" />} titulo="Ningún PR esperando revisión" />
          ) : (
            <ul className="divide-y divide-linea">
              {abiertos.slice(0, 6).map((pr) => {
                const autor = pr.user ? miembroDe(miembros, pr.user.login) : null
                return (
                  <li key={pr.number} className="flex items-start gap-3 px-4 py-3 text-sm">
                    <Avatar login={pr.user?.login ?? null} tam="sm" className="mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <a href={pr.html_url} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
                        #{pr.number} {pr.title}
                      </a>
                      <p className="text-xs text-tenue">
                        {autor?.nombre ?? pr.user?.login ?? 'Alguien'} · {haceCuanto(new Date(pr.created_at))}
                        {pr.user && yo && pr.user.login.toLowerCase() !== yo.usuario.toLowerCase() && ' · puedes revisarlo tú'}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </Tarjeta>
      </div>

      <Tarjeta titulo="Actividad reciente" className="mt-6" accion={<Link to="/actividad" className="text-sm text-acento hover:underline">Ver toda</Link>}>
        {actividad.cargando ? (
          <ListaCargando filas={4} />
        ) : actividad.eventos.length === 0 ? (
          <Vacio icono={<Rocket className="size-6" />} titulo="Sin actividad todavía">
            Cuando alguien abra un PR o se mergee algo en main, aparecerá aquí.
          </Vacio>
        ) : (
          <ul className="divide-y divide-linea">
            {actividad.eventos.slice(0, 6).map((ev) => (
              <li key={ev.id} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                <Avatar login={ev.usuario} tam="sm" />
                <a href={ev.url} target="_blank" rel="noopener noreferrer" className="min-w-0 flex-1 truncate hover:underline">
                  {ev.titulo}
                </a>
                <span className="shrink-0 text-xs text-tenue" title={fechaHora(ev.fecha)}>
                  {haceCuanto(ev.fecha)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Tarjeta>
    </>
  )
}
