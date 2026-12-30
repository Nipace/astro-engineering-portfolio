# Contributing

Read [AGENTS.md](AGENTS.md) for project conventions and [the README](README.md) for configuration and content examples. For sensitive reports, follow [SECURITY.md](SECURITY.md).

## Local development

Use Node.js 22.23.4 or newer and npm. Review unfamiliar changes before installing dependencies or running a build.

```sh
npm ci
npm run dev
```

## Keep changes focused

- Use Astro components for presentation, strict TypeScript for shared contracts in `src/types/` and native browser APIs for interactions.
- Keep identity in `src/config/site.ts`, navigation in `src/config/navigation.ts` and editorial content in `src/content/`. Preserve public interfaces and meaningful comments.
- Follow the schemas in [src/content.config.ts](src/content.config.ts). Keep examples explicitly fictional. Test optional sections with empty data and check draft visibility in development and production.
- Use the existing CSS tokens. Check responsive layouts, keyboard navigation, visible focus, reduced motion and all three theme settings. Include useful image descriptions.
- Discuss dependency and architectural changes before implementation. Explain the need, alternatives, compatibility and security implications. Keep lockfile changes reviewable and avoid unrelated version changes.

## Review contributed assets

Confirm authorship, redistribution rights and required notices. Check files for personal information, credentials, embedded editor data and unexpected external references. Inspect MDX imports, expressions and SVG source before running contributed code. Record third-party assets in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and include their licenses.

## Validate and submit

```sh
npm run check
npm run build
npm run preview
```

Inspect affected pages in the preview. For writing changes, confirm draft articles have neither a listing nor a production route. In a Git checkout, run `git diff --check` and review the files you intend to submit.

Use Conventional Commits, for example `docs: clarify publication dates` or `fix: preserve focus on theme changes`. In the pull request, explain the problem, summarize the change and report checks run, limitations and any migration steps. Include screenshots for visible changes when useful. Leave generated files, dependencies and private configuration out of the submission.
