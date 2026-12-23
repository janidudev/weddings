# QA report

Tested 23 December 2026 on Windows 11, Node 24 and desktop Chrome, using local production builds.

**Result:** ready to preview. Not ready for launch: the owner items in [CONTENT_READINESS.md](CONTENT_READINESS.md) are open and no real email has been sent.

## Automated checks

| Command | Result |
|---|---|
| `npm run lint` | Pass |
| `npm run check` | Pass |
| `npm test` | 14 of 14 pass |
| `npm run performance:verify` | Pass. 175 to 184 KiB of script per page against a 185 KiB limit; one expected warning, explained in PERFORMANCE.md |
| `npm run test:e2e` | 84 of 84 pass |
| `npm audit --omit=dev` | 0 known vulnerabilities |

The browser tests cover:

- **Pages:** all 13 public pages, the 404, internal links, page titles, canonicals, sitemap, robots and structured data
- **Layout:** no sideways scrolling at 320, 375, 390, 768, 1024, 1440 and 1920px
- **Accessibility:** axe on every page at phone and desktop widths, plus the menu, form errors, questions and gallery by keyboard, and reduced motion
- **Form:** empty, invalid, past date, spam, oversized, double click, lost connection and retry, provider failure, rate limit and success
- **Portfolio:** list, filter, event page and gallery, using test events that never reach the real build

## Lighthouse

Version 13.9.1 on the local production build, with images already generated. One run per page. Mobile uses Lighthouse's default slow 4G and 4x CPU slowdown.

| Page | Performance | Accessibility | Best practices | LCP | CLS | TBT |
|---|---|---|---|---|---|---|
| Home, mobile | 97 | 100 | 100 | 2.5 s | 0 | 80 ms |
| Services, mobile | 96 | 100 | 100 | 2.3 s | 0 | 160 ms |
| Wedding planning, mobile | 100 | 100 | 100 | 1.4 s | 0 | 50 ms |
| Contact, mobile | 98 | 100 | 100 | 0.8 s | 0 | 170 ms |
| Home, desktop | 100 | 100 | 100 | 0.3 s | 0 | 0 ms |

SEO scores 100 on a live-stage build of the home page. The preview scores 66 to 69 because it blocks indexing on purpose.

These are lab results. INP and real visitor speeds can only be measured after launch.

## Found and fixed

- Enquiry page over its script budget (191 KiB): validation now loads when someone starts the form
- Focus did not reach the error list when errors arrived after a delay
- Server errors disappeared if the validation file failed to load
- Skipped heading level on the portfolio list, and two navigation areas with the same name
- Email address breaking mid-word on phones
- Soft hero photo, and a guest's face visible in one placeholder photo (cropped out)

## Not tested

- Real email delivery and the live rate limiter. Both were tested with mocks only.
- Safari, Firefox, physical phones and screen readers
- The updated GitHub Actions workflow, which has not run
- Social and Google links, which need the owner to open and confirm them
