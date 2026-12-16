import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    gallery: defineCollection({
      label: 'Wedding Gallery',
      schema: z.object({
        title: z.string().min(1),
        event: z.enum(['yangon', 'reception']),
        order: z.number().int().positive(),
        image: fields.image(),
        alt: z.string().min(1),
        status: z.enum(['draft', 'published']),
      }),
    }),
  },
})
