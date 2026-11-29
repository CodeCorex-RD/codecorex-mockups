// Diálogos de alta, edición y baja de mockups. Ninguno escribe en GitHub: añaden operaciones al borrador.
import { Code2, FileCode2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { usePlantilla } from '../../datos/consultas.ts'
import { useBorrador } from '../../estado/borrador.ts'
import { cn } from '../../lib/cn.ts'
import { rubroDeEmpresa, versionesDeEmpresa } from '../../lib/manifiesto.ts'
import { TIPOS_PLANTILLA } from '../../lib/plantilla.ts'
import type { Estado, Miembro, Mockup, TipoPlantilla } from '../../lib/tipos.ts'
import { SLUG } from '../../lib/validacion.ts'
import { useNotificaciones } from '../../ui/avisos.tsx'
import { Boton } from '../../ui/Boton.tsx'
import { CampoSelect, CampoTexto } from '../../ui/Campo.tsx'
import { Dialogo } from '../../ui/Dialogo.tsx'
import { Aviso } from '../../ui/piezas.tsx'

const AVISO_BORRADOR = 'Queda en "cambios sin enviar". Envíalos como PR desde la barra de abajo.'

// ── Nuevo ───────────────────────────────────────────────────────────────────
interface NuevoProps {
  abierto: boolean
  alCerrar: () => void
  vista: Mockup[]
  /** Socios para los que puedes crear (uno si eres socio, todos si eres admin). */
  miembros: Miembro[]
}

export function DialogoNuevoMockup({ abierto, alCerrar, vista, miembros }: NuevoProps) {
  const agregar = useBorrador((s) => s.agregar)
  const mostrar = useNotificaciones((s) => s.mostrar)
  const [socio, setSocio] = useState(miembros[0]?.socio ?? '')
  const [empresa, setEmpresa] = useState('')
  const [rubro, setRubro] = useState('')
  const [titulo, setTitulo] = useState('')
  const [tipo, setTipo] = useState<TipoPlantilla>('html')
  const [enviado, setEnviado] = useState(false)
  // Precarga la plantilla para que el envío posterior sea inmediato y detectar a tiempo si falta en el repo.
  const plantilla = usePlantilla(tipo, abierto)

  const empresas = [...new Set(vista.map((m) => m.empresa))].sort()
  const otras = versionesDeEmpresa(vista, empresa).filter((m) => m.socio !== socio)
  const rubroExistente = rubroDeEmpresa(vista, empresa)

  const errores = {
    socio: socio ? null : 'Elige un socio.',
    empresa: !empresa
      ? 'Escribe el identificador de la empresa.'
      : !SLUG.test(empresa)
        ? 'Solo minúsculas, números y guiones, sin espacios ni tildes (p. ej. veterinaria-san-roque).'
        : vista.some((m) => m.socio === socio && m.empresa === empresa)
          ? `Ya existe mockups/${socio}/${empresa}/.`
          : null,
    rubro: rubro.trim() ? null : 'Escribe el rubro (p. ej. Veterinaria).',
    titulo: titulo.trim() ? null : 'Escribe el título que se verá en la galería.',
  }
  const valido = Object.values(errores).every((e) => e === null)

  function reiniciar() {
    setEmpresa('')
    setRubro('')
    setTitulo('')
    setTipo('html')
    setEnviado(false)
  }

  function enviar(e: FormEvent) {
    e.preventDefault()
    setEnviado(true)
    if (!valido) return
    agregar({ tipo, socio, empresa, rubro: rubro.trim(), titulo: titulo.trim() })
    mostrar({ tipo: 'exito', titulo: `Mockup ${socio}/${empresa} añadido`, detalle: AVISO_BORRADOR })
    reiniciar()
    alCerrar()
  }

  const err = (campo: keyof typeof errores) => (enviado ? errores[campo] : null)

  return (
    <Dialogo
      abierto={abierto}
      alCerrar={alCerrar}
      titulo="Nuevo mockup"
      descripcion="Se crea la carpeta desde la plantilla y su registro en mockups.json con estado «en progreso»."
      ancho="lg"
      pie={
        <>
          <Boton onClick={alCerrar}>Cancelar</Boton>
          <Boton type="submit" form="form-nuevo-mockup" variante="primario">
            Añadir mockup
          </Boton>
        </>
      }
    >
      <form id="form-nuevo-mockup" onSubmit={enviar} className="grid gap-4 sm:grid-cols-2" noValidate>
        <CampoSelect etiqueta="Socio" value={socio} onChange={(e) => setSocio(e.target.value)} disabled={miembros.length <= 1} error={err('socio')}>
          {miembros.map((m) => (
            <option key={m.socio} value={m.socio}>
              {m.nombre} ({m.socio})
            </option>
          ))}
        </CampoSelect>
        <CampoTexto
          etiqueta="Empresa"
          value={empresa}
          onChange={(e) => {
            const v = e.target.value.toLowerCase().replace(/\s+/g, '-')
            setEmpresa(v)
            const existente = rubroDeEmpresa(vista, v)
            if (existente && !rubro) setRubro(existente)
          }}
          list="empresas-existentes"
          placeholder="empresa-c"
          autoComplete="off"
          spellCheck={false}
          error={err('empresa')}
          ayuda="Identificador en la URL. Usa el mismo que otro socio para comparar versiones."
        />
        <datalist id="empresas-existentes">
          {empresas.map((e) => (
            <option key={e} value={e} />
          ))}
        </datalist>
        <CampoTexto etiqueta="Rubro" value={rubro} onChange={(e) => setRubro(e.target.value)} placeholder="Veterinaria" error={err('rubro')} />
        <CampoTexto
          etiqueta="Título en la galería"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Veterinaria San Roque: turnos online"
          error={err('titulo')}
        />

        <fieldset className="sm:col-span-2">
          <legend className="mb-1.5 text-sm font-medium">Plantilla</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {(Object.keys(TIPOS_PLANTILLA) as TipoPlantilla[]).map((t) => (
              <label
                key={t}
                className={cn(
                  'flex cursor-pointer gap-3 rounded-lg border border-linea p-3 text-sm has-checked:border-acento has-checked:bg-acento-suave has-focus-visible:outline-2 has-focus-visible:outline-acento',
                )}
              >
                <input type="radio" name="tipo" value={t} checked={tipo === t} onChange={() => setTipo(t)} className="sr-only" />
                {t === 'html' ? <FileCode2 className="mt-0.5 size-5 shrink-0 text-acento" aria-hidden="true" /> : <Code2 className="mt-0.5 size-5 shrink-0 text-acento" aria-hidden="true" />}
                <span>
                  <span className="block font-medium">{TIPOS_PLANTILLA[t].nombre}</span>
                  <span className="block text-tenue">{TIPOS_PLANTILLA[t].descripcion}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {otras.length > 0 && (
          <Aviso tipo="info" className="sm:col-span-2">
            {otras.map((m) => m.socio).join(', ')} ya {otras.length === 1 ? 'tiene' : 'tienen'} una versión de {empresa}
            {rubroExistente ? ` (${rubroExistente})` : ''}. La galería las mostrará para comparar.
          </Aviso>
        )}
        {plantilla.error && (
          <Aviso tipo="error" className="sm:col-span-2" titulo="No pude leer la plantilla del repo">
            {plantilla.error.message}
          </Aviso>
        )}
      </form>
    </Dialogo>
  )
}

// ── Editar ──────────────────────────────────────────────────────────────────
export function DialogoEditarMockup({ mockup, alCerrar }: { mockup: Mockup | null; alCerrar: () => void }) {
  const actualizar = useBorrador((s) => s.actualizar)
  const mostrar = useNotificaciones((s) => s.mostrar)
  const [titulo, setTitulo] = useState(mockup?.titulo ?? '')
  const [rubro, setRubro] = useState(mockup?.rubro ?? '')
  const [estado, setEstado] = useState<Estado>(mockup?.estado ?? 'en progreso')

  if (!mockup) return null

  const cambios = {
    ...(titulo.trim() !== mockup.titulo && { titulo: titulo.trim() }),
    ...(rubro.trim() !== mockup.rubro && { rubro: rubro.trim() }),
    ...(estado !== mockup.estado && { estado }),
  }
  const hayCambios = Object.keys(cambios).length > 0
  const invalido = !titulo.trim() || !rubro.trim()

  function guardar(e: FormEvent) {
    e.preventDefault()
    if (!mockup || invalido || !hayCambios) return
    actualizar({ socio: mockup.socio, empresa: mockup.empresa }, cambios)
    mostrar({ tipo: 'exito', titulo: 'Cambio guardado en el borrador', detalle: AVISO_BORRADOR })
    alCerrar()
  }

  return (
    <Dialogo
      abierto
      alCerrar={alCerrar}
      titulo={`Editar ${mockup.socio}/${mockup.empresa}`}
      pie={
        <>
          <Boton onClick={alCerrar}>Cancelar</Boton>
          <Boton type="submit" form="form-editar-mockup" variante="primario" disabled={invalido || !hayCambios}>
            Guardar en el borrador
          </Boton>
        </>
      }
    >
      <form id="form-editar-mockup" onSubmit={guardar} className="space-y-4" noValidate>
        <CampoTexto etiqueta="Título en la galería" value={titulo} onChange={(e) => setTitulo(e.target.value)} error={titulo.trim() ? null : 'El título no puede quedar vacío.'} />
        <CampoTexto
          etiqueta="Rubro"
          value={rubro}
          onChange={(e) => setRubro(e.target.value)}
          error={rubro.trim() ? null : 'El rubro no puede quedar vacío.'}
          ayuda="Si otro socio hace la misma empresa, usad el mismo rubro."
        />
        <CampoSelect etiqueta="Estado" value={estado} onChange={(e) => setEstado(e.target.value === 'listo' ? 'listo' : 'en progreso')}>
          <option value="en progreso">En progreso</option>
          <option value="listo">Listo</option>
        </CampoSelect>
      </form>
    </Dialogo>
  )
}

// ── Eliminar ────────────────────────────────────────────────────────────────
export function DialogoEliminarMockups({ mockups, alCerrar, alConfirmar }: { mockups: Mockup[]; alCerrar: () => void; alConfirmar: () => void }) {
  const eliminar = useBorrador((s) => s.eliminar)
  const mostrar = useNotificaciones((s) => s.mostrar)
  if (mockups.length === 0) return null

  function confirmar() {
    for (const m of mockups) eliminar({ socio: m.socio, empresa: m.empresa })
    mostrar({
      tipo: 'exito',
      titulo: mockups.length === 1 ? 'Eliminación añadida al borrador' : `${mockups.length} eliminaciones añadidas al borrador`,
      detalle: AVISO_BORRADOR,
    })
    alConfirmar()
  }

  return (
    <Dialogo
      abierto
      alCerrar={alCerrar}
      titulo={mockups.length === 1 ? '¿Eliminar este mockup?' : `¿Eliminar ${mockups.length} mockups?`}
      descripcion="Se borran su carpeta y su registro cuando se mergee el PR. Hasta entonces puedes quitar el cambio del borrador."
      pie={
        <>
          <Boton onClick={alCerrar}>Cancelar</Boton>
          <Boton variante="peligro" onClick={confirmar}>
            Eliminar
          </Boton>
        </>
      }
    >
      <ul className="list-inside list-disc text-sm">
        {mockups.map((m) => (
          <li key={`${m.socio}/${m.empresa}`}>
            <span className="font-medium">{m.titulo}</span> <span className="text-tenue">(mockups/{m.socio}/{m.empresa}/)</span>
          </li>
        ))}
      </ul>
    </Dialogo>
  )
}
