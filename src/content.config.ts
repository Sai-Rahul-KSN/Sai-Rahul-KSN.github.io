import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    order: z.number(),
    kind: z.enum(['oss', 'work']),
    stack: z.array(z.string()),
    github: z.string().url().optional(),
    metrics: z
      .array(z.object({ value: z.string(), label: z.string() }))
      .default([]),
  }),
});

export const collections = { writing, projects };
