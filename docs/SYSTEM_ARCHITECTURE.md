# System architecture

## Structure

- `app/` routes, metadata, `api/enquiries`, sitemap, robots
- `components/` `layout`, `sections`, `ui`, `forms`, `portfolio`
- `content/` typed copy and data: site, services, faq, testimonials, portfolio, images
- `lib/` `enquiry` (shared schema), `enquiry-options` (event types and dates), `mail`, `limit`, `api`, `stage`, `seo`
- `tests/` `unit` (node:test), `e2e` (Playwright), `fixtures`

## Rendering

All pages are static. Service pages keep the 900-second revalidation required by the performance profile. Only the enquiry API runs per request. Client JavaScript is limited to the menu, current-page nav state, form, gallery viewer and portfolio filter.

## Enquiry flow

1. The form loads the shared Zod schema when someone starts it, validates, then sends JSON with a UUID that stays the same for an unchanged retry.
2. `POST /api/enquiries` rate limits, caps the body at 16 KiB, validates again and checks the honeypot.
3. `lib/mail.ts` delivers according to `ENQUIRY_DELIVERY`:

| Mode | Behaviour | Visitor sees |
|---|---|---|
| `preview` (default) | No network call | "Preview only. Nothing was sent." |
| `test` | Resend to `ENQUIRY_TEST_TO` only | "Test enquiry sent" |
| `live` | Resend to `ENQUIRY_TO` | "Your enquiry has been sent" |

Missing configuration, provider errors and limiter outages return 503. The form keeps its values and shows phone and email alternatives. The enquiry UUID is Resend's idempotency key, so a retry cannot send twice. Enquiries are not stored or logged.

## Environment variables

See `.env.example`. All are server-only.

`SITE_STAGE=live` turns off the preview notice and allows indexing. On Vercel, non-production deployments are always treated as preview.

## Security

- Recipient and sender come only from the environment. Plain-text email; control characters are stripped from subject and reply-to.
- Live rate limit: 10 attempts per IP per minute in Upstash, failing closed. Preview uses a bounded in-memory limiter.
- Headers: nosniff, referrer policy, permissions policy, `frame-ancestors`, `base-uri`, `object-src`, `form-action`. A full script CSP needs nonces, which would make the static pages dynamic.

## Fixtures

`PORTFOLIO_FIXTURES=1` aliases `content/portfolio` to `tests/fixtures/portfolio` and builds to `.next-fixtures`. The configuration refuses this on Vercel or when `SITE_STAGE=live`.
