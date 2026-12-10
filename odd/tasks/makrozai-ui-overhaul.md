# makrozai-ui-overhaul

Objetivo: corregir la calidad visual y de UX de la web tras el rebrand — fondo de modo noche, contraste AA, iconografía Phosphor, orden de secciones, anchos del blog, hero nuevo, consistencia de LiquidGlass y fixes móviles. También limpiar los separadores del README de perfil.

Rama: `main` de `makrozai/makrozai.github.io` (este working copy).
Runner: `pnpm test`, `pnpm build`, `npx playwright test`.
Auditoría de referencia: `node scripts/audit.mjs` (mide contraste, anchos, targets, glass).

## Specs

### S1 — Fondo de modo noche y contraste AA
Fondo actual `#250d3a` (violeta saturado) eliminado. Nuevo fondo **`#0D0A16`** (violet-black). El violeta de marca `#b342e8` se mantiene como **acento**, no como fondo.

- `--color-mg-ink` → `#0D0A16`
- Todo texto normal (≤18.66px sin bold) debe cumplir **≥4.5:1**; texto grande ≥3:1.
- Prohibido usar `cream/40`, `cream/35` o inferiores en texto (hoy dan 3.55 y 3.00).
- Suelo mínimo de opacidad para texto: `cream/55` (5.94 con el nuevo fondo).
- Eyebrows de 12px en violeta deben cumplir AA: con `#0D0A16` el violeta da **4.53** ✅.

### S2 — Orden de secciones de la home
`Hero > Proyectos > Sobre mí > Stack > Contacto`.
(Hoy: Hero > Sobre mí > Proyectos > Stack > Contacto.) Se mantiene el total de secciones.

### S3 — Iconografía Phosphor
Set **Phosphor Icons** (outline) como única librería de iconos de la marca.

- Eyebrows de sección, categorías del tech stack, cards de proyecto, nav y footer.
- Reglas: decorativo junto a texto visible → `aria-hidden="true"`; sin texto equivalente → alternativa de texto; dentro de control interactivo → nombre accesible.
- Iconos de 16-20px, peso `regular`/`bold` según jerarquía. Sin emojis como iconos.

### S4 — Ancho del blog
Índice **y** artículo usan `max-w-7xl` (1280px), igual que header/footer. Decisión explícita del usuario pese a la advertencia de longitud de línea.

### S5 — Hero asimétrico
Hero nuevo, alineado a la izquierda, sin párrafo largo:

- Nombre/rol como eyebrow, headline corto.
- Isotipo **Nix** grande como elemento gráfico a la derecha.
- Fila de métricas: años de experiencia, proyectos, stacks.
- Dos CTAs (Proyectos / Artículos).

### S6 — Consistencia de LiquidGlass
Home hoy tiene 6 `data-glass-host` y 6 canvas; blog, artículo y marca tienen **0**. Las páginas internas deben mostrar la misma calidad de glass que la home (o una transición deliberada y consistente, nunca "plano por accidente").

### S7 — Correcciones móviles
- Bloques de código desbordan el viewport en 390px (`code.`, `span.line`) → scroll horizontal propio del bloque, sin romper la página.
- 11 elementos con target <44px (nav y footer a 20px de alto) → mínimos 44×44 o área de toque expandida.
- Sin scroll horizontal en ninguna ruta.

### S8 — README de perfil
Eliminar los separadores `---` entre secciones (añadidos en la ronda anterior, el usuario los señala como repetitivos y desordenados). Reestructurar para que fluya como antes.

## Tasks

| ID | Specs | Ruta | Estado | Commit |
|----|-------|------|--------|--------|
| U1 | S8 | inline | ✅ hecho | 2d3755b (repo perfil) |
| U2 | S1 | inline | ✅ hecho | 9e106f4 |
| U3 | S5, S2 | inline | ✅ hecho | 75c3fb2 |
| U4 | S3 | inline | ✅ hecho | 75c3fb2, a1ffef3 |
| U5 | S4, S6 | inline | ✅ hecho | 75c3fb2 |
| U6 | S7 | inline | ✅ hecho | 75c3fb2 |
| U7 | S1-S7 | inline | ✅ hecho | a1ffef3 (push) |

## Log

L1 (verbatim, 2026-12-09): "ok sigamos corrigiendo, en el readme de mi perfil veo que hay una linea al terminar cada seccion, y siento que se repite, esto recien lo agregaste quitalas, analiza ese contenido porque se ve un poco mas desordenado que antes, restructuralo o sino entrevistame para mejorarlo, igual en la pagina gh pages, el morado que usa es correcto, sin embargo nuestra pagina debe ser modo noche asi que busca un color que se pueda usar para modo noche de la pagina y se vea bien ya que ese morado de fondo se ve horrible, tambien instala y usa skills para mejorar la ui y ux, ya que toda la interfaz se ve desordenada rara, poco amigable, no se ve una web profesional, no es necesario que el hero tenga que estar asi probablemente me puedas dar una mejor propuesta. igual con todas las paginas internas, el blog que ocupe el ancho igual que toda la pagina, no mas chico y que este correctamente visible que se vea bien igual restructuremoslo si hace falta. tambien debe verse bien para moviles, ya que no estoy seguro que se vea correcto. analicemos mejor la estructura general de toda la pagina. se ve horrible y mal aplicado el liquid. corrijamos. entrevistame si es necesario"

L2 (2026-12-09): "ademas para ser mas amigable la pagina podemos usar iconos, iconografia correcta que conecte con el design system que usamos, tambien puedes proponerme"

L3 (2026-12-09): Auditoría programática (la lectura de imágenes del entorno devolvía contenido cacheado, así que se midió el DOM en vez de mirar screenshots). Hallazgos: blog896px vs header 1280px y artículo 768px; cream/40=3.55 y cream/35=3.00 fallan AA; violeta 4.06 en eyebrows de 12px falla AA; home tiene 6 glass-host/6 canvas y blog+artículo+marca 0; código desborda a 390px; 11 targets <44px.

L4 (2026-12-09): Entrevista de diseño. Decisiones: fondo `#0D0A16` (violeta queda en 4.53 AA); orden Hero > Proyectos > Sobre mí > Stack > Contacto; iconos Phosphor; blog **todo a 1280px** (advertencia de longitud de línea aceptada por el usuario); hero asimétrico con Nix + métricas. Skills cargados: ui-ux-pro-max (design system → Minimalism & Swiss Style, night indigo; icons → Phosphor; landing → portfolio-grid) y frontend-design.

L5 (2026-12-09): U1 hecho en 2d3755b (repo del perfil). Eliminados los 6 separadores `---`, la segunda renderizacion de Nix (duplicaba la del header) y la seccion Brand compactada a un parrafo + tabla. Paleta y stat cards actualizadas a #0d0a16.

L6 (2026-12-09): U2 hecho en 9e106f4. Fondo #250d3a -> #0d0a16; surface #2f1247 -> #15101f. Contraste verificado analiticamente desde los tokens (no en el navegador: Tailwind v4 emite oklab() y ni getComputedStyle ni canvas fillStyle lo normalizan de forma fiable). Resultados sobre #0d0a16: cream/100=18.45, cream/70=9.14, cream/60=6.49, cream/50=4.86 (todo AA), violeta=4.53 AA. Texto sub-AA elevado: cream/35 (3.00) y cream/40 (3.55) -> cream/60. OG image y favicon regenerados y verificados por pixeles: bg [13,10,22], isotipo [179,66,232].

L7 (2026-12-09): U3-U6 en 75c3fb2. Hero asimetrico 7/5 con Nix a la derecha y fila de metricas (8+ anos, 57 repos, 6 proyectos destacados). Orden Hero > Proyectos > Sobre mi > Stack > Contacto. Iconografia Phosphor via src/components/Icon.astro (SVG inline con import.meta.glob, sin peticion extra, aria-hidden por defecto). Contenedores unificados a max-w-7xl. BUG ENCONTRADO: la clase .glass tenia rgba(37,13,58,0.45) hardcodeado - el morado viejo que el usuario senalaba como "horrible" - porque el swap de tokens solo tocaba --color-mg-ink y --color-mg-bg, no este literal. Reescrita con sheen de crema, lift violeta, rim e inner highlight. Tambien corregido el anti-patron clear-glass-sobre-fondo-plano del CTA secundario. Movil: targets 11 -> 0 (min-h-44), bloques de codigo con overflow-x auto.

L8 (2026-12-10): U7 - push a1ffef3, deploy verificado con gh run watch (exit 0). Auditoria en produccion: targets <44px = 0 en home/blog/brand, sin scroll horizontal, codigo con scroll interno (clientW 342 / scrollW 486), fondo rgb(13,10,22), 15 iconos en home. Verificacion final: 31 unit, 10 paginas, 9 E2E, lint exit 0. NOTA: la lectura de imagenes del entorno devolvio siempre la misma imagen cacheada en toda la sesion, por lo que toda la revision visual se hizo midiendo el DOM con scripts/audit.mjs en vez de mirar screenshots.

L9 (2026-12-10): Decisiones conscientes no tomadas - iconos en la nav (texto es mas escaneable y la nav ya es densa) y en las secciones de la pagina /brand (19 tarjetas hidratarian demasiados canvas). Si el usuario los quiere, son un cambio acotado.
L10 (2026-12-10): Ronda de correccion tras el feedback del usuario. Diagnosticos con scripts/diagnose.mjs (medicion del DOM + muestreo de pixeles reales con Playwright, porque la lectura de imagenes del entorno sigue devolviendo contenido cacheado).

BUG CRITICO encontrado y arreglado en c3ff720: "Trabajo Destacado" desaparecia en todas las vistas. Causa: HomePage.astro pasaba roleLabel/descriptionLabel (funciones) como props a la isla ProjectCards. Astro serializa props de islas a JSON, asi que las funciones se descartan - el SSR las resolvia bien, pero al hidratar (client:visible) llegaban undefined y React lanzaba `roleLabel is not a function`, tras lo cual VACIABA la isla. Evidencia: h3 4 -> 0 tras scroll. Solucion: resolver los strings en el servidor y pasar solo datos planos. Verificado: h3 4 -> 4, 0 pageerrors. REGLA: nunca pasar funciones como props de isla Astro.

Otros bugs medidos:
- Boton secundario "Articulos" invisible: bg-white/10 hacia el canvas al 10% -> [31,29,39] sobre fondo [13,10,22]. Subido a 25% -> [61,59,69].
- Tarjetas de proyecto no se distinguian: superficie [19,14,28] vs fondo [13,10,22] (delta de 6). --color-mg-surface #15101f -> #1c1530, relleno opaco y borde cream/15 -> [28,21,48].
- Nav movil: 186px en 3 filas (28% del viewport). Sustituido por hamburguesa + overlay a pantalla completa con backdrop blur(28px) sobre rgba(13,10,22,0.86) - el blur SI funcionaba antes, pero el gradiente era 7% de opacidad y el texto de atras se leia a traves. Nav 186px -> 70px. 8/8 targets >=44px, scroll-lock, Escape, aria-expanded sincronizado, cierre al crecer el viewport.
- Hero movil: 1032px en viewport de 844 -> 730px. Nix pasa al principio en movil, espaciados y metricas reducidos.

Movimiento (decision del usuario: framer-motion):
- Entrada del hero: CSS keyframes con stagger (0/90/180/270/360ms) via clase .mg-rise. Elegido CSS a proposito: un initial de framer-motion se serializa como style en el SSR y dejaria el contenido en opacity 0 hasta hidratar, que es exactamente la clase de bug que se acabo de arreglar. Corre sin JS y respeta el prefers-reduced-motion global.
- Menu: transicion CSS opacity+visibility 300ms con lift del panel.
- framer-motion usado SOLO en whileHover/whileTap de las project cards (sin initial, sin riesgo SSR). Verificado: opacity 1 en SSR, h3 4 tras scroll.

Iconos: anadidos a la nav de escritorio y al overlay (user, briefcase, pen-nib, palette, envelope-simple).

Pendiente: subagente trabajando en el manual de marca (4 secciones aprobadas: variantes de logo reales, construccion/usos visuales, tabla WCAG con valores exactos, ejemplos de voz + motion). NO commitear hasta que termine - git es del parent y un git add -A recogeria su trabajo a medias.
L11 (2026-12-10): Subagente completado el manual de marca (skill_resolution: paths-injected). 3 assets de logo distintos (isotype/wordmark/lockup) + construction.svg; LOGO_VARIANTS ya no apunta las 3 a nix.svg; 4 secciones nuevas (ejemplos de voz, tabla WCAG, construccion/usos visuales, movimiento); +10 tests -> 40 totales. TDD con evidencia RED (10 fallaban) -> GREEN (40 pasan). Verificacion independiente del parent: astro check 0/0, 40 unit, 9/9 E2E, lint 0. Asercion cambiada revisada: es MAS estricta (toEqual de rutas exactas + minSizes exactos + valores de contraste exactos), no mas debil.

L12 (2026-12-10): HALLAZGO DURANTE LA REVISION - las tipografias de marca NUNCA se cargaron. global.css declaraba --font-display: "Space Grotesk" y --font-sans: "Inter", pero no existia ningun @font-face ni link de Google Fonts en todo el proyecto, y ninguna de las dos esta instalada en la maquina -> todo se renderizaba en system-ui (Segoe UI). Eso explica en parte la sensacion de "generico" del usuario. Solucion: scripts/fetch-fonts.mjs auto-hospeda ambas fuentes variables (solo subconjuntos latin + latin-ext, 171KB) en public/fonts/ con font-display: swap. Verificado en navegador: document.types.check pasa para ambas, solo se descarga el latin, 0 peticiones fallidas.

L13 (2026-12-10): Correcciones a los tests E2E del manual - dos aserciones necesitaban .first() porque el contenido ahora se renderiza dos veces (el hex de la paleta aparece en la swatch Y en la tabla de contraste; "gato espacial" en el titulo de la card Y en el parrafo). Ninguna se debilito: siguen comprobando visibilidad.

L14 (2026-12-10): Iconos - el subagente solo icono las 4 secciones que anadio, dejando la pagina a medias. Completado: las 11 secciones llevan icono Phosphor. construction cambio de palette a ruler para que color pueda usar palette. Anadidos al set: text-aa, stamp, shield-check, cat, ruler (21 iconos totales).

L15 (2026-12-10): PUSH fee9f92, deploy verificado (gh run watch exit 0). Produccion: 8/8 URLs -> 200 (incluye /fonts/space-grotesk-latin.woff2 y /logo/lockup.svg), fuentes cargadas en navegador, 0 peticiones fallidas. Nota: el HTML no enlaza fonts.css por separado porque Astro la empaqueta en _astro/*.css hasheado - la comprobacion relevante es document.types.check en el navegador, que pasa.

L16 (2026-12-10): PENDIENTE/CONOCIDO - el wordmark y lockup usan <text> con fallback de fuentes del sistema (Space Grotesk no se resuelve dentro de un <img> SVG, que es un documento aislado). En la maquina sin Space Grotesk instalada se vera Segoe UI en vez de la tipografia de marca. Mitigacion futua: convertir a trazados (paths) o incrustar el subset de la fuente en el SVG. El writer lo senalo y yo lo confirmo como limitacion conocida.
L17 (2026-12-10): El usuario pidio usar el componente card de la doc oficial de LiquidGlass correctamente, usar los demas componentes de la libreria cuando haga falta, e implementar Atomic Design. Entrevista: (1) estricto - solo props documentados; (2) dar a las cards algo que doblar y conservar GlassCard; (3) reestructuracion completa de atomic design.

L18 (2026-12-10): Investigacion contra la referencia oficial (.agents/skills/liquid-glass/references/components.md, 5014 lineas). API publica de GlassCard = 7 props: children, material (default clear), tint, blur, live, className, rest. NUESTRA DESVIACION: usabamos `optics={{bendCurve,bendDepth,dark}}` (no esta en la API) y `style={{backgroundImage,backgroundColor}}` (el color documentado va en `className` como `bg-*`). Ademas sus "Not for" dicen literalmente: "A card on a flat background: there is nothing to bend" y "Long text and forms... Use a plain card". Se retiro optics y todo style inline (15 bloques en /brand), se restauro `bg-mg-surface`. 0 props no documentados.

L19 (2026-12-10): Otros componentes del kit revisados uno por uno contra sus "Not for": GlassBadge NO aplica a nuestros tags ("one short word: New/Beta/Live" y "several on one screen: the motion competes" - nosotros ponemos 5 tags largos por card), GlassTabs no aplica (navegacion entre paginas = links, que es lo que ya usamos), GlassAccordion no aplica ("content everyone needs to read: do not hide it"), y Select/Switch/Dialog/Search/DateReel/Toaster no tienen donde caer en un portafolio sin formularios. GlassButton si se usa correctamente en todas las acciones.

L20 (2026-12-10): Atomic Design implementado. atoms/ = Icon, SectionHeading (nuevo), Tag (nuevo), GlassLink, GlassProvider; molecules/ = ProjectCards, BlogCards, HeroActions, ContactCta, ArticleActions; organisms/ = SiteHeader, SiteFooter, HomePage, BrandSections; liquid-glass/ intacto; src/layouts/ se queda donde Astro lo espera. SectionHeading reemplaza 14 copias de una cadena de 9 clases; Tag unifica 2 copias que habian divergido (una tenia font-medium y la otra no).

L21 (2026-12-10): BUG encontrado por la reestructuracion: Icon.astro resuelve sus SVG con import.meta.glob('../assets/icons/*.svg'), relativo al archivo. Al moverse a atoms/ dejo de coincidir y el build fallo con `Icon "user" not found in src/assets/icons`. Corregido a '../../assets/icons/'. Leccion: los glob relativos rompen en silencio cuando se mueve un archivo.

L22 (2026-12-10): Verificacion y push 62539cb. astro check 0 errores, build 10 paginas, 40 unit, 9/9 E2E, lint exit 0, deploy gh run watch exit 0, 3 URLs -> 200. README del proyecto ampliado con la seccion Architecture (tabla de carpetas atomicas + las 2 reglas faciles de romper: nada de funciones en props de isla, y solo props documentados del kit).