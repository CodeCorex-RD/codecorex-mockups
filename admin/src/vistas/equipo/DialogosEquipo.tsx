// Diálogos de la vista Equipo: añadir un socio y editar un miembro. Ambos terminan en un PR.
import { useQueryClient } from '@tanstack/react-query'
import { CheckCircle2, GitPullRequestArrow, Search } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { useConexion } from '../../datos/consultas.ts'
import { planDeEquipoActual, useEnviarPR } from '../../datos/enviar.ts'
import { invitarColaborador, obtenerUsuarioPorLogin } from '../../github/api.ts'
import { ErrorGitHub } from '../../github/cliente.ts'
import { actualizarMiembro, agregarMiembro, siguienteSocio, validarMiembro } from '../../lib/equipo.ts'
import { camposEditables, miembroDe } from '../../lib/permisos.ts'
import type { Miembro, Rol, UsuarioGitHub } from '../../lib/tipos.ts'
import { LOGIN_GITHUB, SLUG, SOCIOS_RESERVADOS } from '../../lib/validacion.ts'
import { Boton } from '../../ui/Boton.tsx'
import { CampoSelect, CampoTexto } from '../../ui/Campo.tsx'
import { Dialogo } from '../../ui/Dialogo.tsx'
import { useNotificaciones } from '../../ui/avisos.tsx'
import { Aviso, Avatar, EnlaceExterno } from '../../ui/piezas.tsx'
import { Interruptor } from '../compartido/controles.tsx'
import { urlGitHub } from '../compartido/enlaces.ts'

const limpiarLogin = (s: string): string => s.trim().replace(/^@/, '')

const mensajeDe = (e: unknown): string => (e instanceof Error ? e.message : 'Error desconocido. Vuelve a intentarlo.')

/** Une frases en español: "a", "a y b", "a, b y c". */
const enumerar = (partes: string[]): string => new Intl.ListFormat('es', { type: 'conjunction' }).format(partes)

// ── Añadir socio ──────────────────────────────────────────────────────────────

interface Comprobacion {
  /** Login comprobado, en minúsculas. */
  login: string
  perfil: UsuarioGitHub | null
  error: string | null
}

type CampoNuevo = 'usuario' | 'nombre' | 'socio'

interface DialogoAnadirProps {
  equipo: Miembro[]
  /** Si eres admin del repo en GitHub y puedes invitar colaboradores. */
  puedeInvitar: boolean
  alCerrar: () => void
}

export function DialogoAnadir({ equipo, puedeInvitar, alCerrar }: DialogoAnadirProps) {
  const { cliente, repo } = useConexion()
  const qc = useQueryClient()
  const enviar = useEnviarPR()
  const mostrar = useNotificaciones((s) => s.mostrar)
  const idForm = useId()

  const [usuario, setUsuario] = useState('')
  const [nombre, setNombre] = useState('')
  const [rol, setRol] = useState<Rol>('socio')
  // Carpeta: por defecto el usuario de GitHub en minúsculas, hasta que la edites a mano.
  const [socioManual, setSocioManual] = useState<string | null>(null)
  const [invitar, setInvitar] = useState(puedeInvitar)
  const [tocados, setTocados] = useState<ReadonlySet<CampoNuevo>>(new Set())
  const [intentado, setIntentado] = useState(false)
  const [comprobacion, setComprobacion] = useState<Comprobacion | null>(null)
  const [comprobando, setComprobando] = useState(false)
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)

  const login = limpiarLogin(usuario)
  const sugerida = login && SLUG.test(login.toLowerCase()) && !SOCIOS_RESERVADOS.includes(login.toLowerCase()) ? login.toLowerCase() : siguienteSocio(equipo)
  const socio = socioManual ?? sugerida
  const vigente = comprobacion?.login === login.toLowerCase() ? comprobacion : null
  const duenoCarpeta = equipo.find((m) => m.socio === socio.trim())

  const errores: Record<CampoNuevo, string | null> = {
    usuario: !login
      ? 'Escribe el usuario de GitHub.'
      : !LOGIN_GITHUB.test(login)
        ? 'Ese no es un usuario de GitHub válido: usa letras, números y guiones, sin espacios.'
        : miembroDe(equipo, login)
          ? `@${login} ya está en el equipo.`
          : (vigente?.error ?? null),
    nombre: nombre.trim() ? null : 'Escribe el nombre que verá el equipo.',
    socio: !socio.trim()
      ? 'Escribe el nombre de la carpeta.'
      : !SLUG.test(socio.trim())
        ? 'Usa solo minúsculas, números y guiones, p. ej. socio-5.'
        : SOCIOS_RESERVADOS.includes(socio.trim())
          ? `"${socio.trim()}" está reservado por el sitio publicado: elige otro nombre.`
          : duenoCarpeta
            ? `mockups/${socio.trim()}/ ya es de @${duenoCarpeta.usuario}. Prueba con ${siguienteSocio(equipo)}.`
            : null,
  }
  const errorVisible = (campo: CampoNuevo): string | null =>
    intentado || tocados.has(campo) || (campo === 'usuario' && vigente?.error) ? errores[campo] : null

  const tocar = (campo: CampoNuevo) => setTocados((t) => new Set(t).add(campo))

  /** Pregunta a GitHub si existe el login; prellena el nombre con el name público si está vacío. */
  async function comprobar(): Promise<UsuarioGitHub | null> {
    if (!LOGIN_GITHUB.test(login)) return null
    if (vigente) return vigente.perfil
    const clave = login.toLowerCase()
    setComprobando(true)
    try {
      const perfil = await qc.fetchQuery({
        queryKey: ['usuario-github', clave],
        queryFn: () => obtenerUsuarioPorLogin(cliente, login),
        staleTime: 10 * 60_000,
      })
      setComprobacion({ login: clave, perfil, error: null })
      if (perfil.name) {
        const nombreGitHub = perfil.name
        setNombre((n) => (n.trim() ? n : nombreGitHub))
      }
      return perfil
    } catch (e) {
      const error = e instanceof ErrorGitHub && e.estado === 404 ? 'No existe ese usuario en GitHub. Revisa cómo se escribe.' : mensajeDe(e)
      setComprobacion({ login: clave, perfil: null, error })
      return null
    } finally {
      setComprobando(false)
    }
  }

  async function invitarTrasPR(nuevo: Miembro): Promise<boolean> {
    try {
      await invitarColaborador(cliente, repo, nuevo.usuario)
      return true
    } catch (e) {
      mostrar({
        tipo: 'error',
        titulo: `El PR está abierto, pero no se pudo invitar a @${nuevo.usuario}`,
        detalle: (
          <>
            {mensajeDe(e)} Invítalo a mano desde <EnlaceExterno href={urlGitHub(repo, 'settings/access')}>los colaboradores del repo</EnlaceExterno>.
          </>
        ),
      })
      return false
    }
  }

  async function confirmar(e: FormEvent) {
    e.preventDefault()
    setIntentado(true)
    setErrorGeneral(null)
    if (Object.values(errores).some(Boolean)) return

    const perfil = await comprobar()
    if (!perfil) return
    const nuevo: Miembro = { usuario: perfil.login, nombre: nombre.trim(), socio: socio.trim(), rol, activo: true }
    const erroresMiembro = validarMiembro(nuevo)
    if (erroresMiembro.length) {
      setErrorGeneral(erroresMiembro.join(' '))
      return
    }
    try {
      agregarMiembro(equipo, nuevo) // validación inmediata con los datos en pantalla
    } catch (err) {
      setErrorGeneral(mensajeDe(err))
      return
    }

    const conInvitacion = puedeInvitar && invitar
    enviar.mutate((ctx) => planDeEquipoActual(ctx, (actual) => agregarMiembro(actual, nuevo), `añadir a @${nuevo.usuario} (${nuevo.socio})`), {
      onSuccess: async (pr) => {
        alCerrar()
        const invitado = conInvitacion && (await invitarTrasPR(nuevo))
        mostrar({
          tipo: 'exito',
          titulo: `PR #${pr.numero} abierto`,
          detalle: (
            <>
              Incluye la carpeta mockups/{nuevo.socio}/ y el CODEOWNERS actualizado.
              {invitado && ` Invitación enviada a @${nuevo.usuario}: tiene que aceptarla desde GitHub.`} <EnlaceExterno href={pr.url}>Ver PR</EnlaceExterno>
            </>
          ),
        })
      },
      onError: (err) => setErrorGeneral(`No se pudo abrir el PR. ${err.message}`),
    })
  }

  return (
    <Dialogo
      abierto
      alCerrar={alCerrar}
      titulo="Añadir socio"
      descripcion="Se abre un PR que añade a la persona a equipo.json, crea su carpeta y actualiza CODEOWNERS. Entra cuando otro admin lo apruebe."
      pie={
        <>
          <Boton variante="secundario" onClick={alCerrar}>
            Cancelar
          </Boton>
          <Boton type="submit" form={idForm} variante="primario" cargando={enviar.isPending} icono={<GitPullRequestArrow className="size-4" />}>
            {puedeInvitar && invitar ? 'Abrir PR e invitar' : 'Abrir PR'}
          </Boton>
        </>
      }
    >
      <form id={idForm} onSubmit={confirmar} noValidate className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <CampoTexto
              className="min-w-0 flex-1"
              etiqueta="Usuario de GitHub"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              onBlur={() => {
                tocar('usuario')
                void comprobar()
              }}
              placeholder="p. ej. ana-garcia"
              autoComplete="off"
              spellCheck={false}
              error={errorVisible('usuario')}
            />
            {/* mt-6.5 = alto de la etiqueta (20px) + separación (6px): alinea el botón con la caja de texto. */}
            <Boton className="mt-6.5" icono={<Search className="size-4" />} cargando={comprobando} onClick={() => void comprobar()} disabled={!LOGIN_GITHUB.test(login)}>
              Comprobar
            </Boton>
          </div>
          {vigente?.perfil && (
            <div className="flex items-center gap-3 rounded-lg border border-linea bg-superficie-2 p-2.5 text-sm" role="status">
              <Avatar login={vigente.perfil.login} tam="lg" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{vigente.perfil.name ?? 'Sin nombre público'}</p>
                <p className="truncate text-tenue">@{vigente.perfil.login}</p>
              </div>
              <p className="flex shrink-0 items-center gap-1 text-exito">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                Existe en GitHub
              </p>
            </div>
          )}
        </div>

        <CampoTexto
          etiqueta="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          onBlur={() => tocar('nombre')}
          ayuda="Es el que ve el equipo en el panel y en la galería."
          error={errorVisible('nombre')}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <CampoSelect etiqueta="Rol" value={rol} onChange={(e) => setRol(e.target.value === 'admin' ? 'admin' : 'socio')} ayuda={rol === 'admin' ? 'Gestiona el equipo, publica y edita cualquier carpeta.' : 'Edita solo los mockups de su carpeta.'}>
            <option value="socio">Socio</option>
            <option value="admin">Admin</option>
          </CampoSelect>
          <CampoTexto
            etiqueta="Carpeta"
            value={socio}
            onChange={(e) => setSocioManual(e.target.value)}
            onBlur={() => tocar('socio')}
            spellCheck={false}
            autoComplete="off"
            ayuda={`Sus mockups irán en mockups/${socio.trim() || '…'}/.`}
            error={errorVisible('socio')}
          />
        </div>

        {puedeInvitar ? (
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" checked={invitar} onChange={(e) => setInvitar(e.target.checked)} className="mt-0.5 size-4 accent-acento" />
            <span>
              Invitar como colaborador del repo
              <span className="block text-xs text-tenue">Recibirá una invitación con permiso de escritura en cuanto se abra el PR.</span>
            </span>
          </label>
        ) : (
          <p className="text-xs text-tenue">Solo el dueño del repo puede invitar colaboradores en GitHub. Pídele que invite a esta persona cuando se mergee el PR.</p>
        )}

        {errorGeneral && <Aviso tipo="error">{errorGeneral}</Aviso>}
      </form>
    </Dialogo>
  )
}

// ── Editar miembro ────────────────────────────────────────────────────────────

interface DialogoEditarProps {
  miembro: Miembro
  yo: Miembro | null
  equipo: Miembro[]
  alCerrar: () => void
}

export function DialogoEditar({ miembro, yo, equipo, alCerrar }: DialogoEditarProps) {
  const enviar = useEnviarPR()
  const mostrar = useNotificaciones((s) => s.mostrar)
  const idForm = useId()
  const campos = camposEditables(yo, miembro)
  const esYo = yo !== null && yo.usuario.toLowerCase() === miembro.usuario.toLowerCase()

  const [nombre, setNombre] = useState(miembro.nombre)
  const [rol, setRol] = useState<Rol>(miembro.rol)
  const [activo, setActivo] = useState(miembro.activo)
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)

  const bloqueo = (campo: 'rol' | 'activo'): string | null => {
    if (campos.includes(campo)) return null
    if (esYo && yo?.rol === 'admin') return campo === 'rol' ? 'No puedes quitarte el rol de admin a ti mismo.' : 'No puedes desactivarte a ti mismo.'
    return campo === 'rol' ? 'Solo un admin puede cambiar el rol.' : 'Solo un admin puede activar o desactivar a alguien.'
  }

  const cambios: Partial<Pick<Miembro, 'nombre' | 'rol' | 'activo'>> = {
    ...(nombre.trim() !== miembro.nombre && { nombre }),
    ...(rol !== miembro.rol && { rol }),
    ...(activo !== miembro.activo && { activo }),
  }
  const partes = [
    cambios.rol !== undefined && `cambiar rol de @${miembro.usuario} a ${cambios.rol}`,
    cambios.activo !== undefined && (cambios.activo ? `reactivar a @${miembro.usuario}` : `desactivar a @${miembro.usuario}`),
    cambios.nombre !== undefined && `renombrar a @${miembro.usuario}`,
  ].filter((p): p is string => typeof p === 'string')
  const errorNombre = nombre.trim() ? null : 'El nombre no puede quedar vacío.'

  function confirmar(e: FormEvent) {
    e.preventDefault()
    setErrorGeneral(null)
    if (errorNombre || partes.length === 0) return
    try {
      actualizarMiembro(equipo, miembro.usuario, cambios) // validación inmediata con los datos en pantalla
    } catch (err) {
      setErrorGeneral(mensajeDe(err))
      return
    }
    enviar.mutate((ctx) => planDeEquipoActual(ctx, (actual) => actualizarMiembro(actual, miembro.usuario, cambios), enumerar(partes)), {
      onSuccess: (pr) => {
        alCerrar()
        mostrar({
          tipo: 'exito',
          titulo: `PR #${pr.numero} abierto`,
          detalle: (
            <>
              Cuando se mergee se actualizan equipo.json y CODEOWNERS. <EnlaceExterno href={pr.url}>Ver PR</EnlaceExterno>
            </>
          ),
        })
      },
      onError: (err) => setErrorGeneral(`No se pudo abrir el PR. ${err.message}`),
    })
  }

  return (
    <Dialogo
      abierto
      alCerrar={alCerrar}
      titulo={esYo ? 'Editar tu registro' : `Editar a ${miembro.nombre}`}
      descripcion={`@${miembro.usuario} · mockups/${miembro.socio}/. Los cambios se envían como PR.`}
      pie={
        <>
          <Boton variante="secundario" onClick={alCerrar}>
            Cancelar
          </Boton>
          <Boton
            type="submit"
            form={idForm}
            variante="primario"
            cargando={enviar.isPending}
            disabled={partes.length === 0 || errorNombre !== null}
            icono={<GitPullRequestArrow className="size-4" />}
          >
            Abrir PR
          </Boton>
        </>
      }
    >
      <form id={idForm} onSubmit={confirmar} noValidate className="space-y-4">
        <CampoTexto
          etiqueta="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          disabled={!campos.includes('nombre')}
          error={errorNombre}
        />
        <CampoSelect
          etiqueta="Rol"
          value={rol}
          onChange={(e) => setRol(e.target.value === 'admin' ? 'admin' : 'socio')}
          disabled={bloqueo('rol') !== null}
          ayuda={bloqueo('rol') ?? (rol === 'admin' ? 'Gestiona el equipo, publica y edita cualquier carpeta.' : 'Edita solo los mockups de su carpeta.')}
        >
          <option value="socio">Socio</option>
          <option value="admin">Admin</option>
        </CampoSelect>
        <Interruptor
          etiqueta="Activo"
          activo={activo}
          alCambiar={setActivo}
          disabled={bloqueo('activo') !== null}
          ayuda={
            bloqueo('activo') ??
            (activo
              ? 'Puede proponer cambios desde el panel y es dueño de su carpeta en CODEOWNERS.'
              : `Deja de ser dueño de mockups/${miembro.socio}/ en CODEOWNERS. Sus mockups se conservan.`)
          }
        />
        {partes.length > 0 && (
          <p className="text-sm text-tenue">
            El PR se titulará: <span className="text-tinta">chore(equipo): {enumerar(partes)}</span>
          </p>
        )}
        {errorGeneral && <Aviso tipo="error">{errorGeneral}</Aviso>}
      </form>
    </Dialogo>
  )
}
