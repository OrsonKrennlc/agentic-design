import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const anchorId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const handbook = defineCollection({
  loader: glob({ base: './drafts', pattern: '**/index.md' }),
  schema: z.object({
    title: z.string().min(1),
    path: z.string().regex(/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/){1,2}$/),
    section: z.enum(['intro', 'setup', 'practice', 'tips', 'about']),
    order: z.number().int(),
    description: z.string().min(1),
    anchors: z.array(z.object({
      id: anchorId,
      title: z.string().min(1),
      aliases: z.array(anchorId).optional(),
    })).default([]),
  }),
});

export const collections = { handbook };
