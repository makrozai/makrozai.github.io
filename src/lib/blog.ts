import type { CollectionEntry } from 'astro:content';

type BlogEntry = CollectionEntry<'blog'>;

/**
 * URL slug for a blog entry. The collection id is `<lang>/<file>`, so the
 * language folder is stripped: ES and EN versions of one article then share
 * the same slug and pair up as hreflang alternates.
 */
export function slugOf(entry: BlogEntry): string {
  return entry.id.replace(/^(es|en)\//, '');
}

/** Path of a blog index, per language. */
export function blogIndexPath(lang: 'es' | 'en'): string {
  return lang === 'en' ? '/en/blog/' : '/blog/';
}
