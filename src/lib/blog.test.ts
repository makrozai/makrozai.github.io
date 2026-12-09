import { describe, it, expect } from 'vitest';
import { slugOf, blogIndexPath } from './blog';
import type { CollectionEntry } from 'astro:content';

const entry = (id: string) => ({ id }) as CollectionEntry<'blog'>;

describe('blog slugs', () => {
  it('strips the language folder from the entry id', () => {
    expect(slugOf(entry('es/eligiusmc-hexagonal-packets'))).toBe('eligiusmc-hexagonal-packets');
    expect(slugOf(entry('en/eligiusmc-hexagonal-packets'))).toBe('eligiusmc-hexagonal-packets');
  });

  it('gives ES and EN versions of one article the same slug', () => {
    const es = slugOf(entry('es/nayra-ui-design-system'));
    const en = slugOf(entry('en/nayra-ui-design-system'));
    expect(es).toBe(en);
  });

  it('does not touch ids without a language folder', () => {
    expect(slugOf(entry('standalone-post'))).toBe('standalone-post');
  });

  it('routes each language to its own blog index', () => {
    expect(blogIndexPath('es')).toBe('/blog/');
    expect(blogIndexPath('en')).toBe('/en/blog/');
  });
});
