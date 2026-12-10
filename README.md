<div align="center">
  <img src="public/nix.svg" alt="makrozai isotype" width="96" height="90" />
  <h1>makrozai</h1>
  <p><strong>Code that thinks ahead.</strong></p>
  <p>Marco Condori ÔÇö Full Stack &amp; AI Engineer</p>
  <p>Lima, Per├║ (GMT-5) ┬À <a href="https://makrozai.github.io/">makrozai.github.io</a></p>
</div>

---

## About me

I build **scalable web architectures** and put **AI models into production**. Eight years of
full stack and frontend work, with a design-systems habit: I like infrastructure that makes
teams faster instead of louder.

- **AI &amp; LLM engineering** ÔÇö Claude, DeepSeek and OpenCode wired into real products, not demos.
- **Developer experience** ÔÇö design systems and tooling used across multiple products.
- **Architecture** ÔÇö React/Next.js and Vue/Nuxt frontends on Go, Java 21 and Node backends.
- **Education** ÔÇö completing my Systems &amp; Informatics Engineering degree.

## Brand

The identity, palette and voice live in the [brand manual](https://makrozai.github.io/brand/):

| Token | Hex | Role |
|---|---|---|
| Cream | `#fffaca` | Primary text, light background |
| Orchid | `#eb99ff` | Soft accent, links |
| Violet | `#b342e8` | Brand primary, isotype and CTAs |
| Medium violet | `#5e1d89` | Depth, borders |
| Ink | `#0d0a16` | Main background |

## Featured work

### ÔÜö´©Å Eligiusmc ÔÇö Minecraft, Java 21

Founder and lead developer. High-performance plugins on hexagonal architecture.

- **[EligiusHiddenArmor](https://github.com/Eligiusmc/EligiusHiddenArmor)** ÔÇö visual armor hider via PacketEvents, Redis Pub/Sub sync, zero server lag. MIT.
- **[EligiusNametag](https://github.com/Eligiusmc/EligiusNametag)** ÔÇö holographic nametags on Paper's native TextDisplay, cross-server Redis sync, MiniMessage, i18n in 6 languages. MIT.

### ­ƒÄ¿ Design systems

- **[nayra-ui](https://github.com/makrozai/nayra-ui)** ÔÇö React 19 component library: Atomic Design, BEM + ITCSS, native CSS design tokens, WAI-ARIA, tree-shakeable. MIT.
- **[nayra-storybook](https://github.com/makrozai/nayra-storybook)** ÔÇö the same system on Vue 3.5 with Tailwind CSS v4. MIT.

### ÔÜÖ´©Å Open source &amp; boilerplates

- **[asana-gitlab-bridge](https://github.com/makrozai/asana-gitlab-bridge)** ÔÇö real-time bidirectional sync between GitLab and Asana.
- **[gobaserest](https://github.com/makrozai/gobaserest)** ÔÇö lightweight, high-concurrency REST API boilerplate in Go.
- **[next-example-cognito](https://github.com/makrozai/next-example-cognito)** ÔÇö Next.js + AWS Cognito + Redux.

## Writing

Engineering notes taken from those projects, in [Spanish and English](https://makrozai.github.io/blog/):

- [Eligiusmc: hexagonal architecture and network packets in Minecraft plugins](https://makrozai.github.io/blog/eligiusmc-hexagonal-packets/)
- [nayra-ui: building a design system with React 19, Atomic Design and tokens](https://makrozai.github.io/blog/nayra-ui-design-system/)

## This repository

Source of the personal site: **Astro** static build deployed to GitHub Pages.

```bash
pnpm install
pnpm dev        # astro dev  ÔåÆ http://localhost:4321/
pnpm build      # astro check && astro build
pnpm test       # vitest unit tests
npx playwright test   # end-to-end (starts the dev server itself)
```

### Architecture

Components follow **Atomic Design**; the LiquidGlass kit is kept apart from
our own code so it can be upgraded without touching it.

| Folder | Holds | Examples |
|---|---|---|
| `src/components/atoms/` | smallest reusable units | `Icon`, `SectionHeading`, `Tag`, `GlassLink` |
| `src/components/molecules/` | composed from atoms | `ProjectCards`, `BlogCards`, `ArticleActions`, `HeroActions` |
| `src/components/organisms/` | page sections | `SiteHeader`, `SiteFooter`, `HomePage`, `BrandSections` |
| `src/components/liquid-glass/` | installed kit — **never edited** | `GlassCard`, `GlassButton`, `GlassLayer` |
| `src/layouts/` | Astro layouts | `BaseLayout` |
| `src/data/` | typed content and brand tokens | `site.ts`, `brand.ts` |

Two rules that are easy to break:

1. **Never pass a function as an Astro island prop.** Island props are
   serialised to JSON, so functions are dropped silently — the server renders
   fine and the island then empties itself on hydration. Resolve every string
   on the server and hand the island plain data.
2. **Only use props the kit documents.** `GlassCard` takes `children`,
   `material`, `tint`, `blur`, `live`, `className` and `rest`; colour belongs
   in `className` as a `bg-*` utility. `optics` and inline `style` are not in
   its published API. `scripts/liquid-measure.mjs` samples composited pixels
   to check a surface reads as glass rather than a flat fill.

## Connect

[LinkedIn](https://linkedin.com/in/makrozai) ┬À [Twitch](https://twitch.tv/makrozai) ┬À
[Kick](https://kick.com/makrozai) ┬À [Discord](https://discord.gg/8NAW2M7KGq) ┬À
[Email](mailto:marco.condoric@gmail.com)

<div align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=makrozai&show_icons=true&bg_color=0d0a16&title_color=b342e8&text_color=fffaca&icon_color=b342e8&border_color=5e1d89&hide_border=true" alt="makrozai stats" height="170" />
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=makrozai&layout=compact&bg_color=0d0a16&title_color=b342e8&text_color=fffaca&icon_color=b342e8&border_color=5e1d89&hide_border=true" alt="makrozai languages" height="170" />
</div>