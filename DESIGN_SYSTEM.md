# JADE Events — UI/UX and Design System

Status: Proposed art direction for the website preview. The owner's approved brand identity and imagery take precedence once supplied. Read BUSINESS_PROFILE.md and WEBSITE_REQUIREMENTS.md before implementing.

## 1. Creative direction

Design an original, premium wedding planning website: **Luxury Editorial + Organic Minimalism + Fine Art Portfolio + Quiet Luxury**. It should evoke a thoughtfully art-directed wedding magazine, not a software dashboard or a generic AI landing page. The visual hierarchy is photography first, expressive typography second, functionality third; functionality must nevertheless remain obvious and accessible.

Core qualities: graceful, calm, warm, refined, personal, composed, trustworthy, culturally relevant to Sri Lankan celebrations, modern without looking trendy. Make the page feel bespoke to JADE. Use the brand promise of stress-free planning through clarity, calm pacing and easy navigation.

Do not copy another website, template, artwork or exact interface. References are for principles only: luxury fashion editorials, independent wedding photography portfolios, print magazine spreads, fine-art gallery sites.

### Art direction rules

- Establish one visual concept across all pages: an editorial wedding journal, with restrained jade details and warm neutral backgrounds.
- Photos carry the atmosphere. Use large images, intentional cropping, asymmetrical layouts, full-bleed or framed editorial compositions and occasional generous uninterrupted whitespace.
- Design each section for its own purpose. Do not repeat a sequence of identical heading + three-card blocks. Use a combination of split layouts, alternating media/text, editorial image grids, a single feature story, full-width images and simple text lists.
- Contrast a composed, quiet hero with more dynamic but orderly portfolio compositions. Form, policy and FAQ pages should be particularly simple.
- Use crisp straight edges and thin rules. Do not turn the site into a rounded-card SaaS UI.
- Prefer a natural rhythm over heavy decoration: a jade section, a light section, a portfolio spread and a spacious call to action. Do not use visual effects simply to fill space.
- Never place text over a busy photo unless the crop and contrast make it clearly readable. Prefer the editorial split hero.

## 2. Color system

| Token | Hex | Role |
|---|---|---|
| surface | #FAF9F6 | Primary porcelain background |
| surface-warm | #F0EBE3 | Secondary ivory background |
| brand | #244638 | Deep jade primary CTA, headings, deep background |
| brand-hover | #19372B | Darker hover and active state |
| sage | #A5B2A2 | Restrained secondary accent |
| champagne | #B69B76 | Decorative hairlines or small nonessential details |
| ink | #272824 | Primary reading text |
| muted-ink | #5D6058 | Secondary copy |
| line | #D8D8CE | Subtle separators |
| white | #FFFFFF | Text on dark jade where suitable |
| error | #9C302D | Error/status text |
| success | #245C3A | Valid submission feedback |

Use approximately 65% porcelain/ivory, 20% photography, 10% jade and 5% accents as a directional balance, not a mathematical requirement. Do not use sage or champagne for small text on light backgrounds without verifying contrast. Ensure WCAG AA contrast for text, controls and focus indicators. Store these as semantic CSS variables with consistent utility mappings. Use light mode only unless explicitly requested.

## 3. Type system

- Heading face: Cormorant Garamond, preferably regular/medium and italic for occasional emphasis. Use italic to convey meaning, not for every headline.
- Body/UI face: Manrope, regular through semibold.
- Load the fonts through a suitable self-hosted or framework-supported approach; subset appropriately and use fallbacks. If offline font retrieval is unavailable use a tasteful serif and sans fallback; document it.
- Avoid oversized all-caps paragraphs, tiny body text, extreme tracking, text gradients, outlined headings and unnecessary eyebrow labels.

| Style | Desktop | Mobile | Typical line-height |
|---|---|---|---|
| Display/hero | 72–100px | 42–56px | 1.03–1.12 |
| Page title | 60–80px | 38–48px | 1.08–1.15 |
| Section H2 | 44–60px | 32–40px | 1.12–1.2 |
| H3 | 28–36px | 25–30px | 1.2 |
| Lead paragraph | 18–20px | 17–18px | 1.55–1.7 |
| Body | 16–18px | 16px | 1.65–1.75 |
| UI labels | 14–15px | 14–15px | 1.4 |
| Captions | 13–14px | 13–14px | 1.45 |

Use fluid typography with clamp() and test longest headings. One semantic H1 per page. Maintain body line length around 55–72 characters where feasible.

## 4. Layout, spacing and shapes

- Shared site shell; maximum editorial content width around 1440px, reading content 640–760px and enquiry form 760–900px. Allow full-bleed photographs selectively.
- Desktop 12-column layout, tablet 8-column layout, mobile 4-column layout; implement using simple CSS Grid/Flexbox rather than rigid viewport assumptions.
- Horizontal gutters: 24px mobile, 32–48px tablet, 56–80px desktop depending on width.
- Section padding: 56–80px mobile, 80–100px tablet, 100–140px desktop. Tighten related sections where necessary.
- Base spacing: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120, 144px.
- Border radius: 0–4px for buttons and most frames. Avoid gratuitous pills; use selectively for meaningful controls if necessary.
- No default heavy shadows. Use minimal overlay shadows only where functional (e.g. mobile menu).
- Layout must remain useful from 320px to 1920px+ without horizontal overflow.
- Do not use fixed 100vh for text-heavy sections or forms; use content-aware layouts and modern viewport units only where helpful.

## 5. Photography and asset direction

Only use provided or explicitly authorized assets as genuine JADE portfolio material. Never invent case studies, names, client outcomes or imply that stock or AI images are their work. For a preview lacking real assets, use licensed placeholder photos with documented attribution/rights and clear preview-only labeling. If no lawful image source is available, use an intentional neutral image placeholder, not a fake wedding portfolio.

Art direction:
- Refined, candid photography of Sri Lankan weddings, authentic celebrations, bridal portraits (with permission), outdoor ceremonies, intimate gatherings, floral details, table settings and venues.
- Avoid oversaturation, overdone wedding clichés, exaggerated AI details and culturally mismatched imagery presented as local reality.
- Favor natural lighting, consistent warm color treatment and careful composition; honor each photo's original photographer.
- Hero 3:2 or 16:9 landscape; mobile art-directed portrait crop when appropriate. Portfolio portraits 4:5 or 3:4; landscape 3:2; detail shots varied on purpose.
- Use object-position per asset, not uniform centered crops. Avoid cropped faces, broken focal points or chopped typography.
- Prefer WebP/AVIF for web delivery, preserve originals outside public production assets if provided. Maintain intrinsic dimensions, responsive sizes and alt descriptions.
- Keep an asset manifest with file path, source, usage permission, credit, focal point and preview/approved status.

## 6. Shared components

### Navbar
- Distinctive but uncluttered wordmark. Until a verified logo is supplied, use a clean text wordmark, not an invented official emblem.
- Desktop: wordmark, primary nav (Home optional, About, Services, Portfolio, Contact), Plan Your Event CTA; keep additional links in footer or a well-labeled service submenu.
- Mobile: logo, accessible menu button, clear enquiry CTA in menu. Keyboard and touch support, close on navigation, Escape dismissal, focus restore. Avoid inaccessible hover-only navigation.
- If sticky on scroll, use an understated opaque background; prevent layout shifts and account for anchor offsets.

### Buttons and links
- Primary: solid deep jade, white text, restrained rectangle, 46–52px comfortable height.
- Secondary: transparent with jade outline and readable label; consistent sizing.
- Tertiary: text link with subtle underline or arrow, clearly interactive.
- Include hover, active, focus-visible, disabled and loading states. Do not use disabled low contrast for meaningful text.
- No decorative buttons. Everything clickable must perform the expected action.

### Hero
- Default split hero: strong display headline and lead copy in a calm ivory column, real event photo in a larger adjacent area. On mobile, stack in a logical reading order and show first CTA without excessive scrolling.
- Use one primary CTA and one optional portfolio link. One compact factual trust indicator is enough.
- An alternative full-bleed hero is acceptable if better supported by authorized assets and readable contrast. Avoid autoplay media as the primary hero.

### Service previews and portfolio
- Services: image-led editorial rows and sparse descriptions, direct links to service pages.
- Portfolio: variable but aligned compositions; art-directed cover crop; explicit event type label when confirmed. Avoid arbitrary decorative numbers and nested panels.
- Use actual data-driven filters only if meaningful content exists. No fake links, fake events, invented image counts or placeholder client testimonials.
- Photo viewer: optional accessible dialog, Escape, previous/next controls, keyboard focus, readable captions and credits.
- Testimonials: brief, approved testimonials or transparently paraphrased customer themes, linked to Google. Use simple layout rather than an autoplay carousel.

### FAQ, enquiry, footer
- FAQs: readable accordion or static disclosure, accessible expanded state. No marketing filler; answer practical questions without stating unconfirmed prices/policies.
- Form: clear labels, visible required indicators, input errors close to fields, large target sizes (aim >=44px), concise instructions only where needed. Smooth one-column mobile and balanced two-column desktop arrangement; no unnecessary multi-step wizard.
- Footer: business identity, relevant nav, email/phone, social links and legal links. Do not display a fabricated address or opening-hours guarantee.
- No interruptive modals, chat bubble, excessive sticky widgets or countdown timers. WhatsApp CTA only when enabled by verified configuration.

## 7. Motion and interaction

- Use CSS-first transitions; optionally use Motion only where meaningful.
- Typical interaction 120–220ms; section reveal 300–550ms, subtle 8–16px displacement, opacity; do not delay content rendering or hide LCP.
- Prefer one-off reveal or restrained hover crop. Do not require scroll animation to read text.
- Respect prefers-reduced-motion; eliminate unnecessary movement and smooth-scroll effects.
- No scroll hijacking, cursor replacement, parallax overload, forced intro, loader animation or spinning logos.
- Make every interaction work with touch, keyboard and mouse.

## 8. Responsive and accessibility standards

- Design mobile first, refine desktop deliberately, check 320, 375, 390, 768, 1024, 1440, 1920px.
- At mobile widths use clear hierarchy, readable type, sensible image crops, one-column forms, non-overlapping navigation and sufficient tappable space.
- WCAG 2.2 AA is the target, not an unverified certification. Provide semantic landmarks, skip link, keyboard focus, alt text, explicit form labels, logical heading hierarchy, accessible dialog and menu handling, contrast checks and status announcements.
- No horizontal overflow, clipped text, CSS-only hidden focus, missing image alternatives or accidental layout shifts.

## 9. Anti-template quality gate

Before considering the design complete:
- Does this look intentionally composed for a premium wedding planner rather than a SaaS template?
- Is the first screen immediately clear about who JADE is and what visitors should do?
- Are images meaningful and legally usable, with deliberate crops?
- Does each page have its own layout while maintaining consistent tokens?
- Are whitespace, alignment, type and copy harmonious?
- Are there no fabricated claims or unnecessary numbers, badges or filler?
- Is every page visually reviewed on desktop and mobile using the actual running website?

If the answer is no, revise the source and re-test. Do not declare completion from code alone.
