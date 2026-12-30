# Security policy

## Report a vulnerability privately

If GitHub private vulnerability reporting is enabled, open the repository’s **Security** tab and select **Report a vulnerability**. If that option is unavailable, ask the maintainer for a private reporting channel without posting sensitive details. Keep vulnerability details out of public issues and pull requests until coordinated disclosure.

Include the affected revision, environment, expected and observed behavior, impact and minimal reproduction steps. Remove credentials and personal data.

## Deployment assumptions

The production site serves static files from `dist/`. It has no server-side document processing endpoint. Development and build environments process repository content. Review third-party MDX, SVG files, dependencies and build configuration before executing them. Treat MDX as code and inspect SVGs for scripts, external references and embedded data. Keep secrets out of builds of untrusted contributions. Draft visibility is not access control.

## Open dependency findings

Assessment date: 2026-12-30. The assessment used the installed tree, cached npm advisory metadata and public advisories. A live registry audit was unavailable. Recheck the current lockfile against the registry before release.

```text
@astrojs/mdx 8.2.1 (peer dependency on Astro)
└── astro 7.5.3
    └── svgo 4.1.0
        ├── css-what 7.0.0
        └── css-select 6.0.0
            ├── css-what 7.0.0
            └── domutils 3.2.2
```

- **css-what** has advisories for [parser stack exhaustion](https://github.com/advisories/GHSA-2xp8-p559-r942), [serialization stack exhaustion](https://github.com/advisories/GHSA-9j36-46c5-8qff) and [CSS injection in affected consumers](https://github.com/advisories/GHSA-4x64-245j-54h4). The assessed fixes begin at 8.1.0.
- **domutils** has resource-exhaustion advisories covering [subset removal](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [feed processing](https://github.com/advisories/GHSA-67qx-9g9r-35qr), [node comparison](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp), [text extraction](https://github.com/advisories/GHSA-f3vc-4w2g-4762) and [document](https://github.com/advisories/GHSA-qx47-vpjg-465w) [searches](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj). The assessed fixes begin at 4.1.0.

The inspected production browser bundles contained none of these processing libraries. The optional SVGO optimizer is disabled. These conditions reduce exposure. **The affected versions remain installed and the findings remain unresolved.** Reassess before enabling SVG optimization, accepting untrusted inputs or introducing server-side processing.

The proposed forced downgrade to Astro 5.15.9 conflicts with the MDX integration’s Astro 7 peer requirement. Forcing patched major versions through overrides would exceed parent dependency ranges. We have deferred both approaches. Compatible upstream patches will be evaluated with a fresh audit, dependency tree inspection, Astro diagnostics, a production build and checks of article routes and SVG output.
