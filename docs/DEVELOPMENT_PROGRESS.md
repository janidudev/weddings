# Development progress

Last updated 23 December 2026. Test evidence is in [QA_REPORT.md](QA_REPORT.md).

| Phase | Status | Evidence |
|---|---|---|
| Planning | Verified | IMPLEMENTATION_PLAN.md, SYSTEM_ARCHITECTURE.md, CONTENT_READINESS.md |
| A. Foundation and design system | Verified | Build, lint and types pass |
| B. Homepage | Verified | Reviewed at 390, 768, 1024, 1440 and 1920px |
| C. Inner pages | Verified | 13 public pages, 404 and event template pass browser tests |
| D. Enquiries | Verified with mocks; **blocked** for real delivery | Needs Resend, Upstash and JADE's inbox |
| E. SEO and performance | Verified | Lighthouse mobile 96 to 100; script budgets pass |
| F. Final checks | Verified in Chrome | 84 browser tests and 14 unit tests pass |
| Launch | **Blocked** | Waiting on the owner items in CONTENT_READINESS.md |

## Acceptance checklist

- [x] All routes render; unapproved events cannot be published
- [x] Consistent with DESIGN_SYSTEM.md, with the deviations below
- [x] Links, menu, questions and form work; invalid addresses show the branded 404
- [x] Form handles every case listed in the requirements
- [x] Preview never sends; incomplete live setup refuses to send
- [x] No invented claims, reviews, stories or prices
- [x] Responsive, keyboard, reduced-motion and axe checks
- [x] Metadata, sitemap, robots and structured data; preview blocks indexing
- [x] Lint, types, tests and production build pass
- [x] Lab performance measured
- [x] Owner blockers and README documented
- [ ] Real email delivery
- [ ] Approved JADE photographs and portfolio events

## Deviations

- Placeholder photography is from Unsplash and captioned as such, because no approved JADE images were supplied.
- The portfolio shows an empty state until JADE approves an event.
- Confirmation appears in place of the form, so there is no `/thank-you` page.
- The starter's database, inbox script and `/enquire` page were replaced by email delivery and `/contact`. The originals are in `docs/archive/starter`, and `/enquire` redirects.
- `.env.local` still holds the starter's old variable names. It was not changed; replace them using `.env.example`.
