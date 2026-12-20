import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const programs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/programs' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tagline: z.string(),
    icon: z.string(),
    order: z.number(),
  }),
});

// One file per event. Past events hide automatically; the homepage shows the next one.
const events = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    time: z.string().optional(),
    location: z.string(),
    summary: z.string(),
    link: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

// Recovery stories and memorials. Only publish with the rescue's approval and photo permission.
const stories = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/stories' }),
  schema: z.object({
    name: z.string(),
    species: z.enum(['dog', 'cat', 'other']),
    kind: z.enum(['recovery', 'adopted', 'memorial']),
    date: z.coerce.date(),
    summary: z.string(),
    photo: z.string().optional(),
    photoAlt: z.string().optional(),
    photoPermission: z.boolean().default(false),
    approved: z.boolean().default(false),
  }),
});

export const collections = { programs, events, stories };
