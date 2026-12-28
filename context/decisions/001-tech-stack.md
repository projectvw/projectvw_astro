# Decision: Astro and the frontend toolchain

## Context

This repository is a customized AstroWind site with Markdown content and mostly static pages. Package versions below are the lockfile snapshot.

## Decision

- Build with Astro **7.5.3** and Vite **8.4.6**. Use Astro components and TypeScript **6.0.3**.
- Use Tailwind CSS **4.3.5** through `@tailwindcss/vite`, with the typography plugin, Inter Variable and Astro Icon with Iconify collections.
- Install with npm and the committed lockfile. The repository's `.npmrc` enables legacy peer dependency resolution.
- Use Astro Check, ESLint and Prettier with the Astro plugin for the existing checks. There is no dedicated npm test script.
- Use a Node version supported by the locked build dependencies. Astro and its MDX integration declare Node **22.23.4 or later**. The root manifest still advertises older Node versions and the sandbox configuration specifies Node 18. Netlify selects the Node 22 release line.

## Rationale

The history records upgrades to Tailwind 4, Astro 6 and Astro 7. Inferred from the implementation, the stack builds a content-focused site from templates and Markdown while keeping most rendering at build time.

## Alternatives Considered

No evaluated alternatives are documented. The earlier Astro and Tailwind versions are part of the upgrade history.

## Outcomes

Record compatibility outcomes from future dependency upgrades here.

## Evidence

- [Package manifest](../../package.json) and [lockfile](../../package-lock.json)
- [Astro configuration](../../astro.config.ts), [TypeScript configuration](../../tsconfig.json) and [npm settings](../../.npmrc)
- [ESLint configuration](../../eslint.config.js), [Prettier configuration](../../.prettierrc.cjs) and [editor settings](../../.editorconfig)
- [Netlify configuration](../../netlify.toml) and [sandbox configuration](../../sandbox.config.json)

## Related

- [Project Intent](../intent/project-intent.md)
- [Decision: Static site output and hosting](002-static-site-and-hosting.md)
- [Decision: Shared layouts and browser interactions](003-shared-layout-and-theme.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Accepted
- **Note**: Documented from the existing implementation.
