import { defineCollection, z } from "astro:content";

const notices = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(["공지", "채용", "입찰", "행사"]).default("공지"),
    important: z.boolean().default(false),
    summary: z.string().optional(),
  }),
});

export const collections = { notices };
