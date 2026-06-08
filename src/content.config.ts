import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const artworks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artworks' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['sculpture', 'outdoor', 'painting']),
    images: z.array(z.string()),
    price: z.string().optional(),
    availability: z
      .enum(['made-to-order', 'for-sale', 'sold'])
      .default('made-to-order'),
    materials: z.string(),
    dimensions: z.string(),
    weight: z.string().optional(),
    year: z.number().optional(),
    edition: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const testimonials = defineCollection({
  loader: file('./src/content/testimonials/testimonials.json'),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    location: z.string(),
  }),
});

export const collections = { artworks, testimonials };
