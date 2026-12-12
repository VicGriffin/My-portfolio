import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    hero: defineCollection({
      label: "Hero",
      body: false,
      schema: z.object({
        headline: z.string().min(1),
      }),
    }),
    projects: defineCollection({
      label: "Projects",
      body: false,
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        image: fields.image(),
        tags: fields.tags(),
        liveLink: z.string(),
        featured: z.boolean(),
        buildAngle: z.string(),
        order: z.number(),
      }),
    }),
  },
})
