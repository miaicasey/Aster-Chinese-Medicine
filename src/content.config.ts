import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    heading: z.string(),
    kind: z.enum(['page', 'therapy', 'treatment', 'area', 'post']),
    date: z.coerce.date().optional(),
    pricing: z.boolean().default(false),
    herbalBand: z.boolean().default(false),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { pages };
