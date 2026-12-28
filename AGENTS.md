# AGENTS.md

## Setup Commands

Use Node 22.23.4 or later, as required by the locked Astro and MDX packages. This baseline was verified with Node 24.22.1. Netlify uses the Node 22 release line.

| Task                        | Command           |
| --------------------------- | ----------------- |
| Install locked dependencies | `npm ci`          |
| Run the development server  | `npm run dev`     |
| Build the static site       | `npm run build`   |
| Preview the build locally   | `npm run preview` |
| Run project checks          | `npm run check`   |

The check command runs Astro Check, ESLint and Prettier in sequence. Run the stages individually with `npm run check:astro`, `npm run check:eslint` and `npm run check:prettier`. The repo does not define an `npm test` script. See the [baseline verification](context/evolution/changelog.md) for existing check failures. Hosted contact processing and CMS sign-in require the configured services.

## Code Style

- Use Astro components and typed props for layouts, page widgets and reusable UI. Use `~/` for the project's source alias.
- Use Tailwind utility classes and the shared CSS theme tokens. Keep site and navigation defaults in their existing config and navigation modules.
- Follow the checked-in formatter settings of two-space indentation, single quotes, semicolons and a 120-column print width. Use the Astro integration for Prettier when formatting `.astro` files.
- Follow the [implementation patterns](context/knowledge/patterns/) for the area being changed.

## Context Files to Load

Start with the [framework reference](context/.context-mesh-framework.md) and [project intent](context/intent/project-intent.md). Load the relevant [feature intent](context/intent/), [decisions](context/decisions/) and [patterns](context/knowledge/patterns/) by following the links from the project or feature. Check [known anti-patterns](context/knowledge/anti-patterns/) when present and use the [changelog](context/evolution/changelog.md) for the verification baseline.

The framework reference is copied from the upstream Context Mesh repository at `d65386b`. Its three related links point to the corresponding upstream files. The upstream MIT notice is included. [Upstream reference](https://github.com/jeftarmascarenhas/context-mesh/blob/d65386bd2caaaa9338aa7d163bcd850f18925442/context/.context-mesh-framework.md) · [License](context/LICENSE.context-mesh)

## Project Structure

| Path                                                               | Contents                                                                                 |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `context/intent/`, `context/decisions/`, `context/knowledge/`      | Project purpose and features, architecture decisions, and implementation examples        |
| `context/agents/`, `context/evolution/`                            | Optional reusable agent instructions and the context history                             |
| `src/pages/`, `src/layouts/`                                       | Static page routes, blog, tag archives, RSS and page shells                              |
| `src/components/`                                                  | Shared UI, page widgets, blog views, head metadata and site scripts                      |
| `src/content/`, `src/content.config.ts`                            | Post and author files and their schemas                                                  |
| `src/utils/`, `src/navigation.ts`, `src/config.yaml`               | Content, URL and image helpers, navigation and site settings                             |
| `src/assets/`, `public/`                                           | Processed styles and images, directly served assets, CMS entry point and host directives |
| `vendor/integration/`                                              | Vendored AstroWind configuration integration                                             |
| `netlify/edge-functions/`, `netlify.toml`, `vercel.json`           | Hosted contact guard and static deployment configuration                                 |
| `astro.config.ts`, `package.json`, `package-lock.json`, `.github/` | Build integrations, dependency pins, scripts and repository automation settings          |

## AI Agent Rules

1. Load the relevant context and inspect the source before implementation. Follow Plan → Approve → Execute from the framework. Present the files and approach, then obtain approval before executing the implementation plan.
2. Use the accepted decisions and patterns. If a change requires a new technical approach, document the decision before implementation and link it to the relevant intent.
3. Keep feature intent focused on user behavior and purpose. Put technical choices in decisions and code examples in patterns. Link related records in both directions.
4. After an implementation change, update affected feature intent, record decision outcomes where applicable and update the changelog. Add a learning or pattern for significant reusable findings.
5. Use source and context to answer exploration questions. Create new context records when the user requests them or the implementation workflow calls for them.

## Definition of Done (Build Phase)

- [ ] Relevant feature intent and an accepted decision were in place before implementation.
- [ ] The implementation follows the accepted decisions and documented patterns.
- [ ] The relevant build and checks pass, or existing blockers are reported with verification details.
- [ ] The feature acceptance criteria are verified at the appropriate entry point.
- [ ] Related context and the changelog reflect the result.
