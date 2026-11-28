import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    kind: z.enum(['Experiment', 'Technical note', 'Tutorial']).default('Experiment'),
    datasets: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    doi: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
