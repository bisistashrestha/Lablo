# Lablo

Lablo is an engineering lab exam-preparation site. It presents practical programs with source code, sample input and output, walkthroughs, state-space traces, common mistakes, and viva questions. The project is built as a static-first Next.js site and has no application backend or user accounts.

## Stack

- Next.js 16 App Router
- React 19 and TypeScript
- Custom CSS and self-hosted, subset WOFF2 fonts
- Vercel hosting and Vercel Web Analytics

## Local development

Requirements: Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` while the development server is running.

## Common commands

| Command                | Purpose                                                                                                                       |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`         | Run ESLint and TypeScript checks.                                                                                             |
| `npm run format`       | Format source, configs, scripts, tests, and Markdown.                                                                         |
| `npm run format:check` | Verify formatting without changing files.                                                                                     |
| `npm run build`        | Create the optimized production build and apply strict CSP hashes.                                                            |
| `npm run start`        | Serve the production build locally.                                                                                           |
| `npm run check:static` | Check prerendered pages, headings, skip links, images, and internal links. Requires a build.                                  |
| `npm run check:html`   | Validate generated HTML. Requires a build.                                                                                    |
| `npm run test:e2e`     | Run Playwright smoke, keyboard, viewport, and axe checks. Requires a build and a Playwright browser.                          |
| `npm run lighthouse`   | Run Lighthouse CI on mobile for the home, AI subject, and a representative experiment page. Requires a build and Chrome/Edge. |

Install the Playwright browser for your platform with `npx playwright install chromium`. On Windows, the Playwright config uses installed Microsoft Edge.

## Content and routes

- Subject and experiment data lives in `src/data/`.
- Subject and experiment routes are generated from that data under `src/app/subjects/` and `src/app/programs/`.
- SEO titles, descriptions, canonical URLs, and the production origin are configured in `src/lib/seo.ts`.
- `SEO.md` records the content review, current gaps, target queries, and an editorial plan.

When adding an experiment, provide accurate input and output examples, a clear explanation, common mistakes, and viva questions. Add a state tree when it helps show the search or reasoning process. Do not add unverified syllabus claims or requirements.

## Deployment and checks

Vercel builds the app with `npm run build`. The GitHub Actions workflow runs lint, format, build, static-output checks, HTML validation, Playwright, Lighthouse CI, dependency audit, and secret scanning.

Set the production origin in `src/lib/seo.ts` if the deployment domain changes. Configure any custom-domain DNS and redirects in Vercel before submitting the sitemap to search engines.
