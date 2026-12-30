// Tells Astro where journal entries live and what each entry's frontmatter must contain.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { tools } from './data/tools';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    // draft: true = visible on your computer only, never on the live site
    draft: z.boolean().default(false),
    // The plain title Google shows. The page itself keeps the main title.
    searchTitle: z.string().optional(),
    // The picture shown when the entry is shared: a 1200 x 630 file in public/share/, and what it shows.
    share: z.string().optional(),
    shareAlt: z.string().optional(),
    // Names from src/data/tools.ts, shown at the end of the entry under "Tools I used for this entry".
    tools: z.array(z.string().refine((id) => id in tools, 'not in src/data/tools.ts')).default([]),
    // false = leave out the Rules File Pack box at the end, for entries that already link to a product in the story.
    pack: z.boolean().default(true),
    // Set this when an entry is rewritten after it was published.
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { journal };
