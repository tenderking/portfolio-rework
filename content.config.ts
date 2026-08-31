import { defineCollection, defineContentConfig, z } from "@nuxt/content";

const blogSchema = z.object({
  // Frontmatter fields
  title: z.string().optional(),
  description: z.string(),
  date: z.string(),
  author: z.string(),
  tags: z.array(z.string()).optional(),
  imgUrl: z.string().optional(),
  path: z.string().optional(),
});

const aboutSchema = z.object({
  title: z.string(),
  catchphrase: z.string(),
  description: z.string(),
  passions: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      icon: z.string().optional(),
    }),
  ),
  philosophy: z.string(),
  questionsThatPopInMyHead: z.array(z.string()).optional(),
});

const indexSchema = z.object({
  title: z.string(),
  pitch: z.string(),
});

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: "page",
      source: "blog/**.md",
      schema: blogSchema,
    }),
    about: defineCollection({
      type: "data",
      source: "about.yml",
      schema: aboutSchema,
    }),
    index: defineCollection({
      type: "data",
      source: "index.yml",
      schema: indexSchema,
    }),
  },
});
