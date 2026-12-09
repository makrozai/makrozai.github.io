import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Publication date, YYYY-MM-DD */
    date: z.string(),
    lang: z.enum(['es', 'en']),
    tags: z.array(z.string()).default([]),
    /** Repository the article is about */
    project: z.string().url(),
    /** Optional repo for a second project mentioned */
    projectExtra: z.string().url().optional(),
    /** Reading time in minutes, shown on the card */
    minutes: z.number().int().positive(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
