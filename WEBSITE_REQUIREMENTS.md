# JADE Events — Website Requirements & Acceptance Criteria

Read BUSINESS_PROFILE.md and DESIGN_SYSTEM.md first. Build a complete responsive business website, not just a homepage, dashboard or mockup.

## 1. Product objective and scope

Create a premium, trust-building public website for JADE Event Planners that helps potential wedding, corporate and private event customers discover services through search, understand planning support, browse genuine work and submit qualified enquiries.

In scope: public website, service pages, portfolio and event details, approved customer feedback, FAQs, enquiries, contact, basic privacy content, SEO, responsive performance, source documentation and production-readiness checks.

Out of scope unless explicitly requested: ERP, POS, CRM, admin portal, customer accounts, payment collection, real-time calendar booking, newsletter, AI chatbot, custom CMS, blog with fake articles and complex analytics/tracking. Enquiries request a response; they do not guarantee bookings or date availability.

Primary audience: couples and families planning a Sri Lankan wedding or pre-wedding function. Secondary: corporate event organizers and private celebration clients. Use English by default; no translations or geographic claims without approval.

Primary conversion: Plan Your Event (enquiry). Secondary: Explore Our Portfolio, Explore Services, contact/phone and approved WhatsApp channel.

## 2. Route map and deliverables

Implement these routes using the project's framework conventions. All pages share consistent header/footer and visual tokens, while the main compositions vary by content.

| Route | Content and function |
|---|---|
| / | Homepage: hero, services, selected work, why JADE, process, reviews, FAQs preview, enquiry CTA |
| /about | Approach, team information only where verified, values grounded in public evidence, CTA |
| /services | Service overview and links to all detailed service pages |
| /services/wedding-planning | Overview, planning scope, service-specific questions, related portfolio, CTA |
| /services/wedding-day-coordination | Day-of support, vendor and timeline coordination, distinct service copy and enquiry CTA |
| /services/pre-wedding-celebrations | Pre-wedding and Sangeet planning; avoid unconfirmed service promises |
| /services/corporate-events | Corporate planning overview, coordination and enquiry CTA |
| /services/private-celebrations | Milestone, private and intimate celebrations, enquiry CTA |
| /portfolio | Approved event galleries, category navigation if sufficient genuine data exists |
| /portfolio/[slug] | Individual event story, approved images and credits, JADE's role, related stories and enquiry CTA |
| /testimonials | Genuine or transparently summarized feedback, Google source link |
| /faq | Practical answers, grouped only if needed; no invented terms |
| /contact | Enquiry form, verified phone/email, relevant social links, optional approved WhatsApp |
| /privacy | Draft privacy notice specific to form usage, flagged as pending owner/legal review before live launch |
| /thank-you (optional) | Honest acknowledgement only on valid submission; alternatively render confirmation inline |
| not-found | Branded 404 with homepage and service navigation |

Implement service detail routes using a reusable data-driven template with varied relevant content and unique metadata. Do not publish a fictitious portfolio detail route. If approved stories are unavailable, implement and test the detail template with isolated test fixtures, hide fictional records from public navigation and production bundles, and use a tasteful portfolio empty state for the preview. Mark final content as a launch blocker. Keep invalid slugs as real 404 responses.

## 3. Homepage content specification

1. Header: brand name, concise navigation, Plan Your Event CTA.
2. Hero: exact business identity, one clear value proposition, approved event photography or disclosed preview placeholder. Suggested copy is in BUSINESS_PROFILE.md.
3. Trust: dated Google rating and review count only if verified and sourced; avoid stale live claims. Use one compact trust line instead of a wall of badges.
4. Services: wedding planning, day coordination, pre-wedding celebrations, corporate events and private celebrations; readable short descriptions and detail links.
5. Selected work: verified photos and real case studies only. If none, treat the gallery as a pending content area rather than presenting unrelated images as actual work.
6. About/why JADE: calm, personalized planning, creative care and reliable coordination, supported by review themes.
7. Process: propose consultation, planning and event coordination as general enquiry journey; do not invent formal package steps or response-time guarantees.
8. Reviews: concise feedback summaries, link to original public profile. Use direct quotes only with approved source text/permission as appropriate.
9. Practical FAQ preview: choose relevant questions from FAQ page.
10. Closing enquiry: strong clear CTA with a short reassuring line; no artificial urgency.
11. Footer: verified business contact, nav, social links, privacy.

Not every section needs an eyebrow, decorative label, repeated headline or CTA. Avoid redundant claims.

## 4. Key user journeys

A. Wedding lead: home -> wedding planning -> real portfolio details -> enquiry with event type prefilled -> honest submission confirmation.
B. Referral/social visitor: home or portfolio -> testimonials -> contact -> submit or call.
C. Corporate lead: search landing page -> specific service scope -> contact with corporate event selected.
D. Mobile: navigation opens/closes, service and portfolio browsing, contact actions accessible without scrolling past irrelevant content.
E. Returning visitor: find phone/email and FAQ easily; direct contact page works.
F. Invalid route/empty portfolio/form failure: provide an understandable state and a useful next action.

All primary/secondary CTA destinations must work, including service-prefill links. Keep query parameters validated. Do not depend on hover for navigation.

## 5. Enquiry form requirements

A concise form, single page with responsive layout.

| Field | Required? | Validation / guidance |
|---|---|---|
| Full name | Yes | Trim; sensible max 100 chars; allow international names |
| Email | Yes | Valid email, max 254 chars |
| Phone | Yes | International input, reasonable length; allow spaces, plus and country codes |
| Event type | Yes | Fixed supported options incl. Other |
| Preferred date | No | Valid calendar date or leave blank if undecided; server validates not in past using Sri Lanka business date |
| Venue/location | No | Free-text, max 200 chars |
| Estimated guest count | No | Optional number or simple ranges; reject negative input |
| Estimated budget | No | Optional amount/range or undecided; label currency explicitly if used, no invented packages |
| Additional requirements | No | Plain text, max 2000 chars |
| Consent acknowledgement | Where appropriate | Clear permission to contact regarding enquiry; separate from any marketing consent |

Requirements:
- Use schema validation on client and server, not just browser attributes.
- Accessible labels, inline validation, error summary/status when needed, loading state and duplicate-submit prevention.
- Preserve entered fields after recoverable errors. Clear only after actual send acknowledgement.
- Route handler or server action validates and rate limits, rejects malformed payloads, handles spam honeypot and unexpected errors, no disclosure of internal errors.
- Use server-only mail provider credentials; no client-side secret or arbitrary recipient/from fields. Safe subject and reply-to; sanitize text if generating HTML, prevent header injection.
- Send enquiry only to the explicitly configured, owner-approved recipient. Use Resend if selected and configured; use a verified sending domain. Optional customer acknowledgement only after approval; do not misrepresent delivery/booking.
- Preview/dev mode must not send to real businesses by default. Explicit mode gate and test/dummy recipient. Show a clearly marked preview result if delivery is simulated, never actual success.
- In production, if mail is not configured or fails, report that enquiry could not be sent and show appropriate contact alternatives. Never silently swallow failures or pretend email succeeded.
- No personal-data persistence by default; avoid logging full payloads. If durable storage is later wanted, document a separate scope and privacy approach.
- Use environment variables and document configuration. No external SMS or WhatsApp sending; optional click-to-chat opens only an approved verified number. Do not request booking deposits.
- Provide .env.example with placeholders and explanation. Real secrets go in local/deployment settings only.

## 6. Data and content architecture

Centralize business profile, verified contacts, services, FAQ content, testimonial summaries and portfolio event data in structured, typed content modules. Keep preview/approved status and source date separate from renderable marketing copy. Avoid repeating hardcoded business info in many components.

Suggested types: SiteConfig, ContactChannel, Service, PortfolioEvent, PortfolioImage, TestimonialSummary, FAQItem, EnquiryPayload. Validate slugs and local asset paths. Service copy should be unique and grounded. Event detail fields must be optional where data is absent; render only known details.

Maintain a separate content/asset readiness register (e.g. docs/CONTENT_READINESS.md) including owner decisions, source/rights, launch blockers. Avoid storing unapproved private event details. Do not fabricate address, founders, projects, prices, credentials or coverage. No fake ratings or counters. Use business phone/email only where verified and refresh if owner provides newer details.

## 7. Technology and project setup

Preferred: Next.js App Router, strict TypeScript, Tailwind CSS, pnpm, React Hook Form + Zod as helpful, Resend server-side, CSS-first animation with Motion only if warranted, icons from Lucide only where needed. Use the existing repo's package manager/versions unless there is a clear reason to migrate. Do not pin invented latest versions; verify compatible local package versions. shadcn/ui may provide accessible primitives, but override default styling to match editorial theme. No unnecessary UI libraries.

Favor Server Components and static generation for marketing pages; client components only for interactions. Use server-side enquiry handler, shared validation and isolated adapter for mail/rate limiting. Deployable to Vercel; no deployments or domain changes without explicit authorization.

Suggested structure (adapt to existing repo):
- app/ — layout, route groups, page files, metadata, not-found and API route.
- components/layout/ — header, navigation, footer.
- components/sections/ — hero, services, editorial portfolio, feedback, FAQ, CTA.
- components/ui/ — design primitives.
- components/forms/ — enquiry form, controls and status.
- content/ — typed verified business, services, portfolio, FAQ and feedback.
- lib/ — seo, validation, mail, rate limit and utils.
- public/images/ — optimized, authorized assets.
- tests/ — schema, route and UI/e2e tests.
- docs/ — planning, progress, content readiness and audit reports.

Use package scripts for dev, build, start, typecheck, lint and applicable tests. Preserve existing working files; do not delete unrelated assets or rewrite a project unnecessarily. No destructive Git or filesystem actions.

## 8. SEO and discoverability

SEO is a core deliverable, not a promise of rankings.

- Unique accurate page title, description, canonical and relevant headings for every indexable route.
- Semantic HTML and meaningful internal links; avoid duplicate copy or keyword stuffing.
- Generate sitemap and robots configuration; include only approved indexable pages, exclude private/preview/empty/unapproved content.
- Preview deployments should be noindex; set production indexing only after content and owner readiness.
- Open Graph and social metadata per page, approved sharing images with dimensions; no fabricated star ratings.
- Use appropriate Organization/LocalBusiness schema only with verified public business fields. Do not invent address, geocoordinates or service areas; omit unavailable fields. Do not promise rich results or use misleading review markup.
- Use accurate image alt text; URLs concise and stable; broken links return useful 404.
- Use keyword targets from BUSINESS_PROFILE.md as editorial guidance; confirm service areas and search relevance.
- Google Search Console and Google Business Profile connection are manual owner-authorized launch steps. No analytics/tag tracking requested; do not add tracking by default.
- No clickbait, spam location pages, scraped copy or guaranteed SEO results.

## 9. Performance goals

Aim for fast perceived navigation and minimal JS, not an unsupported guarantee of 100ms or 100 Lighthouse scores:
- Optimize LCP hero (appropriate image sizing, avoid lazy-loading the main hero, use suitable priority/preload only where warranted).
- Lazy-load below-fold images; use responsive sizes and modern formats; reserve aspect ratio and avoid layout shifts.
- Subset and preload only critical fonts where useful. Minimize render-blocking work; no giant video or unnecessary client-side packages.
- Static rendering/cache for public content, no heavy data requests; use built-in route prefetching responsibly. Avoid pointless polling or over-prefetching.
- Use stable keys, minimal client state and reasonable chunking. Preserve accessibility at every speed.
- Target field Core Web Vitals at p75: LCP <=2.5s, INP <=200ms, CLS <=0.1 after launch when real data exists. Before launch, record lab metrics separately and explain limitations. Lighthouse mobile performance target >=90 when practical; report actual results, test conditions and gaps.
- Audit bundle size, images, network requests and responsive render; document measured results rather than inventing metrics.

## 10. Security, accessibility and deployment readiness

- No exposed secrets, committed .env, PII in logs or dangerous raw HTML.
- Server-side validation and appropriate production rate limit/spam controls; no unbounded memory store in serverless production. If durable limiter unavailable, flag launch blocker, keep preview safe.
- Use HTTPS in production, safe outbound URL handling and sensible security headers tested against framework needs. Do not add a restrictive CSP that silently breaks the app.
- Keyboard navigation, skip link, focus ring, reduced-motion support, readable contrast, accessible form, semantic headings, proper dialog/menu state.
- Privacy notice must match implementation, list data categories, purpose, delivery/retention as known and contact; require owner review of applicable legal requirements. Do not claim legal compliance certification.
- Test confirmed configuration before launch without sending unsolicited real emails. No production deploy unless separately authorized.

## 11. Acceptance checklist

- [ ] All specified public routes and legitimate service details render; portfolio template works and unapproved content cannot be mistaken for real work.
- [ ] Each page is original, visually polished and consistent with DESIGN_SYSTEM.md.
- [ ] All links, nav, CTA, mobile menu, FAQ and enquiry interactions work.
- [ ] Invalid service/event routes render branded 404.
- [ ] Enquiry validation works with valid/invalid input, blank optional fields, past date, server rejection, spam, duplicate submission, network failure and success.
- [ ] Preview mode never sends real client mail; production configuration fails safely.
- [ ] No fabricated claims, reviews, client stories, pricing or unsupported business info.
- [ ] Responsive checks at specified breakpoints; no clipping, layout overflow or unusable touch targets.
- [ ] Keyboard and reduced-motion checks plus accessibility automation where available.
- [ ] SEO titles, metadata, canonical, sitemap, robots and schema checked; preview noindex in correct environment.
- [ ] Source lint, strict typecheck, tests and production build run successfully when tooling allows.
- [ ] Performance lab audit and actual measured findings documented; unmeasured claims are not reported as results.
- [ ] Owner content and deployment blockers clearly documented.
- [ ] README includes install, scripts, config, image/content editing, email setup and deployment steps.

A complete code implementation can be preview-ready while still awaiting owner-approved assets, business details and mail credentials. Distinguish these statuses explicitly.
