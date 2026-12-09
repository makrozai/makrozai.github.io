/**
 * Renders the llms.txt body. Pure function over the collection entries so it
 * can be unit tested without the Astro runtime.
 */

export interface LlmsPost {
  id: string;
  data: {
    title: string;
    description: string;
    lang: 'es' | 'en';
    draft: boolean;
  };
}

export const SITE = 'https://makrozai.github.io';
export const BASE = '/makrozai';

/** Strip the `<lang>/` prefix Astro's glob loader puts on the entry id. */
export function slugOf(id: string): string {
  return id.replace(/^(es|en)\//, '');
}

export function renderLlmsTxt(posts: LlmsPost[]): string {
  const published = posts.filter((p) => !p.data.draft);
  const es = published.filter((p) => p.data.lang === 'es');
  const en = published.filter((p) => p.data.lang === 'en');

  const lines: string[] = [
    '# makrozai — Marco Condori',
    '',
    '> Full Stack & AI Engineer based in Lima, Peru (GMT-5). Builds scalable web',
    '> architectures, design systems and LLMs in production. Tagline: "Code that thinks ahead."',
    '',
    '## Pages',
    '',
    `- [Home (Spanish)](${SITE}${BASE}/): main portfolio, projects, tech stack and contact.`,
    `- [Home (English)](${SITE}${BASE}/en/): English alternate of the portfolio.`,
    `- [Articles (Spanish)](${SITE}${BASE}/blog/): engineering articles from real projects.`,
    `- [Articles (English)](${SITE}${BASE}/en/blog/): English alternate of the articles.`,
    `- [Brand manual](${SITE}${BASE}/brand/): positioning, palette, logo usage and voice.`,
    '',
    '## Projects',
    '',
    '- [EligiusHiddenArmor](https://github.com/Eligiusmc/EligiusHiddenArmor): Minecraft armor hider using PacketEvents, hexagonal architecture, HikariCP and Redis Pub/Sub. Java 21, MIT.',
    '- [EligiusNametag](https://github.com/Eligiusmc/EligiusNametag): holographic nametag plugin on Paper TextDisplay, cross-server Redis sync, MiniMessage, i18n. Java 21, MIT.',
    '- [nayra-ui](https://github.com/makrozai/nayra-ui): React 19 component library, Atomic Design, BEM + ITCSS, native CSS design tokens, WAI-ARIA. MIT.',
    '- [nayra-storybook](https://github.com/makrozai/nayra-storybook): Vue 3.5 implementation of the same design system with Tailwind CSS v4. MIT.',
    '- [asana-gitlab-bridge](https://github.com/makrozai/asana-gitlab-bridge): real-time bidirectional sync between GitLab and Asana.',
    '- [gobaserest](https://github.com/makrozai/gobaserest): lightweight high-concurrency REST API boilerplate in Go.',
    '',
    '## Articles',
    '',
    '### Spanish',
    ...es.map(
      (p) => `- [${p.data.title}](${SITE}${BASE}/blog/${slugOf(p.id)}/): ${p.data.description}`
    ),
    '',
    '### English',
    ...en.map(
      (p) => `- [${p.data.title}](${SITE}${BASE}/en/blog/${slugOf(p.id)}/): ${p.data.description}`
    ),
    '',
    '## Contact',
    '',
    '- Email: marco.condoric@gmail.com',
    '- GitHub: https://github.com/makrozai',
    '- LinkedIn: https://linkedin.com/in/makrozai',
    '',
  ];

  return lines.join('\n');
}
