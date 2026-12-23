# Content readiness register

Last updated 23 December 2026. Source for business facts: BUSINESS_PROFILE.md unless noted.

Status: **Ready** can publish as is. **Confirm** is used in the preview and needs a yes from the owner. **Missing** is left out of the site.

## Launch blockers

| # | Needed from JADE | Where it goes |
|---|---|---|
| 1 | Approved photographs and ambient film (if desired) with written permission and creator credits, to replace 18 placeholder photographs and 1 placeholder video | `public/images`, `public/videos`, `content/images.ts` |
| 2 | At least one approved event for the portfolio: facts, JADE's role, photos, credits, client permission | `content/portfolio.ts` |
| 3 | Yes or no to the website wording, services and service scope | `content/services.ts`, `content/faq.ts`, `app/` |
| 4 | Permission to name reviewers beside our summaries, or approved quotations | `content/testimonials.ts` |
| 5 | Review of the privacy notice, including legal review and how long enquiries are kept | `app/privacy/page.tsx` |
| 6 | The inbox that should receive enquiries, and access to DNS for `jadeeventplanners.com` to verify it in Resend | `ENQUIRY_TO`, `ENQUIRY_FROM` |
| 7 | Resend and Upstash accounts with production keys | Hosting settings |
| 8 | Domain and hosting access. Check whether a website already exists | `SITE_URL` |

## Business facts

| Item | Status | Note |
|---|---|---|
| Names: JADE Event Planners, JADE Events | Confirm | Listing and research |
| Phone +94 70 345 0264, letscelebrate@jadeeventplanners.com | Confirm | Shown on the site. Test both |
| Alternative Gmail address | Confirm | Not used |
| Google rating 5.0 from 43 reviews | Confirm | Shown with its check date. Refresh in `lib/site.ts` before launch |
| Instagram, Facebook, TikTok links | Confirm | From search results; open each one |
| Team names Manindra and Sheema | Confirm | Named only as people mentioned in reviews. No roles or biographies |
| Tagline "You celebrate. We take care of the details." | Confirm | Proposed wording |
| Colombo base, address, service areas | Missing | Copy says "Sri Lanka". Set `locality` in `lib/site.ts` once confirmed; Colombo search copy can follow |
| Opening hours | Missing | Google shows 24 hours; not published without confirmation |
| WhatsApp | Missing | Set `whatsapp` in `lib/site.ts` to show the link |
| Prices, packages, deposits, cancellation, response times | Missing | FAQ asks visitors to request a quotation |
| Company history, founding date, team photos | Missing | Would strengthen the About page |
| Logo and brand guidelines | Missing | Sculptural typographic wordmark and "J" icon are used |

## Photographs and ambient film

All 18 editorial photographs in `public/images/preview` (plus one phone crop) are Unsplash photographs verified under the Unsplash License on 23 December 2026. The ambient closing clip in `public/videos/preview/wedding-table-ambient.mp4` (and its extracted poster `wedding-table-poster.webp`) is sourced from Mixkit under the Mixkit Stock Video Free License, checked 23 December 2026. Source links and credits are in `content/images.ts`. Every placeholder photograph and clip is clearly labelled as a placeholder on the site.

- None shows JADE's work, and none may be described that way.
- The licence does not cover permission from the people pictured, so images with recognisable faces were avoided. One photo was cropped for this reason.
- Five were taken at a celebration in Jaffna, Sri Lanka. The others are not known to be Sri Lankan.

The Sherin and Anuja wedding at Galle Face Hotel mentioned in the research is not used anywhere.

## Reviews

The ten summaries are our own wording of public Google reviews and are labelled that way. They never appear in quotation marks and there is no review markup in structured data.
