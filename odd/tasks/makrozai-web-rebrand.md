# makrozai-web-rebrand

Objetivo: reestructurar la web personal de makrozai con Astro (SSG, compatible GitHub Pages), design system LiquidGlass tematizado con la marca makrozai, blog bilingual ES/EN con artículos reales de proyectos GitHub, manual de marca como sección de la web, y capa SEO/GEO completa.

Rama: el trabajo vive en `main` de **`makrozai/makrozai.github.io`** (repo nuevo). `makrozai/makrozai` quedó como repositorio de solo perfil. Estrategia de entrega: work-unit commits; push ya ejecutado con autorización explícita del usuario.
Runner: `pnpm test` (vitest), `pnpm build` (astro check + astro build), `npx playwright test`.

## Specs

### S1 — Arquitectura
La web debe servir HTML real por URL (indexable sin ejecutar JS) y desplegarse en GitHub Pages **en la raíz del dominio**: `https://makrozai.github.io/`.

- Publicada desde el repo `makrozai/makrozai.github.io` (build_type `workflow`, deploy.yml).
- `base` de Astro vacío (`''`); todas las URLs, canonical, sitemap, robots y llms.txt viven en la raíz.
- Las URLs antiguas bajo `/makrozai/*` redirigen desde el repo de perfil (`index.html` + `404.html`).

- Migración a **Astro** con output estático (`output: 'static'`), sin SSR.
- `site: 'https://makrozai.github.io/makrozai'` para URLs canónicas y sitemap.
- React islands solo donde se necesite interactividad (LiquidGlass, formularios, animaciones).
- Rutas: `/` (home ES), `/en/` (home EN), `/blog` + `/blog/[slug]` en ambos idiomas, `/brand` (manual de marca, ES con EN), 404.
- GitHub Actions deploy a Pages actualizado para Astro (build → upload `dist/`).

### S2 — LiquidGlass + design system de marca
Instalar LiquidGlass con su flujo oficial y tematizarlo con la marca.

- Instalar skill oficial del agente: `npx skills add bilalgursen/liquid-glass` (o docs `llms.txt` si el CLI no está disponible).
- Componentes copiados vía shadcn CLI a `src/components/liquid-glass/` — **no modificar sus archivos internos**; personalizar solo por props/clases.
- CSS fallback mantenible: la web debe seguir legible sin WebGL2 y con `prefers-reduced-motion`.
- Tokens de marca en `src/styles/tokens.css` (o equivalente Astro/Tailwind):
  - `--mg-cream: #fffaca`, `--mg-orchid: #eb99ff`, `--mg-violet: #b342e8`, `--mg-violet-mid: #5e1d89`, `--mg-ink: #250d3a`
  - Fondo `#250d3a`, texto crema `#fffaca`, acento `#b342e8`.
- Tipografía combinada: sans-serif (UI/cuerpo) + display (titulares) — familias por definir con fuentes auto-hosteadas (sin dependencia externa en runtime).

### S3 — Identidad visual en la web
- Isotipo (mascota Nix) como favicon, avatar y watermark; versión negativa sobre crema.
- Logo completo (isotipo + wordmark "makrozai") en navbar y footer.
- Tagline oficial: **"Code that thinks ahead."**
- Wordmark: `makrozai` (minúsculas).

### S4 — Blog con contenido real
- Reemplazar los 2 MDX ficticios por artículos reales de proyectos GitHub.
- Primera tanda: **Eligiusmc** (EligiusHiddenArmor, EligiusNametag) y **nayra-ui** (+ nayra-storybook).
- Cada artículo: frontmatter con `title`, `description`, `date`, `slug`, `tags`, `project` (repo URL), `lang`.
- Metadatos por artículo: título, description, canonical, OG image, JSON-LD `BlogPosting`.
- Estructura de contenido orientada a posicionamiento: H1 único, subtítulos jerárquicos, listas, código, enlaces al repo.

### S5 — SEO / GEO
- `sitemap.xml` generado (debe responder 200 — el actual no existe).
- `robots.txt` correcto: sin rutas rotas, apuntando al sitemap real.
- Canonical + `hreflang` ES/EN por ruta.
- Open Graph y Twitter card por página (URLs correctas bajo `/makrozai/`).
- JSON-LD: `Person` (con `sameAs` correcto: github.com/makrozai, linkedin.com/in/makrozai), `WebSite`, `BlogPosting` por artículo, `ProfilePage`.
- `llms.txt` propio en la raíz del sitio para GEO.
- Título/description únicos por ruta; `lang="es"` en `/`, `lang="en"` en `/en/`.

### S6 — Manual de marca como sección de la web
- Ruta `/brand` con el manual completo y detallado.
- Contenido: posicionamiento, personalidad, audiencia, tono de voz, historia de Nix (gato espacial con diamante — NO zorro; diamante = precisión/IA, felino = agilidad, estética mística = audaz), tagline, paleta con hex, tipografía, variantes de logo (isotipo, completo, negativo/versiones de color), reglas de uso y restricciones (área de respeto, tamaño mínimo, qué NO hacer).
- Descarga de assets de marca (SVG/PNG) desde la sección.

### S7 — README del repo
- Actualizar `README.md` del repo para que refleje la nueva web, la marca y los links correctos (no forma parte del despliegue de la web, se hace en el último task).

## Tasks

| ID | Specs | Ruta | Estado | Commit |
|----|-------|------|--------|--------|
| T1 | S1 | inline | ✅ hecho | f6c3f79 |
| T2 | S2 | inline | ✅ hecho | 97a466c |
| T3 | S3 | inline | pendiente | — |
| T4 | S4 | inline | ✅ hecho | 58aa1b7 |
| T5 | S5 | inline | ✅ hecho | ad327a9 |
| T6 | S6 | inline | ✅ hecho | 6c6dbe7 |
| T7 | S1, S7 | inline | ✅ hecho | bb4f572 |

## Log

L1 (verbatim, 2026-12-09): "analiza el proyecto, es mi marca personal, el logo que usaremos colores,recursos sobre mi marca esta aca" C:\Users\marco\OneDrive\Pictures\makrozai - marca" el objetivo es analiza, es mi web personal debe usar este design system https://liquidglass.onemorethink.dev/ obviamente configurandolo con mis colores logo personal etc, analiza el contenido de mi readme y web de gh pages, necesitamos restructurar la web, busca skills adecuados para crear correctamente un content, en elblog reemplacemos lso articulos por articulos reales sobre nuestros proyectos de github, necesito que este correctamente estructurado para posicionarme, si es necesario instala mcps, skills, plugins, etc para mejorar el rendimiento seo geo etc, hazme una entrevista si es necesario."

L2 (2026-12-09): Entrevista de marca completada. Decisiones: eje = Full Stack & AI Engineer; personalidad = didáctico/cercano + audaz/vanguardista + preciso/minimalista; audiencia primaria = clientes directos/freelance; tono = didáctico/profesor; tipografía = combinación sans + display; wordmark = "makrozai"; mascota = **Nix, gato espacial** (NO zorro) con diamante; tagline = "Code that thinks ahead."; manual de marca completo con apartado propio en la web. Arquitectura elegida: Astro SSG (confirmado compatible con GitHub Pages). Bilingüe ES/EN. Blog primera tanda: Eligiusmc + nayra-ui. LiquidGlass completo con colores de marca.

L3 (2026-12-09): Análisis inicial — SPA React/Vite sin prerender (malo para SEO), robots.txt apunta a sitemap inexistente, og:url apunta a raíz 404, favicon ≠ marca, paleta actual #9370DB ≠ marca, blog = 2 MDX ficticios, JSON-LD solo Person con sameAs de LinkedIn incorrecto.

L4 (2026-12-09): T1 hecho en commit f6c3f79. Astro 7.4.14 output static, site https://makrozai.github.io + base /makrozai. Rutas generadas: /, /en/, 404. Sitemap-index.xml OK. Tests: 8 (src/data/site.test.ts) + astro check 0 errores. Workflows: deploy.yml ahora build con Astro (node 22). Eliminada toda la SPA legacy (App.tsx, main.tsx, organisms, pages, content MDX ficticios, tests/portfolio.spec.ts obsoleto). Fix: espacio faltante en About ES (</strong>e<strong>). vite.config.ts se conserva solo para vitest; tsconfig.node.json cambiado a moduleResolution bundler.

L5 (2026-12-09): T2 hecho en 97a466c. Skill oficial liquid-glass instalado (npx skills add bilalgursen/liquid-glass) + 4 componentes vía shadcn CLI a src/components/liquid-glass/ sin modificar (glass-button, glass-card, glass-tabs, glass-badge). Requerido upgrade React 18→19 (peer de @ui-sdk/react). Alias @/ añadido a astro.config.mjs y vite.config.ts. Islas: GlassProvider (client:load), HeroActions y ProjectCards (client:visible). Playwright reconfigurado a puerto 4321 con suite smoke.

L6 (2026-12-09): T3 hecho en ff65643. favicon.svg reemplazado por isotipo Nix sobre #250d3a; public/nix.svg copiado de la marca; OG image 1200×630 generada con Playwright desde scripts/og-template.html (verificada por píxeles: bg #250d3a, isotipo #b342e8). BaseLayout apunta a og-default.png (los crawlers no aceptan SVG). Isotipo añadido al navbar.

L7 (2026-12-09): T4 hecho en 58aa1b7. Colección de contenido Astro (src/content.config.ts) con schema tipado. 2 artículos reales × 2 idiomas escritos con hechos verificados vía GitHub API: Eligiusmc (hexagonal + PacketEvents + Redis) y nayra-ui (React 19, Atomic Design, tokens). Slug único compartido ES/EN vía helper slugOf (id = <lang>/<file>) para que hreflang empareje. BlogPosting JSON-LD por artículo. OJO: los artículos EN NO deben aparecer bajo /blog/ — getStaticPaths filtra por lang.

L8 (2026-12-09): T5 hecho en ad327a9. robots.txt corregido (apuntaba a sitemap inexistente → sitemap-index.xml) + declaración explícita de crawlers de IA. /llms.txt generado desde la colección vía renderLlmsTxt puro (src/lib/llms.ts) para que no se desincronice.

L9 (2026-12-09): T6 hecho en 6c6dbe7. Manual de marca completo en /brand: src/data/brand.ts como única fuente (posicionamiento, audiencia, personalidad, voz, 5 colores, tipografía, variantes de logo, reglas do/don't, historia de Nix). Cubierto con 13 tests de unidad + 1 E2E.

L10 (2026-12-09): T7 hecho en bb4f572. README reescrito: isotipo, tagline, paleta, links al manual /brand, proyectos con descripciones reales de cada repo, artículos ES/EN, comandos dev.

L11 (2026-12-09): CIERRE — 7/7 tasks hechos en la rama feat/web-rebrand (6 commits, no push). Verificación final: 31 tests de unidad, build astro check 0 errores/0 warnings, 9 tests E2E Playwright, lint oxlint exit 0 (0 errores, 4 warnings de archivos liquid-glass que no se tocan). 10 páginas generadas. PENDIENTE: push y creación de PR son decisión del usuario. NOTA: la web anterior quedó reemplazada; al hacer merge a main se redespliega GH Pages.


L12 (2026-12-09): El usuario pidio tener DOS READMEs: el de perfil (que se usa en github.com/makrozai) y otro exclusivo del proyecto. Verificado con documentacion de GitHub: el README de perfil exige repo llamado exactamente `makrozai/makrozai`, y la URL en la raiz exige repo llamado exactamente `makrozai.github.io`; son dos nombres distintos, luego dos repos. `PROJECT.md` NUNCA puede ser la portada del repo (GitHub solo renderiza README.md de la raiz). Elegio el usuario: dos repos.

L13 (2026-12-09): Split ejecutado con autorizacion explicita del usuario para operaciones remotas.
- Creado `makrozai/makrozai.github.io` (publico). Push de feat/web-rebrand como main con historial completo.
- README del repo nuevo = README de proyecto (extraido de bb4f572 y con las 5 URLs `/makrozai/` corregidas a raiz).
- Pages del repo nuevo: quedo en build_type `workflow` (no se pudo cambiar con PATCH/DELETE; funciono PUT). Deploy OK.
- `makrozai/makrozai`: Pages pasado a `legacy` (PUT; DELETE prohibido en repos `*.github.io`), commit 9eaf5cb deja SOLO 7 archivos: README de perfil, snake.yml, public/nix.svg, .gitignore, .nojekyll, index.html y 404.html de redireccion. Se elimino el codigo del sitio y deploy.yml.
- Redirecciones verificadas en navegador real: 5/5 PASS (/makrozai/ -> /, /blog/, /blog/<slug>/, /brand/, /en/).
- Remotes reconfigurados: `origin` = repo del sitio (este working copy), `profile` = makrozai/makrozai. Previene que un `git push` accidental meta codigo del sitio en el perfil.
- snake.yml eliminado del repo del sitio (pertenece al perfil; su README lee makrozai/makrozai/output).
- Verificacion final: 31 unit, 10 paginas build, 9 E2E, lint exit 0, 10/10 URLs en vivo -> 200.

L14 (2026-12-09): Estado final. Sitio en vivo en https://makrozai.github.io/ (raiz). Perfil en github.com/makrozai con README restaurado + marca (isotipo Nix, paleta, tagline, link a /brand). Pendiente del usuario: borrar la rama local feat/web-rebrand (ya contiene todo en main) y valorar si quiere eliminar la rama `output` generada en el repo del sitio.