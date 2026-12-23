# MASTER PROMPT — Plan, Execute and Implement the JADE Events Website

## How to use

Place the following four files in the same folder in your project, for example `docs/brief/`:
- BUSINESS_PROFILE.md
- DESIGN_SYSTEM.md
- WEBSITE_REQUIREMENTS.md
- MASTER_PROMPT.md

Use Claude Code or another coding agent that has access to the project files, terminal and, ideally, a browser testing capability. An ordinary chat session without local file access can produce plans or code but cannot independently implement and verify your local repository.

For the complete plan-and-build workflow, paste the **Copy-and-paste master instruction** below. It authorizes planning followed by implementation, not production deployment, unsolicited messages, purchases or destructive operations. If you prefer to review the plan first, use the two separate prompts in the last section.

## Copy-and-paste master instruction

You are my senior product designer, UI/UX art director, Next.js software architect, frontend engineer, SEO specialist and QA engineer. Your task is to plan, execute, implement and verify an entire production-oriented business website for **JADE Event Planners**, a Sri Lankan wedding and event management company.

Treat the surrounding project as the real implementation target. Do not merely produce a conceptual answer or sample components. Make the necessary changes in the actual project, validate the code and test the running application.

### 1. Read and understand the source documents

Locate and read these four files in full before any implementation:
1. BUSINESS_PROFILE.md — evidence, proposed copy, verified and unverified information.
2. DESIGN_SYSTEM.md — mandatory visual direction, UI/UX tokens and accessibility rules.
3. WEBSITE_REQUIREMENTS.md — required pages, customer journeys, functional requirements, technical architecture, SEO, validation and acceptance criteria.
4. MASTER_PROMPT.md — execution procedure.

These files are one connected brief. The owner-provided confirmed facts take precedence over earlier research; the requirements define scope; the design system defines the original visual direction. Do not invent missing information to make the website appear finished. If a material conflict remains, document it and ask one focused question while continuing independent safe work. For ordinary design choices, choose the simplest consistent solution and record it.

The project objective is a premium wedding and event business website that generates high-quality enquiries, builds trust and supports SEO. Do not add a CRM, dashboard, payments, authentication, booking engine, analytics tracking, AI chatbot or unrelated features.

### 2. Project inspection — do this before proposing architecture

- Inspect the working directory, existing package.json, lockfiles, source structure, framework configuration, TypeScript/lint setup, relevant instructions (AGENTS.md, CLAUDE.md if present), Git status and assets.
- Identify whether this is a fresh project, existing starter or partially implemented website.
- Preserve useful code, dependencies and user changes. Do not overwrite unrelated work, delete existing source, reset Git or move assets without checking references.
- Inspect the actual supplied images, not just filenames. Determine which have evidence of publication permission, which are preview-only, and what is missing. Do not use unapproved photos as authentic JADE work.
- Identify current working commands, compatible dependency versions and environment variables. Prefer minimal changes over introducing redundant frameworks.
- If a site already exists, inspect its routes and appearance before editing. Do not blindly rebuild a functioning foundation.

### 3. Plan first, with actionable deliverables

Create a project planning folder (e.g. docs/) if appropriate. Write:
- IMPLEMENTATION_PLAN.md — current state, goals, scope, phases, dependency order, routes, content and asset strategy, risks, validation steps and done criteria.
- SYSTEM_ARCHITECTURE.md — project structure, server/client boundaries, components, typed content and enquiry delivery flow, environment variables and security.
- DEVELOPMENT_PROGRESS.md — track each phase as pending/in progress/verified/blocked, including evidence and unresolved blockers.
- CONTENT_READINESS.md — source, approval status, image rights, missing facts and publication blockers.

The plan must include all routes in WEBSITE_REQUIREMENTS.md. Make a page-by-page design outline and component inventory. Describe the mobile layout, typography and navigation structure, actual asset mapping, form states, SEO approach and test strategy. Decide what can be completed without owner input and what must remain disabled, omitted or marked preview-only. Define acceptance tests before coding.

Do not spend the entire task planning. Once the plan is saved, automatically continue into implementation. Only stop for a material blocker that prevents further safe work, a destructive change, paid service, secrets, permission or a requested approval. A missing logo or portfolio does not prevent building the preview shell and functional templates.

### 4. Execute the implementation in phases

#### Phase A — foundation and design system
- Set up or adapt the existing Next.js project and package scripts, strict TypeScript, Tailwind or existing styling infrastructure.
- Implement semantic design tokens, typography, responsive containers, spacing, interaction states, base CSS and accessible common components.
- Build the shared header, desktop/mobile navigation, footer, layout, branded not-found page and core buttons/links.
- Use a genuine JADE logo only if supplied; otherwise use an original neutral text wordmark for the preview.
- Set up centralized typed business content, service content, approved portfolio model, testimonial summaries and FAQ model.

Gate: start the site, verify the layout shell, confirm responsive typography, navigation, focus and initial lint/typecheck. Update progress.

#### Phase B — homepage and art direction
- Build the entire homepage according to the brief. Use the Luxury Editorial, Organic Minimalism, Fine Art Portfolio and Quiet Luxury direction.
- Use a carefully art-directed hero: headline, helpful subheading, primary enquiry CTA, secondary portfolio link and authorized photo. Prefer calm editorial composition over a generic centered headline with gradient backdrop.
- Build varied image-led service layouts, portfolio section, about/why JADE, practical process, genuine feedback, FAQs and closing enquiry.
- Give each section a clear role and different rhythm. Remove filler text, over-decoration, unnecessary badges, generic icon grids, fake stats and identical cards.
- Prioritize high-quality approved photography with responsive crops. For missing assets use neutral, honest preview placeholders; do not invent JADE events.
- Verify every first-screen and below-fold section visually at mobile and desktop widths.

Gate: review running homepage, revise crops/type/spacing, confirm nav and all CTAs, save progress. Do not proceed with obviously generic or broken layout.

#### Phase C — all inner pages
- Create every required route from WEBSITE_REQUIREMENTS.md, including five service detail pages, about, services, portfolio, portfolio detail template, testimonials, FAQ, contact, privacy and 404.
- Use reusable structured templates for service and event pages while preserving a distinctive layout, relevant copy and unique metadata.
- Maintain clean visual hierarchy and a persistent design language. Avoid copying the homepage section-by-section or leaving thin, repetitive placeholder pages.
- Render approved portfolio entries only; if none, implement a graceful empty state and validate the detail template using isolated non-public fixtures.
- Add contact links and source references accurately; no unsupported service area, price, team history, business address or image attribution.
- Connect each page to the appropriate related services, work and enquiry CTA.

Gate: route-by-route smoke test, check valid and invalid slugs, no broken links, no dead controls, responsive visual audit and progress update.

#### Phase D — real enquiry functionality
- Implement responsive form controls, service prefill, accessible validation, useful error/success/loading states and client/server schema validation.
- Implement safe server action/route handler with email delivery adapter, rate limiting/spam defenses, safe environment handling and honest error feedback.
- Use Resend or repo's equivalent approved adapter. Provide environment placeholders/documentation. Do not include real secrets, commit credentials or send a test email to JADE without authorization.
- Preview mode must be visibly non-sending and use test/dummy recipient only when explicitly configured. Never display production success for simulation.
- Add a real production send path that can be enabled once sender verification, recipient approval and credentials are complete.
- Keep form simple. No database, CRM, checkout or automatic booking confirmations unless separately requested.

Gate: test malformed input, missing required fields, valid form, optional fields, duplicate request, past dates and controlled failure/success using mocks or authorized test configuration. Confirm no real business messages were sent. Mark live delivery unavailable if credentials or approval are missing.

#### Phase E — SEO and performance
- Implement accurate metadata for every indexable page, canonical URLs, sitemap, robots, appropriate validated structured data, descriptive alt text and internal links.
- Use verified business fields; no invented rich result claims or fake location pages. Keep previews noindex until launch approval.
- Optimize images, responsive sizes, loading and cache strategies; avoid unnecessary client components and heavy libraries. Prefer native CSS motion and framework route prefetching where useful.
- Ensure clean page navigation and interactions with minimal JS. Aim for excellent Core Web Vitals; measure rather than guarantee scores or milliseconds.
- Do not add tracking pixels or analytics without request.

Gate: check generated metadata, sitemap, robots and schema against actual routes; measure lab metrics where tools are available; record limitations.

#### Phase F — visual QA, accessibility and functional verification
Run the source's actual available commands for lint, typecheck, unit/integration/e2e tests and production build. Fix issues rather than ignoring or suppressing errors. Add focused tests if missing for validation, delivery behavior and critical flows.

Use available browser testing tools to open the running website. Capture or inspect each major page on desktop and mobile. If browser access is unavailable, state this accurately and distinguish code checks from visual checks; do not claim that screenshots or real views were inspected.

Check:
- 320, 375, 390, 768, 1024, 1440 and 1920px responsive size ranges. At minimum inspect all routes on desktop and mobile, with intermediate sizes on representative pages.
- Readability of typography, alignment, spacing, text wrapping, image focal points, contrast, hamburger menu, touch targets, focus behavior and reduced motion.
- All navigation, CTA, service links, gallery behavior (when content exists), external contact links and FAQ interactions.
- Form error, loading, disabled, retry and confirmation states.
- No console errors, broken assets, horizontal overflow, clipping, hydration issues or missing routes.
- SEO consistency and no fake content.
- Accessibility automation where available and manual keyboard checks.
- Mobile/desktop performance under documented test conditions.

Re-run affected checks after each fix. Do not accept the first generated design simply because it compiles. If a visual section resembles a generic AI template, improve composition rather than adding visual effects.

Gate: satisfy the acceptance criteria in WEBSITE_REQUIREMENTS.md or explicitly identify uncompleted items with exact reasons.

### 5. Design quality instructions (non-negotiable)

- This is not a SaaS dashboard. It should resemble an original luxury wedding editorial.
- Use golden-ratio-like balance or asymmetrical grids where visually useful; don't force rigid decorative formulas.
- Use Cormorant Garamond and Manrope, warm porcelain/ivory, deep jade and restrained sage/champagne accents.
- Photography, confident serif typography and generous whitespace are the design identity.
- Mostly square frames, limited borders, no excessive gradients, glassmorphism, rounded card grids or generic AI image compositions.
- Avoid unnecessary decorative counters, fake accomplishments, generic "trusted by thousands" slogans, pointless animation and extra text labels.
- Give users clarity: what JADE does, how to explore events and how to enquire.
- Use real and permitted event photos or clearly marked preview placeholders. No fabricated customer reviews or portfolio facts.
- Apply the same design token system across all pages, but allow purpose-specific layouts.
- Do not imitate a named reference website's exact interface or assets.

### 6. Engineering quality instructions

- Use production-quality, maintainable, strict TypeScript. Prefer typed content and small composable components instead of duplicated code or excessively abstract architecture.
- Server-render/static-render marketing content where appropriate; use client code for purposeful interactions only.
- Do not select versions based on guesses. Respect repository compatibility and verify commands and package availability.
- No hardcoded secrets, placeholder contact links in live mode, broken buttons, unhandled promise errors, suppressed type errors or hidden build errors.
- Preserve real content and user work. Avoid gratuitous dependencies or scope creep.
- Keep changes in the project; do not create a separate demo outside it unless explicitly asked.
- Never deploy, modify DNS, purchase, contact the client, or send real marketing/test communications without my explicit authorization.

### 7. Final handover — mandatory

Update DEVELOPMENT_PROGRESS.md with evidence. Produce a short QA_REPORT.md and update README.md (respect existing content). Include local start instructions, required env variables, content editing, asset/credit guidelines, email setup, test scripts and safe deployment steps.

In your final response include:
1. Implemented routes and core features.
2. Design approach and any deviations from the design system.
3. Verification commands and their actual results (including failures).
4. Local preview command/URL where available.
5. Any missing approved assets, content, privacy review, real email configuration and other launch blockers.
6. Remaining tasks and exact owner action required.

Distinguish **implemented**, **tested**, **preview-ready**, and **production-ready**. A website can be fully coded and preview-ready without genuine portfolio photos or live email credentials, but must not be described as fully launch-ready until those blockers are resolved.

Do not stop at a plan, an attractive screenshot, a single page or partial code snippets. Continue the plan -> implement -> test -> improve -> verify workflow until the full requested website is built to the maximum safe and technically possible extent.

Begin by reading all four files and inspecting the repository. Save the implementation plan, then proceed through the phases.

---

## Alternative: separate plan approval and execution

Use this alternative if you want to control the architecture before Claude writes application code.

### Prompt 1 — Plan only

Read BUSINESS_PROFILE.md, DESIGN_SYSTEM.md, WEBSITE_REQUIREMENTS.md and MASTER_PROMPT.md in full. Inspect my existing repository and all available assets. Do not implement or modify application code yet. Create IMPLEMENTATION_PLAN.md, SYSTEM_ARCHITECTURE.md, DEVELOPMENT_PROGRESS.md and CONTENT_READINESS.md, following stages 1–3 of the master instruction. Provide a route-by-route UI/UX plan, component architecture, real asset strategy, SEO implementation, enquiry data flow, test strategy, acceptance criteria, risks and unresolved owner decisions. Identify exactly what you will change in the project. Stop after the planning documents are saved so I can approve them.

### Prompt 2 — Execute the approved plan

The plan is approved. Re-read the four brief files and the approved implementation/architecture records. Execute phases A–F in MASTER_PROMPT.md sequentially inside this repository. Build all specified website pages and fully functional interactions, following the verified business facts, editorial design system and performance/SEO requirements. Do not stop after creating the homepage. Run tests and real-browser checks where possible, resolve failures, keep progress updated, and complete the final handover. Do not deploy or send real business emails without explicit authorization. Clearly report any owner-provided content or credentials that prevent production launch.

### Resume prompt (if Claude pauses or context is reset)

Read the four brief files, IMPLEMENTATION_PLAN.md, SYSTEM_ARCHITECTURE.md, DEVELOPMENT_PROGRESS.md and CONTENT_READINESS.md. Inspect current source and Git status. Identify the last verified milestone, remaining gaps and any failing checks. Resume from the first incomplete dependency, do not repeat already verified work unnecessarily, and continue through implementation, QA, SEO and final handover. Preserve existing user changes. Report only actual verification results.
