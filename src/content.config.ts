import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({
    base: "./src/content/projects",
    pattern: "**/*.{md,mdx}",
  }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    description: z.string(),
    category: z.enum([
      "Academic",
      "Infrastructure",
      "Software",
      "Frontend",
      "Algorithms",
      "Graphics",
    ]),
    status: z.enum(["Featured", "Selected", "Archived"]),
    date: z.string(),
    context: z.string().optional(),
    diagram: z
      .enum(["trajectories", "frontier", "solvability", "rolling", "guidance", "homelab"])
      .optional(),
    recognition: z.string().optional(),
    cover: z
      .object({
        src: z.string().startsWith("/projects/"),
        width: z.number().int().positive(),
        height: z.number().int().positive(),
        alt: z.string(),
        caption: z.string(),
        variant: z.enum(["browser", "screenshot"]),
        popup: z
          .object({
            src: z.string().startsWith("/projects/"),
            width: z.number().int().positive(),
            height: z.number().int().positive(),
          })
          .optional(),
      })
      .optional(),
    tags: z.array(z.string()),
    repo: z.url().optional(),
    demo: z.url().optional(),
    order: z.number().default(99),
  }),
});

export const collections = {
  projects,
};
