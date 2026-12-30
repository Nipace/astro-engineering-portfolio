// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import mdx from "@astrojs/mdx";

import { site } from "./src/config/site.ts";

/** @type {import("./src/types/site").SiteConfig} */
const portfolio = site;

// https://astro.build/config
export default defineConfig({
  ...(portfolio.url ? { site: portfolio.url } : {}),
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [mdx()],
});
