# AGENTS.md

## Project Overview

Astro Engineering Portfolio is an open-source, content-first portfolio template designed for software engineers, researchers and technical writers.

The project prioritizes simplicity, maintainability, accessibility and ease of customization.

## Technology Stack

- Astro
- TypeScript
- Tailwind CSS
- Markdown / MDX
- Static site generation
- Native browser APIs

Do not introduce additional frameworks, backend services or databases without explicit approval.

## Architectural Principles

- Maintain a clear separation between content, configuration and presentation.
- Use `src/config/site.ts` as the single source of truth for site identity and branding.
- Define shared TypeScript contracts in `src/types/`.
- Store professional and editorial content in `src/content/`.
- Keep reusable presentation components independent of personal information.
- Prefer Astro components and native browser APIs over client-side frameworks.
- Avoid unnecessary abstractions and dependencies.
- Maintain hosting independence.

## Customization

Users should be able to personalize their portfolio without modifying presentation components for routine branding and content changes.

Do not hardcode personal names, professional information, social links or deployment-specific URLs inside components.

## Design System

Preserve the existing visual identity, responsive layouts, typography and semantic design tokens.

Maintain support for:

- Light theme.
- Dark theme.
- System theme preference.
- Keyboard navigation.
- Accessible interactive components.
- Theme-aware illustrations.

Do not introduce unrelated visual changes during implementation.

## Content Management

- Use Markdown and MDX for editorial content.
- Maintain explicit content validation contracts.
- Preserve development-only draft visibility and production draft exclusion.
- Use clearly identified fictional demonstration content.
- Do not include fabricated professional or academic achievements presented as factual.

## AI-Assisted Development

Follow a scaffold-first development approach.

- Respect developer-defined architecture and interfaces.
- Implement within established architectural boundaries.
- Preserve meaningful developer-written comments and JSDoc.
- Remove TODO comments only when their requirements have been implemented.
- Report conflicting or outdated documentation.
- Do not perform unrelated refactoring.
- Request approval before changing architectural contracts or introducing dependencies.
- Report assumptions, deviations and unresolved issues.

## Security and Privacy

- Never commit credentials, secrets or private configuration.
- Do not introduce personal content from the original website.
- Do not include internal audit reports or historical repository data.
- Use only assets with verified redistribution rights.
- Preserve applicable third-party license notices.

## Validation

Before reporting an implementation as complete, run the applicable checks:

```bash
npm run check
npm run build
```

When Git is initialized, also run:

```bash
git diff --check
```

Report all failures and any checks that could not be performed.

## Version Control

- Follow Conventional Commits.
- Keep changes focused and reviewable.
- Do not initialize repositories, commit, push, create releases or deploy without explicit approval.

## Implementation Reports

After completing a task, report:

1. Files created.
2. Files modified.
3. Implementation summary.
4. Architectural decisions and deviations.
5. Validation results.
6. Known limitations.
7. Recommended next steps.