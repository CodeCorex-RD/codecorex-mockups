import { useQueryClient } from '@tanstack/react-query'
import { KeyRound } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { obtenerRepo, obtenerUsuario } from '../github/api.ts'
import { crearCliente } from '../github/cliente.ts'
import { repoRecordado, useSesion } from '../estado/sesion.ts'
import { detectarRepo, parsearRepo, textoRepo } from '../lib/repo.ts'
import { Boton } from '../ui/Boton.tsx'
import { CampoTexto } from '../ui/Campo.tsx'
import { Aviso, EnlaceExterno } from '../ui/piezas.tsx'

const URL_TOKEN_CLASICO =
  'https://github.com/settings/tokens/new?scopes=public_repo&description=Panel%20Codecorex%20mockups'
const URL_TOKEN_FINO = 'https://github.com/settings/personal-access-tokens/new'

export function Login() {
  const iniciar = useSesion((s) => s.iniciar)
  const qc = useQueryClient()
  const repoInicial = detectarRepo(window.location) ?? repoRecordado()
  const [repoTexto, setRepoTexto] = useState(repoInicial ? textoRepo(repoInicial) : '')
  const [token, setToken] = useState('')
  const [recordar, setRecordar] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [comprobando, setComprobando] = useState(false)

  async function entrar(e: FormEvent) {
    e.preventDefault()
    setError(null)
    const repo = parsearRepo(repoTexto)
    if (!repo) {
      setError('Escribe el repo como cuenta/repositorio, por ejemplo CodeCorex-RD/codecorex-mockups.')
      return
    }
    if (!token.trim()) {
      setError('Pega tu token de GitHub.')
      return
    }
    setComprobando(true)
    try {
      const cliente = crearCliente({ token: token.trim() })
      await obtenerUsuario(cliente)
      await obtenerRepo(cliente, repo)
      qc.clear()
      iniciar({ token: token.trim(), repo }, recordar)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo comprobar el token.')
    } finally {
      setComprobando(false)
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <p className="font-semibold text-acento">Codecorex</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Panel de mockups</h1>
          <p className="mt-1 text-sm text-tenue">
            Entra con un token de GitHub. Todo lo que cambies aquí se convierte en un PR que otro socio revisa antes de publicarse.
          </p>
        </div>

        <form onSubmit={entrar} className="space-y-4 rounded-xl border border-linea bg-superficie p-5" noValidate>
          <CampoTexto
            etiqueta="Repositorio"
            value={repoTexto}
            onChange={(e) => setRepoTexto(e.target.value)}
            placeholder="CodeCorex-RD/codecorex-mockups"
            autoComplete="off"
            spellCheck={false}
          />
          <CampoTexto
            etiqueta="Token de GitHub"
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="ghp_… o github_pat_…"
            autoComplete="off"
            spellCheck={false}
            ayuda={
              <>
                Si eres colaborador del repo: <EnlaceExterno href={URL_TOKEN_CLASICO}>token clásico con permiso public_repo</EnlaceExterno>. Si eres el
                dueño también sirve un <EnlaceExterno href={URL_TOKEN_FINO}>token fine-grained</EnlaceExterno> con Contents, Pull requests y Actions en
                lectura y escritura.
              </>
            }
          />
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" checked={recordar} onChange={(e) => setRecordar(e.target.checked)} className="mt-0.5 size-4 accent-acento" />
            <span>
              Recordar en este dispositivo
              <span className="block text-xs text-tenue">Si no lo marcas, el token se borra al cerrar la pestaña.</span>
            </span>
          </label>

          {error && <Aviso tipo="error">{error}</Aviso>}

          <Boton type="submit" variante="primario" className="w-full" cargando={comprobando} icono={<KeyRound className="size-4" />}>
            Entrar
          </Boton>
        </form>

        <p className="mt-4 text-xs text-tenue">
          El token solo se guarda en este navegador y solo se envía a api.github.com. Puedes revocarlo cuando quieras desde los ajustes de GitHub.
        </p>
      </div>
    </main>
  )
}
