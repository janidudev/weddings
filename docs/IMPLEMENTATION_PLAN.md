# Implementation plan

Written 23 December 2026, before application code was changed. Brief: BUSINESS_PROFILE, DESIGN_SYSTEM, WEBSITE_REQUIREMENTS and MASTER_PROMPT (project root).

## Current state

- Generic "Forma" starter: Next.js 16.5.3 App Router, React 19.3, strict TypeScript, npm, plain CSS. Five routes, all sample content.
- Enquiries are stored in Neon/SQLite. No email delivery.
- `vendor/performance` checks file locations, script budgets (185 KiB) and enquiry safeguards.
- No logo, photographs or Git repository. The pre-change source is copied to `docs/archive/starter`.

## Decisions

| Topic | Decision | Reason |
|---|---|---|
| Framework, npm, webpack build | Keep | Works; the brief says to respect the repository |
| Styling | Tailwind CSS 4 with semantic tokens in `app/globals.css` | Preferred by the brief; replaces a one-page sample stylesheet |
| Enquiry storage | Remove Neon/SQLite, deliver by email through Resend | The brief asks for no personal-data persistence and no database |
| Rate limiter | Keep Upstash Redis for live delivery | Already present; durable on serverless |
| Performance plugin | Keep profile and budgets; repoint path checks to the new files with equal strength | PERFORMANCE.md allows this for custom layouts |
| `/enquire` | Permanent redirect to `/contact` | The brief names `/contact` |
| Speed Insights | Not loaded | The brief excludes tracking by default |
| Region copy | "Sri Lanka" only | Colombo base and service areas are unconfirmed |

## Routes and page design

| Route | Composition |
|---|---|
| `/` | Split hero with a full-height photo; service spreads of differing size and side; type-led jade statement; process as three spoken steps; feedback; FAQ preview; photo-backed enquiry close |
| `/about` | Statement opening, monochrome portrait offset against running text, approach, feedback themes |
| `/services` | Contents-page index grouped by weddings, celebrations and corporate |
| `/services/[slug]` (5) | One data-driven template with three opening layouts; own scope, questions, related services |
| `/portfolio` | Approved events only. Empty state today, category filter from six events in two or more categories |
| `/portfolio/[slug]` | Story, facts, JADE's role, gallery with accessible viewer, credits, related events |
| `/testimonials` | Reading page of labelled summaries linked to Google |
| `/faq` | Grouped native disclosures |
| `/contact` | Form beside direct contact details; inline confirmation |
| `/privacy` | Plain prose, marked as a draft |
| 404 | Branded, with home and service links |

Mobile: one column, 24px gutters, first CTA inside the first screen, dialog-based menu. Type: Cormorant Garamond and Manrope, fluid `clamp()` sizes from DESIGN_SYSTEM section 3.

## Components

Header, MobileMenu, Footer, PreviewNotice, Photo, Button/TextLink, FaqList, ServiceSpread, EnquiryBand, PortfolioCard, GalleryViewer, EnquiryForm, JsonLd. Client components: MobileMenu, NavLinks, EnquiryForm, GalleryViewer, PortfolioFilter.

## Content and assets

Typed modules in `content/`. Preview photographs are Unsplash-licensed, captioned on the page as placeholders and listed in `content/images.ts` with source and credit. None is presented as JADE's work.

## Phases, in dependency order

A foundation → B homepage → C inner pages → D enquiry → E SEO and performance → F verification. Status is in DEVELOPMENT_PROGRESS.md.

## Acceptance tests, defined before coding

1. Unit: schema (required, optional, limits, past date in Sri Lanka time, header injection); mail adapter (preview never calls the network, live success, provider failure, missing config, idempotency key); rate limiter.
2. End to end: every route returns 200 with one H1 and no console errors; unknown slugs return 404; internal links resolve; menu keyboard behaviour; form error, loading, retry, duplicate, preview, failure and success states; prefill validation.
3. No horizontal overflow at 320, 375, 390, 768, 1024, 1440 and 1920px. axe WCAG A/AA on every route at mobile and desktop.
4. SEO: unique title, description and canonical; sitemap and robots match the site stage; JSON-LD parses.
5. Lint, typecheck, production build, performance check, Lighthouse mobile (target 90+).
6. Fixture events appear only in the isolated fixture build.

## Risks

- Real imagery will change the crops: focal points are stored per asset.
- Launch depends on owner input listed in CONTENT_READINESS.md. Indexing and sending stay off until then.
