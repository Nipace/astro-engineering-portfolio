import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const text = z.string().trim().min(1);
const externalUrl = z.url({ protocol: /^https?$/ });
const entry = z.object({ title: text, draft: z.boolean() });

// Prefer ISO dates (YYYY-MM-DD). Quote them to preserve the original YAML text.
const publicationDate = z.union([
  z.date(),
  z.iso.date(),
  z.iso.datetime({ offset: true }).refine(value => Number.isFinite(Date.parse(value))),
]);

const doi = text.regex(
  /^(?:https:\/\/(?:dx\.)?doi\.org\/)?10\.\d{4,9}\/[^\s/][^\s]*$/i,
  "Use a DOI identifier or an HTTPS doi.org URL.",
);

const screenshot = z.object({
  src: z.union([externalUrl, text.regex(/^\/(?![\/\\])[^\s\\]+$/)]),
  alt: text.regex(/[\p{L}\p{N}]/u, "Describe the screenshot."),
});

const experience = z.object({
  role: text,
  company: text,
  location: text,
  start: text,
  end: text.optional(),
  highlights: z.array(text),
});

const markdown = (base: string) => glob({ base, pattern: "**/*.{md,mdx}" });

export const collections = {
  writing: defineCollection({
    loader: markdown("./src/content/writing"),
    schema: entry.extend({
      description: text.optional(),
      author: text.optional(),
      tags: z.array(text).optional(),
      pubDate: publicationDate.optional(),
    }).refine(article => article.draft || article.pubDate !== undefined, {
      path: ["pubDate"],
      message: "Published articles require a publication date.",
    }),
  }),
  projects: defineCollection({
    loader: markdown("./src/content/projects"),
    schema: entry.extend({
      description: text.optional(),
      status: text.optional(),
      technologies: z.array(text).optional(),
      approach: text.optional(),
      repository: externalUrl.optional(),
      demo: externalUrl.optional(),
      screenshots: z.array(screenshot).optional(),
    }),
  }),
  research: defineCollection({
    loader: markdown("./src/content/research"),
    schema: entry.extend({
      authors: z.array(text).optional(),
      venue: text.optional(),
      year: z.number().int().positive().optional(),
      status: text.optional(),
      publicationNote: text.optional(),
      doi: doi.optional(),
      url: externalUrl.optional(),
    }),
  }),
  about: defineCollection({
    loader: glob({ base: "./src/content", pattern: "about.md" }),
    schema: z.object({
      summary: z.array(text).default([]),
      statistics: z.array(z.object({ value: text, label: text })).default([]),
      experience: z.array(experience).default([]),
      education: z.array(z.object({
        degree: text,
        institution: text,
        dates: text,
        highlights: z.array(text).optional(),
      })).default([]),
    }),
  }),
  researchProfile: defineCollection({
    loader: glob({ base: "./src/content", pattern: "research.md" }),
    schema: z.object({
      research: text.default(""),
      thesis: z.object({
        heading: text.default("Thesis"),
        title: text,
        description: text,
      }).optional(),
      interests: z.array(text).default([]),
    }),
  }),
};
