# JADE Events website

Public website for JADE Event Planners, Sri Lanka. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.

The site runs as a **preview** until you mark it live: it shows a notice, blocks search indexing and never sends enquiries. See [docs/CONTENT_READINESS.md](docs/CONTENT_READINESS.md) for what JADE must supply before launch.

## Run it locally

Needs Node 24.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. No environment variables are needed for the preview. To check the production build, run `npm run build`, then `npm start`.

## Environment variables

Copy `.env.example` to `.env.local`. Never commit real values.

| Variable | Purpose |
|---|---|
| `SITE_URL` | Public address, used for canonical links and the sitemap |
| `SITE_STAGE` | `preview` (default) or `live` |
| `ENQUIRY_DELIVERY` | `preview` (default, sends nothing), `test` or `live` |
| `RESEND_API_KEY` | Sends enquiry emails |
| `ENQUIRY_FROM` | Sender on a domain verified in Resend |
| `ENQUIRY_TO` | JADE's enquiry inbox, used in `live` |
| `ENQUIRY_TEST_TO` | Your own test inbox, used in `test` |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Rate limiting, required for `test` and `live` |
| `CACHE_NAMESPACE` | A different value for each environment |

`SITE_URL` and `SITE_STAGE` are built into the pages, so rebuild after changing them.

## Edit content

| To change | Edit |
|---|---|
| Phone, email, social links, Google rating, WhatsApp, city | `lib/site.ts` |
| Services | `content/services.ts` |
| Questions | `content/faq.ts` |
| Review summaries | `content/testimonials.ts` |
| Portfolio events | `content/portfolio.ts` |
| Photographs | `content/images.ts` |
| Home, About, Contact and Privacy text | The matching `page.tsx` in `app/` |
| Colours, type and spacing | `app/globals.css` |

### Photographs

1. Get written permission from the photographer and the people pictured.
2. Save a WebP of 200 KiB or less in `public/images`, with no spaces in the name.
3. Add it to `content/images.ts` with its real width and height, alt text, credit, source and permission. Set `status` to `"approved"` and `focal` to the part that must stay in frame.

The caption changes from "Placeholder photo" to "Photo" with the status. Never mark a stock photo as approved JADE work.

### Portfolio events

Add an event to `content/portfolio.ts` using the fields in `content/portfolio-types.ts`. Only events with `status: "approved"` are published. They appear on the portfolio page, get their own page and join the sitemap. The empty state then goes away. Leave out any fact you cannot confirm.

## Set up email

1. In Resend, add JADE's domain and the DNS records it gives you. Wait for it to be verified.
2. Create an Upstash Redis database.
3. On a protected deployment, set `ENQUIRY_DELIVERY=test` and `ENQUIRY_TEST_TO` to your own inbox. Submit an enquiry and check it arrives with the right reply address.
4. For launch, set `ENQUIRY_DELIVERY=live` and `ENQUIRY_TO`. This works only when `SITE_STAGE=live`.

If email or rate limiting is unavailable, the form says the enquiry was not sent and shows the phone number and email address. Enquiries are not stored, so watch Resend for failed deliveries.

## Tests

| Command | Checks |
|---|---|
| `npm run lint` and `npm run check` | Code rules and types |
| `npm test` | Validation and email delivery logic |
| `npm run performance:verify` | Production build and script budgets |
| `npm run test:e2e:build`, then `npm run test:e2e` | Every page in Chrome: links, form, accessibility, layout and SEO |

Browser tests use mocked email and rate-limit services. They send nothing. They need Google Chrome installed. Run `npm run format` before committing.

## Deploy

Nothing has been deployed. These steps are for Vercel, which the rate limiter relies on for visitor IP addresses. On another host, change how `limit()` in `lib/limit.ts` reads the visitor's address first.

1. Put the project in a private Git repository and import it into Vercel with Node 24.
2. Deploy with the default preview settings and review it with JADE.
3. Clear every launch blocker in `docs/CONTENT_READINESS.md`. The draft note on the privacy page disappears when the site is live, so finish the legal review first.
4. Test email as described above.
5. Set the live variables for Production only, including the final `SITE_URL`. Connect the domain and redeploy.
6. Check that the preview notice is gone, pages no longer send an `X-Robots-Tag: noindex` header, and `/robots.txt` lists the sitemap. Send one agreed test enquiry.

To undo a release, promote the previous deployment in Vercel. To stop enquiry emails without hiding the site, remove `RESEND_API_KEY` and redeploy. The form then points visitors to phone and email.

## More

- [Architecture](docs/SYSTEM_ARCHITECTURE.md)
- [Test results](docs/QA_REPORT.md)
- [Progress](docs/DEVELOPMENT_PROGRESS.md)
- [Performance checks](PERFORMANCE.md)
- `docs/archive/starter` holds the original starter files that this site replaced.
