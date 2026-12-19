
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const writing = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/writing",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    toc: z.boolean().optional(),
    updatedDate: z.coerce.date().optional(),
    publishDate: z.coerce.date(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
  }),
});

const work = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/work",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    toc: z.boolean().optional(),
    updatedDate: z.coerce.date().optional(),
    product: z.string().optional(),
    projectType: z.string().optional(),
    technologies: z.array(z.string()).default([]),
  }),
});

const kap = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/kap",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    toc: z.boolean().optional(),
    updatedDate: z.coerce.date().optional(),
  }),
});

export const collections = { writing, work, kap };
