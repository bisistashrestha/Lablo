# Lablo production hardening report

## Quality verification

The Quality phase adds repeatable checks for formatting, linting and TypeScript, prerendered HTML, internal links, browser smoke behavior, keyboard navigation, responsive layout, WCAG accessibility, and Lighthouse.

| Check                            | Result                                                                        |
| -------------------------------- | ----------------------------------------------------------------------------- |
| Production build                 | Pass; all public routes prerendered                                           |
| ESLint and TypeScript            | Pass; zero ESLint warnings                                                    |
| Prettier                         | Pass                                                                          |
| Static output and internal links | Pass; 18 prerendered pages checked                                            |
| HTML validation                  | Pass                                                                          |
| Playwright                       | Pass; 7 tests, including all routes and 320, 768, 1280, and 1920 px viewports |
| axe WCAG 2.2 AA scans            | Pass on home, AI subject, and First Order Unification pages                   |

## Lighthouse mobile scores

Measured locally on 2026-12-04 with Lighthouse CI, mobile emulation at 375 × 812, one run per page. The retrospective baseline uses the original pre-hardening revision `040dadc`; the after scores use the completed site. Scores are lab measurements and may vary by machine.

| Page                    | Performance Before → After | Accessibility Before → After | Best Practices Before → After | SEO Before → After |
| ----------------------- | -------------------------: | ---------------------------: | ----------------------------: | -----------------: |
| Home                    |                   99 → 100 |                      96 → 96 |                       96 → 96 |          100 → 100 |
| AI subject              |                   99 → 100 |                     95 → 100 |                       96 → 96 |          100 → 100 |
| First Order Unification |                   99 → 100 |                     96 → 100 |                       96 → 96 |          100 → 100 |

The original revision's Lighthouse collection completed, but its recommended assertions returned a nonzero status for contrast, browser-console errors, unused JavaScript, and render-blocking requests. The score reports were generated. The current Lighthouse CI configuration gates accessibility at 95 and reports performance, SEO, and best-practices thresholds for follow-up.

## User-visible Quality changes

- Added a keyboard-only skip-to-content link and clearer keyboard focus indicators.
- Improved contrast for muted labels and code line numbers.
- Reduced motion when the operating system requests it.
- Adjusted narrow and tablet layouts to prevent horizontal overflow and allow filters to wrap.
- Added accessible state announcements to catalog search and filters.

## Reproducing checks

```sh
npm run build
npm run lint
npm run format:check
npm run check:static
npm run check:html
npm run test:e2e
npm run lighthouse
```

## Manual steps for the site owner

- [ ] Confirm the production hostname. The site currently uses `https://lablo.vercel.app` for canonical metadata, sitemap URLs, and `security.txt`.
- [ ] In Vercel, attach the confirmed production domain and configure DNS. Add the `www` hostname if it should redirect to the apex domain; the current redirect only covers `www.lablo.vercel.app`.
- [ ] Verify the domain in Google Search Console and Bing Webmaster Tools, then submit `https://<confirmed-domain>/sitemap.xml` to each.
- [ ] The response already sends the HSTS preload directive. After confirming every affected hostname and subdomain supports HTTPS, submit the domain to the HSTS preload service and monitor its requirements.
- [ ] Review the Gitleaks workflow result in GitHub Actions. The pre-change audit did not record a scan result or identify a credential to rotate; rotate any credential that the completed scan flags.
- [ ] Configure GitHub branch protection to require the `app-checks` and `secrets` workflow jobs before merging.

No analytics provider choice or contact email is needed for the current configuration. `security.txt` uses GitHub's private vulnerability reporting link rather than an invented email address.
