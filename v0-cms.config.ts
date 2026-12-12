import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    hero: defineCollection({
      label: "Hero",
      body: false,
      schema: z.object({
        headline: z.string().min(1),
        role: z.string().min(1),
        focus: z.string().min(1),
        intro: fields.textarea(),
        aboutHeading: z.string().min(1),
        aboutIntro: fields.textarea(),
        skillsIntro: fields.textarea(),
        aiIntro: fields.textarea(),
        contactIntro: fields.textarea(),
        footerIntro: fields.textarea(),
        seoDescription: fields.textarea(),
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
