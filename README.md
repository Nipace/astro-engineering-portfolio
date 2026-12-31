# astro-engineering-portfolio

**[Live Demo](https://astro-engineering-portfolio.pages.dev/)**

A minimal, content-first portfolio template for software engineers, researchers and technical writers, built with Astro, TypeScript, Tailwind CSS and MDX.

Use the homepage to introduce your work, then give readers a place to explore engineering decisions, technical articles and research publications. The included Alex Morgan profile and projects are fictional examples. Replace them before publishing your own portfolio.

![Dark desktop homepage with Alex Morgan’s introduction beside the Engineering Index and its expanded Projects panel](docs/screenshots/homepage-dark.png)

## Features

- Responsive layouts with an interactive Engineering Index that previews sections on hover, keyboard focus or button activation.
- Light, dark and system themes with preferences saved locally when browser storage is available.
- Centralized site identity and navigation, plus self-hosted Space Grotesk, Inter and JetBrains Mono.
- Five validated content collections for profiles, projects, publications and writing.
- A professional experience timeline, education history and research listings.
- Technical article pages with MDX components, theme-aware illustrations and development-only drafts.
- Static HTML, CSS and JavaScript with no required backend or database.

## Technology stack

| Technology | Role |
| --- | --- |
| Astro 7 | File-based routes, layouts, content loading and static generation |
| TypeScript 6 | Strict typing for configuration, components and browser scripts |
| Tailwind CSS 4 and its Vite plugin | Responsive utilities alongside CSS design tokens |
| Markdown and `@astrojs/mdx` | Editorial content and embedded Astro components |
| Zod through `astro/zod` | Frontmatter validation |
| Native browser APIs | Theme persistence and index interactions |

See [package.json](package.json) for version ranges and [package-lock.json](package-lock.json) for the resolved versions.

## Quick start

Use Node.js **22.23.4 or newer** and npm. From the project root, install the locked dependencies and start development.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro. Edit [the site configuration](src/config/site.ts) and refresh the homepage. To check the project and preview the production output, run these commands in order.

```sh
npm run check
npm run build
npm run preview
```

The preview serves the last build. Rebuild after edits to see them there.

## Personalization

Edit [src/config/site.ts](src/config/site.ts). Keep the existing type import and replace the exported object. This example uses the included article as a local link.

```ts
export const site = {
  name: "Alex Morgan",
  initials: "am",
  designation: "Software Engineer",
  tagline: "Tools for clearer documentation.",
  introduction: "I write about testing and maintaining developer tools.",
  language: "en",
  locale: "en-US",
  seo: { description: "Alex Morgan's projects and engineering notes." },
  links: [{ label: "Writing guide", href: "/writing/getting-started/" }],
} satisfies SiteConfig;
```

- Set `initials` separately from `name`. The name appears in the header label, footer and page titles.
- Use `language` for the HTML language and `locale` for article dates. Page descriptions override the default SEO description.
- Add professional or social links as `{ label, href }` objects with your actual HTTPS profile URLs. Links open in a new tab. Blank labels or destinations are skipped. Use `links: []` to hide the list.
- Once you know your production origin, add the optional `url` string to the object. [Astro configuration](astro.config.mjs) reads it directly. Omit it during setup.

| To customize | File | Guidance |
| --- | --- | --- |
| Navigation | [navigation.ts](src/config/navigation.ts) | Edit titles, descriptions, CTA labels and array order. Keep the IDs aligned with the illustrations and routes. The index expands `projects` first. |
| Colors | [theme.css](src/styles/theme.css) | Adjust the light and dark token sets together and check contrast. |
| Typography | [typography.css](src/styles/typography.css) | Update font variables, local paths and weight ranges together. Retain the applicable licenses. |
| Browser icon | [favicon.svg](public/favicon.svg) | Replace the artwork and check both browser color preferences. |

## Content management

The [collection schemas](src/content.config.ts) validate frontmatter. Omit unused optional fields. Blank text values fail validation. Keep both profile files in place with their original filenames and default slugs.

Projects, publications and articles accept nested `.md` and `.mdx` files. Each needs a nonblank `title` and an explicit boolean `draft`. Development shows drafts with a label. Production omits them from listings and skips draft article routes. Drafts still undergo validation. Keep confidential material out of a public repository.

### About profile

[about.md](src/content/about.md) supplies the `about` collection. All four arrays default to empty. An empty summary shows a biography fallback. Empty statistics, experience and education sections are hidden.

```yaml
---
summary: ["Alex Morgan is a fictional engineer who builds writing tools."]
statistics:
  - value: "2"
    label: Example projects
experience:
  - role: Developer
    company: Example Workshop
    location: Remote
    start: "2025"
    highlights: ["Designed an illustrative link checker."]
education:
  - degree: Software Design (fictional program)
    institution: Example Institute
    dates: "2021–2023"
---
```

Use strings for dates and statistic values. Supply the fields shown for each nested item. List roles newest first. Add `end` for a past role or omit it to display “Present”. Experience requires a `highlights` array. Education accepts one optionally.

### Research profile

[research.md](src/content/research.md) supplies `researchProfile`. The introduction, thesis and list of interests are optional. A thesis requires a title and description. Its heading defaults to “Thesis”.

```yaml
---
research: "This fictional profile explores how developers read diagnostics."
thesis:
  heading: Illustrative thesis proposal
  title: Finding the first useful message
  description: Compare two ways of presenting a broken link.
interests: [Documentation, Error recovery]
---
```

### Projects

Add entries to [projects/](src/content/projects) for the `projects` collection.

```yaml
---
title: Documentation Link Inspector
draft: false
description: A fictional command-line tool for checking internal links.
status: Design example
technologies: [TypeScript, Markdown]
approach: Index headings before resolving links between pages.
---
```

All fields beyond `title` and `draft` are optional. Body prose takes precedence over `approach`. Use free-form status text and a list of technology names. For links, use HTTP(S) URLs in `repository` or `demo`. Each optional `screenshots` item needs a `src` and descriptive `alt`. Use an HTTP(S) URL or a root-relative path to a file under `public/`.

### Research publications

Add entries to [research/](src/content/research) for the `research` collection. The listing reads frontmatter only.

```yaml
---
title: Finding the First Useful Line in a Build Log
draft: false
authors: ["Alex Morgan"]
status: Fictional example
publicationNote: "No paper was published."
---
```

Optional fields include `authors` as a list, free-form `status`, `venue`, positive integer `year`, `publicationNote`, an HTTP(S) `url` and `doi`. Supply a real DOI identifier or its HTTPS resolver URL on doi.org or dx.doi.org.

### Writing

Add an article under [writing/](src/content/writing), for example in a folder with `index.mdx` and an adjacent `assets/` directory. The folder name becomes the article ID for this layout.

```yaml
---
title: Getting Started with Your Engineering Portfolio
draft: false
pubDate: "2026-01-15"
author: Alex Morgan
description: A guide to customizing the template.
tags: [Astro, Portfolio]
---
```

Published articles require `pubDate`. Drafts may omit it. Prefer quoted ISO dates such as `"2026-01-15"`. ISO timestamps with a timezone are also accepted. Supplied dates must be valid. Articles sort newest first and dates display in UTC.

**Future dates do not schedule publication.** An article with `draft: false` and a valid future date appears in the next production build.

The author, description and tags are optional. An exact author-name match with the site owner links to About. Guest names appear as plain text. Tags are stored as metadata.

### MDX quotes and illustrations

In [the included article](src/content/writing/getting-started/index.mdx), these paths resolve from the article folder. Place imports after the frontmatter and adjust paths when moving the article.

```mdx
import PullQuote from "../../../components/common/PullQuote.astro";
import ThemeImage from "../../../components/common/ThemeImage.astro";
import light from "./assets/architecture.light.svg";
import dark from "./assets/architecture.dark.svg";

<PullQuote>
  Start with a decision your reader can learn from.
</PullQuote>

<ThemeImage
  light={light}
  dark={dark}
  alt="Site configuration and Markdown content feed Astro pages and components."
  caption="How the portfolio assembles a page."
/>
```

Supply both imported images with matching proportions and meaningful alt text. The caption is optional. The active site theme selects the visible illustration.

## Project structure

```text
astro-engineering-portfolio/
├── public/
│   ├── favicon.svg
│   └── fonts/
├── src/
│   ├── components/       # Shared UI, homepage and theme controls
│   ├── config/           # Identity, navigation and content visibility
│   ├── content/          # Profiles, projects, research and articles
│   ├── content.config.ts # Loaders and schemas
│   ├── layouts/
│   ├── pages/
│   ├── scripts/
│   ├── styles/
│   └── types/
├── astro.config.mjs
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Deployment

Use a static host with the project root as its working directory.

| Setting | Value |
| --- | --- |
| Node.js | 22.23.4 or newer |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Publish directory | `dist/` |

Publish the contents of `dist/` at the domain root. Navigation, article links, fonts and the favicon use root-relative paths. Setting `site.url` alone does not rewrite those paths. Subpath hosting, including GitHub Pages project paths, has not been verified.

## Demo

[Open the live portfolio](https://astro-engineering-portfolio.pages.dev/)

## Screenshots

![Light desktop homepage with the theme switcher and four portfolio sections](docs/screenshots/homepage-light.png)

![Dark article page showing the getting started guide, byline and architecture diagram](docs/screenshots/article-dark.png)

<img src="docs/screenshots/homepage-mobile.png" width="294" alt="Mobile homepage with the Engineering Index stacked below the introduction in dark mode" />

## Security

Known transitive dependency advisories remain open. See [SECURITY.md](SECURITY.md) for exposure, mitigation decisions and private reporting guidance.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the development workflow and [AGENTS.md](AGENTS.md) for project conventions.

## License and acknowledgments

The original template code and demonstration assets are available under the [MIT License](LICENSE). The bundled fonts retain their respective SIL Open Font Licenses. See [third-party notices](THIRD_PARTY_NOTICES.md) for attribution and license files.

The architecture and design originated with [nipeshpant.com](https://nipeshpant.com), Nipesh Pant’s personal website.
