# Administración del repo

Para quien mantiene `codecorex-mockups`: configuración en GitHub, gestión del equipo y cómo funciona el
engranaje por dentro. La guía para socios está en el [README](../README.md).

---

## 1. Configuración en GitHub

Repo: https://github.com/CodeCorex-RD/codecorex-mockups (público, cuenta personal **CodeCorex-RD**).

| Ajuste | Estado | Dónde |
| --- | --- | --- |
| Repo público, sin wiki ni projects | Hecho | Settings → General |
| Solo *Squash merging*, título y cuerpo del PR como mensaje | Hecho | Settings → General → Pull Requests |
| *Automatically delete head branches* | Hecho | Settings → General → Pull Requests |
| GitHub Pages con fuente **GitHub Actions** | Hecho | Settings → Pages |
| Ruleset **"Proteger main"** (1 aprobación, check `validate`, sin force push ni borrado, solo squash) | Creado **desactivado** | Settings → Rules → Rulesets |
| Primer push a `main` | Pendiente | |
| Activar el ruleset | Pendiente, **justo después del primer push** | Settings → Rules → Rulesets → Proteger main → Enforcement: Active |
| Invitar a los socios como colaboradores (rol *Write*) | Pendiente | Settings → Collaborators → Add people |
| Usuarios reales en `equipo.json` | Pendiente | Ver sección 2 |

El ruleset está desactivado porque, activo, bloquearía el push inicial directo a `main`. Por línea de
comandos se activa así:

```bash
gh api -X PUT repos/CodeCorex-RD/codecorex-mockups/rulesets/28315941 -f enforcement=active
```

> **No actives "Require review from Code Owners".** Cada socio es el único dueño de su carpeta y GitHub no
> deja aprobar el propio PR, así que sus PRs quedarían bloqueados. CODEOWNERS sirve para pedir revisión
> automáticamente, no como candado.

### Cuenta personal u organización

El repo está en una cuenta personal. Funciona, pero tiene dos limitaciones:

- Los colaboradores no pueden usar tokens *fine-grained* sobre un repo de otra cuenta personal. Por eso el
  panel les pide un token clásico con `public_repo`.
- Los permisos son más limitados: solo hay colaboradores con *Write*, sin equipos ni roles intermedios.

Si más adelante creáis una **organización** (gratis en https://github.com/organizations/new), se puede
transferir el repo: **Settings → General → Transfer**. Cambia la URL de Pages a
`https://<org>.github.io/codecorex-mockups/`. Actualiza los enlaces del README y del login del panel (el
panel detecta el repo solo cuando se abre desde `*.github.io`).

---

## 2. Equipo: altas, bajas y roles

`equipo.json` es la fuente de verdad: de ahí salen los permisos de cada PR, `CODEOWNERS`, los nombres de la
galería y los perfiles del panel.

| Campo | Qué es |
| --- | --- |
| `usuario` | Usuario de GitHub, sin `@`. Único (no distingue mayúsculas). |
| `nombre` | Nombre visible. |
| `socio` | Carpeta `mockups/<socio>/`. Slug único; `admin` y `gallery` están reservados. |
| `rol` | `"admin"` o `"socio"`. Tiene que haber al menos un admin activo. |
| `activo` | `false` para quien deja el proyecto: sus mockups siguen publicados, pero no puede abrir PRs. |

### Puesta en marcha: carpetas con el usuario de GitHub

Las carpetas empiezan como `socio-1..4` con usuarios provisionales. Para que cada carpeta se llame como el
usuario de GitHub de su dueño, **antes de compartir enlaces** (la carpeta forma parte de la URL publicada):

1. Pon los usuarios y nombres reales en `equipo.json`, y quién es admin.
2. Renombra todo de una vez:

   ```bash
   npm run renombrar-socios -- --simular   # muestra qué va a cambiar
   npm run renombrar-socios                # mockups/socio-1/ → mockups/<usuario>/, mockups.json, equipo.json y CODEOWNERS
   npm run validar
   ```

   La carpeta es el usuario en minúsculas. Si un usuario choca con un nombre reservado (`admin`, `gallery`)
   o no te gusta, renombra ese caso a mano: `node scripts/renombrar-socios.mjs --de socio-3 --a otro-nombre`.
3. Abre un PR con el resultado. Como toca carpetas de todos, lo abre un admin.

Para socios que se incorporen después, el panel (**Equipo → Añadir socio**) ya propone su usuario como
carpeta.

### Altas, bajas y cambios de rol

**Desde el panel** (lo más cómodo): **Equipo → Añadir socio** o **Editar**. Genera un PR con `equipo.json`,
`CODEOWNERS` y la carpeta `mockups/<socio>/.gitkeep`. Si eres dueño del repo, puede enviar también la
invitación de colaborador.

**A mano:**

1. Edita `equipo.json`.
2. Si es un socio nuevo, crea `mockups/<socio>/.gitkeep`.
3. `npm run codeowners` y `npm run validar`.
4. PR con los cambios.
5. Invítalo como colaborador (Settings → Collaborators). Para una baja, quítalo de ahí también: desactivarlo
   en `equipo.json` no le quita el acceso al repo.

---

## 3. Cómo funciona por dentro

```
codecorex-mockups/
├── index.html, gallery/        # galería pública (vanilla, sin dependencias)
├── admin/                      # panel (Vite + React + TS + Tailwind + TanStack Query), se publica en /admin/
├── mockups/<socio>/<empresa>/  # un mockup por carpeta
├── mockups.json                # manifiesto: { socio, empresa, rubro, titulo, ruta, estado }
├── equipo.json                 # { usuario, nombre, socio, rol, activo }
├── plantillas/html/            # punto de partida HTML/CSS/JS
├── plantillas/vite-react-ts/   # punto de partida Vite + React + TS (HashRouter, base './')
├── scripts/                    # Node sin dependencias
│   ├── new-mockup.mjs          # npm run nuevo
│   ├── validate-manifest.mjs   # npm run validar: mockups.json ↔ carpetas
│   ├── validate-equipo.mjs     # npm run validar: equipo.json, carpetas de socio y CODEOWNERS
│   ├── codeowners.mjs          # npm run codeowners
│   ├── renombrar-socios.mjs    # npm run renombrar-socios: carpeta de socio = usuario de GitHub
│   ├── check-permissions.mjs   # en cada PR: el autor solo toca lo que su rol permite
│   ├── build-site.mjs          # npm run build (lo usan también los workflows)
│   └── lib.mjs                 # utilidades comunes (generarCodeowners, crearDesdePlantilla…)
├── docs/ADMINISTRACION.md      # este archivo
└── .github/
    ├── workflows/deploy.yml    # push a main / manual → GitHub Pages
    ├── workflows/validate.yml  # cada PR
    ├── pull_request_template.md
    └── CODEOWNERS              # generado desde equipo.json
```

### Build (`scripts/build-site.mjs`)

- Recorre `mockups/*/*/`:
  - con `package.json` → `npm ci && npm run build -- --base=./` y copia `dist/` a `_site/<socio>/<empresa>/`;
  - sin `package.json` → copia la carpeta tal cual (sin `node_modules`, `.env*` ni `.gitkeep`).
- Comprueba que **todos** los `.html` publicados de cada mockup tengan `noindex`.
- Si existe `admin/package.json`, compila el panel y lo copia a `_site/admin/`.
- Copia `index.html`, `gallery/`, `mockups.json` y `equipo.json` a `_site/`.
- Si algo falla, sigue con lo demás y termina en error. En Actions cada fallo es una anotación:
  `Falló el mockup <socio>/<empresa>`, `Falló el panel admin` o `Falló la plantilla <plantilla>`.
  El panel lee esas anotaciones en **Despliegues**.
- `--out` solo acepta una carpeta propia dentro del repo, porque se borra antes de empezar.

```bash
node scripts/build-site.mjs                                 # todo → _site/
node scripts/build-site.mjs --only socio-2/empresa-c        # solo uno
node scripts/build-site.mjs --only admin                    # solo el panel
node scripts/build-site.mjs --changed-since origin/main     # lo mismo que en un PR
node scripts/build-site.mjs --plantillas                    # además, prueba las plantillas
node scripts/check-permissions.mjs --author usuario2 --base origin/main
```

### Validar PR (`validate.yml`)

1. `mockups.json` ↔ carpetas.
2. `equipo.json` y que `CODEOWNERS` coincida byte a byte.
3. Permisos: el autor del PR solo cambia lo que su rol permite, con los roles del `equipo.json` de la
   base. Un socio no puede darse admin en su propio PR.
4. Compila solo lo que cambió: los mockups tocados; el panel, si cambió `admin/`; las plantillas, si
   cambiaron, creando un mockup temporal. Si cambian `scripts/` o los workflows, compila todo.

> El check de permisos **ayuda, pero no es un candado**: en `pull_request`, el workflow y los scripts se
> ejecutan desde la rama del PR, así que alguien podría modificarlos. La protección real es la **revisión
> obligatoria**. Los cambios en `.github/` y `scripts/` piden revisión a los admins por CODEOWNERS: revísalos
> con más cuidado.

### Deploy (`deploy.yml`)

En cada push a `main` y con *Run workflow* (o **Publicar ahora** en el panel). Valida, compila todo y publica
con `upload-pages-artifact` + `deploy-pages`. Solo el job `deploy` tiene `pages: write` e `id-token: write`.
Si falla, sigue publicada la versión anterior.

### Panel (`admin/`)

- **Sin servidor propio.** GitHub es el backend: lee con la API REST y cada cambio es una rama + commit +
  PR creados con la Git Data API (`src/github/crearPR.ts`). Nada va directo a `main`.
- **Autenticación**: token personal del usuario, guardado solo en su navegador (`sessionStorage`, o
  `localStorage` si marca "Recordar").
- **Borrador de mockups** (`src/estado/borrador.ts`): guarda operaciones (alta, edición, baja), no el JSON
  resultante. Al enviar se reaplican sobre el `mockups.json` actual de `main` para no pisar cambios ajenos.
- **Altas desde plantilla**: `src/lib/plantilla.ts` replica byte a byte `crearDesdePlantilla` de
  `scripts/lib.mjs`, y `src/lib/equipo.ts` replica `generarCodeowners`. Hay tests que comparan ambas
  salidas. **Si cambias el formato en un sitio, cámbialo en el otro.**
- **Desarrollo local:**

  ```bash
  npm --prefix admin install
  npm run panel                      # http://localhost:5174
  npm --prefix admin test            # tests (Vitest)
  npm --prefix admin run coverage    # cobertura (mínimo 80 % en lib/, github/ y el borrador)
  ```

---

## 4. Notas y decisiones pendientes

- **Node 20 está fuera de soporte desde abril de 2026.** Los workflows usan Node 20 porque así se
  especificó al crear el repo. Por eso las plantillas y el panel fijan dependencias compatibles
  (`react-router@7`, `vitest@4`, `jsdom@26`, `msw@2`). Recomendación: subir los workflows a Node 22 o 24 LTS
  y después actualizar esas dependencias.
- **Indexación**: todas las páginas llevan `noindex`. En un sitio de proyecto GitHub ignora un `robots.txt`
  propio (solo cuenta el de la raíz del dominio).
- **Repo privado**: GitHub Pages gratis solo funciona con repos públicos. Para hacerlo privado, conecta este
  mismo repo a **Vercel** o **Cloudflare Pages**:
  - build: `node scripts/build-site.mjs`
  - salida: `_site`
  - Node 20 o superior

  `validate.yml` sigue sirviendo igual y `deploy.yml` se puede borrar. Con Cloudflare Access el sitio
  queda protegido con login.
- **Renombrar un socio o una empresa** cambia su URL publicada. Cambia carpeta, registros de
  `mockups.json`/`equipo.json` y `npm run codeowners` en el mismo PR.
