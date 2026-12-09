import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { renderLlmsTxt } from '../lib/llms';

/**
 * Machine-readable index for AI crawlers (GEO). The body is generated from
 * the content collection so it can never drift from what the site publishes.
 */
export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).sort((a, b) =>
    b.data.date.localeCompare(a.data.date)
  );

  return new Response(renderLlmsTxt(posts), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
