// Miembros de equipo.json con su carpeta y su avance. Altas y cambios se proponen como PR.
import { Pencil, UserPlus, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { useConexion, useEquipo, useMockups, useRepo, useYo } from '../datos/consultas.ts'
import { cn } from '../lib/cn.ts'
import { progresoPorSocio } from '../lib/manifiesto.ts'
import { camposEditables, puedeGestionarEquipo } from '../lib/permisos.ts'
import type { Miembro, ProgresoSocio } from '../lib/tipos.ts'
import { Boton, claseBoton } from '../ui/Boton.tsx'
import { Aviso, Avatar, BarraProgreso, CabeceraVista, colorSocio, EnlaceExterno, ErrorCarga, Esqueleto, Insignia, PuntoSocio, Tarjeta, Vacio } from '../ui/piezas.tsx'
import { rutaMockups, urlGitHub } from './compartido/enlaces.ts'
import { DialogoAnadir, DialogoEditar } from './equipo/DialogosEquipo.tsx'

export function Equipo() {
  const equipo = useEquipo()
  const mockups = useMockups()
  const info = useRepo()
  const { yo } = useYo()
  const { repo } = useConexion()
  const [anadiendo, setAnadiendo] = useState(false)
  const [editando, setEditando] = useState<Miembro | null>(null)

  const gestiona = puedeGestionarEquipo(yo)
  const miembros = equipo.data ?? []
  const socios = miembros.map((m) => m.socio)
  // progresoPorSocio ya ordena: activos primero y luego inactivos, cada grupo por carpeta.
  const filas = progresoPorSocio(mockups.data ?? [], miembros).filter((p): p is ProgresoSocio & { miembro: Miembro } => p.miembro !== null)

  return (
    <>
      <CabeceraVista
        titulo="Equipo"
        descripcion="Quién trabaja en el repo, qué carpeta tiene y cómo va. Cada alta o cambio se propone como PR sobre equipo.json."
        acciones={
          gestiona &&
          equipo.data && (
            <Boton variante="primario" icono={<UserPlus className="size-4" />} onClick={() => setAnadiendo(true)}>
              Añadir socio
            </Boton>
          )
        }
      />

      {gestiona && (
        <Aviso className="mb-6">
          Dar de baja a alguien no borra sus mockups ni su acceso al repo: quítalo también de los colaboradores en GitHub.{' '}
          <EnlaceExterno href={urlGitHub(repo, 'settings/access')}>Abrir colaboradores</EnlaceExterno>
        </Aviso>
      )}

      {equipo.isPending ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Cargando el equipo">
          {[0, 1, 2].map((i) => (
            <Esqueleto key={i} className="h-60" />
          ))}
        </div>
      ) : equipo.error ? (
        <Tarjeta>
          <ErrorCarga error={equipo.error} reintentar={() => void equipo.refetch()} />
        </Tarjeta>
      ) : filas.length === 0 ? (
        <Tarjeta>
          <Vacio
            icono={<Users className="size-6" />}
            titulo="Aún no hay nadie en equipo.json"
            accion={
              <EnlaceExterno href={urlGitHub(repo, `edit/${info.data?.default_branch ?? 'main'}/equipo.json`)} className="text-sm">
                Editar equipo.json en GitHub
              </EnlaceExterno>
            }
          >
            Sin al menos un admin activo nadie puede gestionar el equipo desde el panel. Añade el primero directamente en el repo.
          </Vacio>
        </Tarjeta>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filas.map((p) => (
            <li key={p.miembro.usuario} className="min-w-0">
              <TarjetaMiembro
                miembro={p.miembro}
                progreso={mockups.data ? p : null}
                progresoFallo={mockups.error !== null}
                color={colorSocio(p.socio, socios)}
                esYo={yo !== null && yo.usuario.toLowerCase() === p.miembro.usuario.toLowerCase()}
                editable={camposEditables(yo, p.miembro).length > 0}
                alEditar={() => setEditando(p.miembro)}
              />
            </li>
          ))}
        </ul>
      )}

      {anadiendo && equipo.data && (
        <DialogoAnadir equipo={equipo.data} puedeInvitar={info.data?.permissions?.admin === true} alCerrar={() => setAnadiendo(false)} />
      )}
      {editando && equipo.data && <DialogoEditar miembro={editando} yo={yo} equipo={equipo.data} alCerrar={() => setEditando(null)} />}
    </>
  )
}

interface TarjetaMiembroProps {
  miembro: Miembro
  /** null mientras carga mockups.json o si falló. */
  progreso: ProgresoSocio | null
  progresoFallo: boolean
  color: string
  esYo: boolean
  editable: boolean
  alEditar: () => void
}

function TarjetaMiembro({ miembro, progreso, progresoFallo, color, esYo, editable, alEditar }: TarjetaMiembroProps) {
  const { usuario, nombre, socio, rol, activo } = miembro
  return (
    <Tarjeta className={cn('flex h-full flex-col gap-4 p-4', !activo && 'border-dashed bg-superficie-2')}>
      <div className="flex items-start gap-3">
        <Avatar login={usuario} tam="xl" className={cn(!activo && 'opacity-50 grayscale')} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-semibold" title={nombre}>
            {nombre}
          </h2>
          <EnlaceExterno href={`https://github.com/${usuario}`} className="max-w-full text-sm">
            <span className="truncate">@{usuario}</span>
          </EnlaceExterno>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Insignia tono={rol === 'admin' ? 'acento' : 'neutro'}>{rol === 'admin' ? 'Admin' : 'Socio'}</Insignia>
            {!activo && <Insignia tono="aviso">Inactivo</Insignia>}
            {esYo && <Insignia>Tú</Insignia>}
          </div>
        </div>
      </div>

      <p className="flex items-center gap-2 text-sm">
        <PuntoSocio color={color} />
        <span className="font-mono text-xs">mockups/{socio}/</span>
      </p>

      <div className="space-y-1.5">
        {progreso ? (
          <>
            <p className="flex flex-wrap justify-between gap-x-2 text-sm">
              <span>
                {progreso.listos} de {progreso.meta} listos
              </span>
              {progreso.enProgreso > 0 && <span className="text-tenue">{progreso.enProgreso} en progreso</span>}
            </p>
            <BarraProgreso listos={progreso.listos} enProgreso={progreso.enProgreso} meta={progreso.meta} color={color} />
          </>
        ) : progresoFallo ? (
          <p className="text-sm text-tenue">No se pudo leer mockups.json para calcular su avance.</p>
        ) : (
          <>
            <Esqueleto className="h-4 w-24" />
            <Esqueleto className="h-2 w-full" />
          </>
        )}
      </div>

      <div className="mt-auto flex flex-wrap gap-2">
        <Link to={rutaMockups({ socio })} className={cn(claseBoton('secundario', 'sm'), 'h-10 sm:h-8')}>
          Ver sus mockups
        </Link>
        {editable && (
          <Boton variante="fantasma" tamano="sm" className="h-10 sm:h-8" icono={<Pencil className="size-4" />} onClick={alEditar}>
            Editar<span className="sr-only"> a {nombre}</span>
          </Boton>
        )}
      </div>
    </Tarjeta>
  )
}
