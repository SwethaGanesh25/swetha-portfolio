import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.string(),
    status: z.string(),
    year: z.number(),
    role: z.string(),
    stack: z.array(z.string()),
    architecture: z.array(z.object({ layer: z.string(), tech: z.string() })),
    integrations: z.array(z.string()).default([]),
    liveUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    cover: z.string().optional(),
    accent: z.string().default('#f2b544'),
    highlights: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };