import { describe, it, expect } from 'vitest';
import { renderLlmsTxt, slugOf, SITE, BASE, type LlmsPost } from './llms';

const post = (
  id: string,
  lang: 'es' | 'en',
  title: string,
  draft = false
): LlmsPost => ({
  id,
  data: { title, description: `Desc of ${title}`, lang, draft },
});

const FIXTURE: LlmsPost[] = [
  post('es/eligiusmc-hexagonal-packets', 'es', 'Eligiusmc: arquitectura hexagonal'),
  post('en/eligiusmc-hexagonal-packets', 'en', 'Eligiusmc: hexagonal architecture'),
  post('es/nayra-ui-design-system', 'es', 'nayra-ui design system'),
  post('en/nayra-ui-design-system', 'en', 'nayra-ui design system (EN)'),
  post('es/draft-post', 'es', 'Borrador', true),
];

const text = () => renderLlmsTxt(FIXTURE);

describe('llms.txt renderer', () => {
  it('identifies the person, role and tagline', () => {
    expect(text()).toContain('makrozai');
    expect(text()).toContain('Full Stack & AI Engineer');
    expect(text()).toContain('Code that thinks ahead.');
  });

  it('links home, blog, brand and both language roots', () => {
    const out = text();
    expect(out).toContain(`(${SITE}${BASE}/)`);
    expect(out).toContain(`(${SITE}${BASE}/en/)`);
    expect(out).toContain(`(${SITE}${BASE}/blog/)`);
    expect(out).toContain(`(${SITE}${BASE}/en/blog/)`);
    expect(out).toContain(`(${SITE}${BASE}/brand/)`);
  });

  it('lists every featured project repository', () => {
    const out = text();
    for (const repo of [
      'Eligiusmc/EligiusHiddenArmor',
      'Eligiusmc/EligiusNametag',
      'makrozai/nayra-ui',
      'makrozai/nayra-storybook',
      'makrozai/asana-gitlab-bridge',
      'makrozai/gobaserest',
    ]) {
      expect(out).toContain(repo);
    }
  });

  it('splits published articles by language and omits drafts', () => {
    const out = text();
    expect(out).toContain('## Articles');
    expect(out).toContain('### Spanish');
    expect(out).toContain('### English');
    expect(out).toContain('/blog/eligiusmc-hexagonal-packets/');
    expect(out).toContain('/en/blog/eligiusmc-hexagonal-packets/');
    expect(out).not.toContain('draft-post');
    expect(out).not.toContain('Borrador');
  });

  it('renders ES and EN articles under the shared slug', () => {
    const out = text();
    expect(out).toContain(`(${SITE}${BASE}/blog/${slugOf('es/nayra-ui-design-system')}/)`);
    expect(out).toContain(`(${SITE}${BASE}/en/blog/${slugOf('en/nayra-ui-design-system')}/)`);
  });

  it('ends with contact links', () => {
    const out = text();
    expect(out).toContain('marco.condoric@gmail.com');
    expect(out).toContain('https://github.com/makrozai');
    expect(out).toContain('https://linkedin.com/in/makrozai');
  });
});
