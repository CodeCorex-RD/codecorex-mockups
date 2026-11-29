# codecorex-mockups

Aquí viven los mockups de landing page / servicio web que hacemos en Codecorex para las empresas del
análisis de mercado. Somos 4 socios y cada uno hace 5 mockups. Son solo mockups: no hay backend.

| Qué | Dónde |
| --- | --- |
| Galería con todos los mockups | https://codecorex-rd.github.io/codecorex-mockups/ |
| Un mockup concreto | `https://codecorex-rd.github.io/codecorex-mockups/<socio>/<empresa>/` |
| Panel de administración | https://codecorex-rd.github.io/codecorex-mockups/admin/ |
| Repo | https://github.com/CodeCorex-RD/codecorex-mockups |

> `socio-1..4` y `usuario1..4` son provisionales. Cuando empecemos, cada carpeta de socio pasará a llamarse
> como su usuario de GitHub (`mockups/<tu-usuario>/`). En esta guía, `<socio>` es el nombre de tu carpeta.

**Índice**

1. [Primer día: accesos e instalación](#1-primer-día-accesos-e-instalación)
2. [Cómo trabajamos (resumen)](#2-cómo-trabajamos-resumen)
3. [Opción A: desde el panel, sin instalar nada](#3-opción-a-desde-el-panel-sin-instalar-nada)
4. [Opción B: desde tu ordenador, paso a paso](#4-opción-b-desde-tu-ordenador-paso-a-paso)
5. [Pautas de trabajo](#5-pautas-de-trabajo)
6. [Revisar el PR de otro socio](#6-revisar-el-pr-de-otro-socio)
7. [Roles y permisos](#7-roles-y-permisos)
8. [Errores frecuentes](#8-errores-frecuentes)
9. [Preguntas frecuentes](#9-preguntas-frecuentes)

Si administras el repo, lee también [docs/ADMINISTRACION.md](docs/ADMINISTRACION.md).

---

## 1. Primer día: accesos e instalación

### Accesos (te los da un admin)

1. **Invitación al repo.** Te llega por correo y en https://github.com/notifications. Acéptala: sin ella no
   puedes subir ramas ni abrir PRs.
2. **Tu registro en `equipo.json`.** El admin te añade con tu usuario de GitHub, tu nombre, tu carpeta
   (`socio-2`, por ejemplo) y tu rol. Es lo que te da permiso para tocar tu carpeta. Puedes comprobarlo en
   el archivo [`equipo.json`](equipo.json).

### Instalación (solo si vas a trabajar desde tu ordenador)

Necesitas:

| Herramienta | Para qué | Cómo comprobarlo |
| --- | --- | --- |
| [Git](https://git-scm.com/downloads) | Bajar el repo y subir tus cambios | `git --version` |
| [Node.js](https://nodejs.org/) 20 o superior (la versión LTS sirve) | Crear mockups, compilar y ver la galería en local | `node -v` |
| Un editor, por ejemplo [VS Code](https://code.visualstudio.com/) | Editar los archivos | |

En Windows, los comandos de esta guía funcionan en **PowerShell** y en **Git Bash**.

Configura tu nombre en Git (una sola vez) y clona el repo:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "el-correo-de-tu-cuenta-de-github@ejemplo.com"

git clone https://github.com/CodeCorex-RD/codecorex-mockups.git
cd codecorex-mockups
```

Comprueba que todo funciona:

```bash
npm run build   # valida y genera el sitio en _site/ (la primera vez tarda un poco más)
npm run ver     # abre la galería en http://localhost:3000
```

Si la galería carga, ya puedes empezar. Para salir del servidor, pulsa `Ctrl + C`.

---

## 2. Cómo trabajamos (resumen)

```
 tu mockup en una rama ──► Pull Request ──► revisión de otro socio + validación automática ──► merge ──► publicado
```

- Cada mockup vive en **su carpeta**: `mockups/<tu socio>/<empresa>/`, y tiene **un registro** en
  `mockups.json` (título, rubro y estado).
- **Nada va directo a `main`.** Todo cambio entra por un Pull Request (PR) que revisa y aprueba otro socio.
- Al abrir el PR, GitHub **valida automáticamente** que todo esté en orden y que compile.
- Al mergear, el sitio se **publica solo** en 1 o 2 minutos.

Hay dos formas de hacerlo, y puedes combinarlas:

| | Opción A: panel | Opción B: tu ordenador |
| --- | --- | --- |
| Crear el mockup (carpeta + registro) | ✓ | ✓ (`npm run nuevo`) |
| Cambiar título, rubro o estado | ✓ | ✓ (editando `mockups.json`) |
| **Diseñar el mockup** (HTML, CSS, React…) | ✗ | ✓ |
| Ver despliegues, actividad y equipo | ✓ | En GitHub |
| Necesita instalar algo | No | Git y Node |

Lo normal es: **crear el mockup desde el panel o con `npm run nuevo`, diseñarlo en tu ordenador y marcarlo
como listo** desde cualquiera de los dos.

---

## 3. Opción A: desde el panel, sin instalar nada

Panel: **https://codecorex-rd.github.io/codecorex-mockups/admin/**

### Entrar

El panel usa tu cuenta de GitHub a través de un **token personal**. Todo lo que haces se convierte en un PR
a tu nombre.

1. Crea un token en GitHub: **[Generar token clásico](https://github.com/settings/tokens/new?scopes=public_repo&description=Panel%20Codecorex%20mockups)**.
   - *Note*: algo como "Panel Codecorex".
   - *Expiration*: 90 días está bien. Cuando caduque, crea otro.
   - *Scopes*: marca solo **`public_repo`** (el enlace ya lo deja marcado).
   - Pulsa **Generate token** y copia el valor (`ghp_…`). GitHub no te lo vuelve a mostrar.
2. En el panel, deja el repositorio como `CodeCorex-RD/codecorex-mockups`, pega el token y pulsa **Entrar**.
3. Marca **Recordar en este dispositivo** solo en tu propio ordenador. Si no lo marcas, el token se borra al
   cerrar la pestaña.

> ¿Por qué un token clásico? El repo pertenece a la cuenta CodeCorex-RD y GitHub no deja usar tokens
> *fine-grained* sobre repos de otra cuenta personal. El permiso `public_repo` solo da acceso a repos
> públicos. Si pierdes el token o crees que alguien lo ha visto, revócalo en
> https://github.com/settings/tokens.

### Qué hay en cada sección

| Sección | Para qué sirve |
| --- | --- |
| **Resumen** | Progreso de cada socio hacia sus 5 mockups, PRs pendientes de revisión, última publicación y actividad reciente. |
| **Mockups** | Lista con filtros. Puedes **crear** un mockup desde plantilla, **editar** título, rubro y estado, **eliminar**, marcar varios a la vez como listos y abrir o comparar los publicados. |
| **Despliegues** | Historial de validaciones de PR y publicaciones. Si algo falla, despliega la fila para ver **qué mockup falló y por qué**, con enlace al log completo. Los admins pueden lanzar una publicación manual. |
| **Actividad** | Quién hizo qué y cuándo: commits, PRs abiertos, mergeados y cerrados. Se puede filtrar por persona, socio y tipo. |
| **Equipo** | Ficha de cada socio con su progreso. Los admins dan de alta socios, cambian roles y desactivan a quien deje el proyecto. |
| **Mi perfil** | Tus datos, tus mockups, tus PRs, cambiar tu nombre, tema claro/oscuro y cerrar sesión. |

### Cómo se guardan los cambios: el borrador

Los cambios que haces en **Mockups** no se envían de uno en uno: se acumulan en una barra abajo, **"N
cambios sin enviar"**.

1. Haz todos los cambios que quieras: crear, editar, marcar como listo, eliminar.
2. Pulsa **Revisar y enviar**. Verás la lista y puedes quitar el que sobre.
3. Pulsa **Abrir PR**. El panel crea una rama, sube los cambios y abre el PR. Te muestra el enlace.
4. Pide revisión a otro socio (ver [sección 6](#6-revisar-el-pr-de-otro-socio)).

Si mientras tanto otro socio mergea algo, no pasa nada: tus cambios se aplican sobre la versión más
reciente.

> **Importante:** el panel crea la carpeta del mockup a partir de la plantilla, pero **el diseño se hace en
> tu ordenador** (opción B, desde el paso 3). Después de mergear el PR del panel, haz `git pull` para tener
> la carpeta en local.

---

## 4. Opción B: desde tu ordenador, paso a paso

### Paso 1. Crea una rama

Una rama por mockup, siempre partiendo de `main` actualizado:

```bash
git switch main
git pull
git switch -c mockup/<tu socio>/<empresa>      # ej.: mockup/socio-2/empresa-c
```

### Paso 2. Crea el mockup desde la plantilla

Si ya lo creaste desde el panel y está mergeado, sáltate este paso.

```bash
npm run nuevo
```

Te pregunta:

| Pregunta | Qué poner |
| --- | --- |
| Socio | Tu carpeta (`socio-2`) |
| Empresa | Identificador de la empresa (`empresa-c`): minúsculas, números y guiones, sin tildes ni espacios |
| Tipo | `html` (HTML/CSS/JS plano) o `vite` (React + TypeScript). Si dudas, `html` |
| Rubro | El rubro de la empresa (`Veterinaria`) |
| Título | Cómo se verá en la galería (`Veterinaria San Roque: turnos online`) |

Crea `mockups/<socio>/<empresa>/` desde la plantilla y añade tu registro a `mockups.json` con estado
`"en progreso"`.

> **¿Haces la misma empresa que otro socio?** Usa **exactamente el mismo identificador** de empresa (míralo
> en `mockups.json`). Así la galería las agrupa y muestra **Comparar versiones** para verlas lado a lado.

### Paso 3. Diseña

Trabaja **solo dentro de tu carpeta** `mockups/<socio>/<empresa>/`.

**Si es `html`:**

```bash
npx serve mockups/<socio>/<empresa>      # http://localhost:3000
```

- Edita `index.html`, `styles.css` y `app.js`. Puedes añadir páginas, imágenes y carpetas.
- Usa **rutas relativas**: `./img/logo.webp`, nunca `/img/logo.webp`. El sitio vive en una subcarpeta y
  las rutas que empiezan por `/` se rompen al publicar.

**Si es `vite`:**

```bash
cd mockups/<socio>/<empresa>
npm install
npm run dev                              # http://localhost:5173 con recarga automática
```

- El código está en `src/`. Puedes instalar paquetes con `npm install <paquete>` (por ejemplo Tailwind),
  siempre que funcionen con Node 20.
- No cambies `base: './'` en `vite.config.ts`.
- Para varias páginas usa el `HashRouter` que ya trae la plantilla (`/#/contacto`). Con `BrowserRouter`
  las páginas dan error 404 al recargar.
- Usa **npm**, no pnpm ni yarn, y commitea el `package-lock.json`: la publicación usa `npm ci` y falla sin él.

**En los dos casos:** deja el `<meta name="robots" content="noindex">` del `<head>` y ponlo en cada página
`.html` nueva. Si falta en alguna, el build falla y te dice en cuál.

### Paso 4. Pruébalo dentro de la galería

Desde la raíz del repo (cierra antes el `npm run dev` si lo tienes abierto):

```bash
npm run build     # mismo build que en producción
npm run ver       # http://localhost:3000
```

Revisa tu mockup desde la galería y en ancho de móvil (en el navegador: `F12` → icono de móvil, 375 px).

### Paso 5. Marca el estado

Mientras trabajas, tu registro dice `"estado": "en progreso"`. Cuando lo des por terminado, cámbialo a
`"listo"` en `mockups.json` o desde el panel. Del registro, el estado es lo único que se cambia a mano.

### Paso 6. Sube tus cambios y abre el PR

```bash
git add mockups/<socio>/<empresa> mockups.json
git commit -m "feat(socio-2): mockup de empresa-c"
git push -u origin mockup/<socio>/<empresa>
```

GitHub te muestra un enlace para crear el PR (también aparece un aviso amarillo en la página del repo).
Ábrelo **hacia `main`**, completa el checklist de la plantilla y en **Reviewers** (a la derecha) elige a otro
socio.

Se ejecuta **Validar PR**. Si sale una ✗ roja, entra en **Details**: el error dice qué falló y por qué
(ver [Errores frecuentes](#8-errores-frecuentes)). Corrige, haz commit y push en la misma rama, y se
vuelve a validar solo.

### Paso 7. Merge y publicación

- Con **1 aprobación** y la validación en verde, **quien abrió el PR** pulsa **Squash and merge**.
- La publicación tarda 1 o 2 minutos. Tu mockup queda en
  `https://codecorex-rd.github.io/codecorex-mockups/<socio>/<empresa>/`.
- Puedes seguir el progreso en la pestaña **Actions** o en **Despliegues** del panel.

### Actualizar un mockup ya publicado

Igual, sin el paso 2. Como la rama del primer PR suele seguir existiendo en tu ordenador, usa un sufijo:

```bash
git switch main
git pull
git switch -c mockup/<socio>/<empresa>-v2
```

---

## 5. Pautas de trabajo

### Ramas, commits y PRs

- **Un mockup, una rama, un PR.** Es más fácil de revisar y, si algo falla, no bloquea lo demás.
- Ramas: `mockup/<socio>/<empresa>` (o `-v2`, `-v3`… para actualizaciones).
- Mensajes de commit con [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/) y tu socio
  como ámbito:
  - `feat(socio-2): mockup de empresa-c`: mockup nuevo o sección nueva.
  - `fix(socio-2): menú móvil de empresa-c`: corrección.
  - `chore(socio-2): empresa-c pasa a listo`: estado, textos o ajustes menores.
- **Nunca** hagas push directo a `main` ni `git push --force` sobre ramas que ya tienen PR abierto.
- Antes de pedir revisión: `npm run build` en verde y el checklist del PR completado.

### Qué tocar y qué no

- **Sí:** tu carpeta `mockups/<tu socio>/` y tus registros de `mockups.json`.
- **No:** carpetas o registros de otros socios, `scripts/`, `gallery/`, `plantillas/`, `admin/`,
  `.github/`. La validación del PR lo bloquea. Si crees que hay que cambiar algo de ahí, pídeselo a un admin.
- **`CODEOWNERS` no se edita a mano**: se genera desde `equipo.json` con `npm run codeowners`.

### Contenido de los mockups

- **El repo y la web son públicos**, aunque no salgan en buscadores (`noindex`). No pongas nada que no
  pueda ver cualquiera con el enlace.
- **Nada de datos reales de personas**: teléfonos, correos o direcciones de clientes. Usa datos inventados.
- **Ni claves ni archivos `.env`.** No hay backend: los formularios solo simulan la respuesta.
- **Imágenes**: propias o de bancos con licencia libre ([Unsplash](https://unsplash.com/),
  [Pexels](https://www.pexels.com/)). Indica el origen en un comentario del HTML.
- Si usas el **nombre o el logo real** de la empresa, recuerda que es público y que todavía no somos su
  proveedor. Si dudas, consúltalo con el equipo antes de mergear.

### Calidad mínima antes de marcar "listo"

- Se ve bien en móvil (375 px) y en escritorio (1440 px), sin scroll horizontal.
- Sin errores en la consola del navegador (`F12` → Console).
- Sin "lorem ipsum": textos pensados para esa empresa y su cliente.
- Imágenes optimizadas: en WebP o AVIF siempre que puedas y, como referencia, menos de 300 KB cada una.
  Nada de vídeos pesados ni archivos de más de 5 MB.
- Accesibilidad básica: `alt` en las imágenes, contraste legible y los botones y enlaces se pueden usar con
  el teclado.
- Todos los enlaces y botones llevan a algún sitio o muestran una respuesta simulada.

---

## 6. Revisar el PR de otro socio

Cuando te pidan revisión (te llega una notificación, y en el panel aparece en **Resumen → Pendiente de
revisión**):

1. Abre el PR y mira que **Validar PR** esté en verde.
2. Mira el mockup: en la pestaña **Files changed**, o bájate la rama (`git fetch && git switch <rama>`) y
   haz `npm run build && npm run ver`.
3. Repasa la [calidad mínima](#calidad-mínima-antes-de-marcar-listo) y que solo toque la carpeta y los
   registros de su autor.
4. Deja comentarios concretos y con propuesta ("el botón de contacto no se ve en móvil; ¿lo subimos
   arriba?").
5. Termina con **Review changes**:
   - **Approve** si está bien, aunque haya detalles menores que pueda arreglar en otro PR;
   - **Request changes** si hay algo que impide publicarlo.

No apruebes tus propios PRs (GitHub no lo permite) ni mergees el PR de otra persona sin que te lo pida.

---

## 7. Roles y permisos

Quién es quién está en [`equipo.json`](equipo.json):

```json
{ "usuario": "usuario2", "nombre": "Socio 2", "socio": "socio-2", "rol": "socio", "activo": true }
```

| Rol | Puede |
| --- | --- |
| **socio** | Crear, editar y eliminar **sus** mockups (`mockups/<su socio>/` y sus registros de `mockups.json`) y cambiar su propio `nombre`. |
| **admin** | Todo lo anterior para cualquier socio, más gestionar el equipo, tocar la infraestructura y lanzar publicaciones manuales. |

Lo comprueban la validación de cada PR (aunque cambies tu rol en el mismo PR, se usan los roles de `main`) y
el panel, que solo te muestra las acciones que puedes hacer.

---

## 8. Errores frecuentes

| Mensaje o síntoma | Solución |
| --- | --- |
| La página sale en blanco o sin estilos al publicarla | Tienes rutas absolutas (`/algo`). Cámbialas a relativas (`./algo`). |
| `Falta <meta name="robots" content="noindex"> en: …` | Pon la meta etiqueta en el `<head>` de cada archivo de la lista. |
| `La carpeta mockups/… no tiene registro en mockups.json` | Creaste la carpeta a mano. Usa `npm run nuevo` o añade el registro. |
| `mockups.json[n] (…) no tiene carpeta` | Renombraste o borraste la carpeta. Corrige el registro. |
| `ruta "…" debería ser "socio-N/empresa-x/"` | La `ruta` es siempre `<socio>/<empresa>/`, con barra final. |
| `Tiene package.json pero no package-lock.json` | Ejecuta `npm install` en la carpeta del mockup y commitea el `package-lock.json`. |
| `Falló el mockup <socio>/<empresa>` | No compila. Ejecuta `npm run build` en la carpeta del mockup y lee el error. |
| `EPERM` / `EBUSY` en Windows al hacer `npm run build` | Cierra el `npm run dev` de ese mockup: tiene bloqueado `node_modules`. |
| `fatal: a branch named 'mockup/…' already exists` | Es la rama de un PR anterior. Usa `mockup/<socio>/<empresa>-v2`. |
| `No puedes cambiar <archivo>: como socio solo puedes tocar …` | Tu PR toca algo fuera de tu carpeta. Deshaz ese cambio o pídeselo a un admin. |
| `mockups.json: no puedes añadir, quitar ni modificar el registro …` | Cambiaste el registro de otro socio. Deja solo los cambios en los tuyos. |
| `equipo.json[n] (@…): no puedes cambiar "…"` | Como socio solo puedes cambiar el `nombre` de tu propio registro. |
| `@… no está en equipo.json como miembro activo` | Pide a un admin que te añada o te reactive. |
| `CODEOWNERS no coincide con equipo.json` | Ejecuta `npm run codeowners` y commitea el resultado junto con `equipo.json`. |
| Panel: *GitHub rechazó el token* | Caducó o lo revocaste. Crea otro (sección 3) y vuelve a entrar. |
| Panel: *Tu cuenta solo puede leer este repo* | No has aceptado la invitación al repo o aún no te la han enviado. |
| Panel: *Tu borrador ya no encaja con main* | Otro socio cambió o borró ese mockup. Quita ese cambio del borrador y vuelve a hacerlo. |
| `git push` pide usuario y contraseña | GitHub ya no acepta contraseñas. Instala [GitHub CLI](https://cli.github.com/) y ejecuta `gh auth login`, o usa el token como contraseña. |

---

## 9. Preguntas frecuentes

**¿Tengo que instalar algo para usar el panel?** No. Solo necesitas tu token de GitHub. Para diseñar el
mockup sí necesitas Git y Node (sección 1).

**¿Puedo usar Tailwind, Bootstrap o una librería de componentes?** Sí. En un mockup `vite`, con
`npm install`. En uno `html`, desde un CDN o copiando los archivos a tu carpeta.

**¿Cómo veo cómo quedó la versión de otro socio de la misma empresa?** En la galería, agrupa por
**Empresa** y pulsa **Comparar versiones**. Puedes cambiar entre vista de escritorio y de móvil.

**Mergeé y no veo el cambio.** Espera 1 o 2 minutos y recarga sin caché (`Ctrl + Shift + R`). Si sigue
igual, mira en **Despliegues** del panel o en la pestaña **Actions** si la publicación falló.

**¿Cómo borro un mockup?** Desde el panel (**Mockups** → papelera → **Revisar y enviar**), o borrando su
carpeta y su registro de `mockups.json` en un PR.

**He roto algo en mi rama y quiero empezar de cero.** `git switch main && git pull`, borra la rama con
`git branch -D <rama>` y crea una nueva. Lo que no hayas mergeado no afecta a nadie.
