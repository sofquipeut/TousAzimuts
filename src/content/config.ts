import { defineCollection, reference, z } from 'astro:content';

const saisons = defineCollection({
  type: 'content',
  schema: z.object({
    number: z.number(),
    years: z.string(),
    ongoing: z.boolean().default(false),
    recap: z.string().optional(),
  }),
});

const emissions = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    number: z.number().optional(),
    season: reference('saisons'),
    pubDate: z.date(),
    diffusion: z.string().optional(),
    rssPlayerId: z.string().optional(),
    excerpt: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
  }),
});

const transcriptions = defineCollection({
  type: 'content',
  schema: z.object({
    number: z.number(),
    title: z.string(),
    pubDate: z.date(),
    duree: z.string().optional(),
    statut: z.enum(['relecture', 'relue', 'validée']).default('relecture'),
  }),
});

export const collections = { saisons, emissions, transcriptions };
