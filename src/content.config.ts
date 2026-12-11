import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/posts' }),
    schema: z.object({
      title: z.string().trim().min(1),
      date: z.iso.date(),
      description: z.string().trim().min(1),
      tags: z.array(z.string().trim().min(1)).default([]),
    }),
  }),
};
