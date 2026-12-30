import type { SiteConfig } from "../types/site";

/**
 * Customize this configuration to personalize
 * your portfolio website.
 */
export const site = {
  name: "Alex Morgan",
  initials: "am",
  designation: "Software Engineer",
  tagline: "Building software. Exploring systems.",
  introduction:
    "My interests include software architecture, distributed systems and applied artificial intelligence.",
  language: "en",
  locale: "en-US",
  seo: {
    description:
      "A personal portfolio showcasing engineering, research and technical writing.",
  },
  links: [],
} satisfies SiteConfig;