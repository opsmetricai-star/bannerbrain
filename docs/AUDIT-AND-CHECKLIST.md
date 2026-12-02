# Reference audit and implementation checklist

Reference: adcreative.ai (the brief said "adcreativee.ai"; the supplied screenshots show AdCreative.ai). Audited 2 December 2026.

## Design system observed, and palette

Inter body, Cal Sans headings, 80px desktop H1, 48px H2, 24px card radius, 10px button radius, floating white nav,
dark announcement bar, mega menus. The reference palette is used: pink #EF2B70, navy #0F082B, blush #F5EFF2 (an earlier green variant was reverted on request).

## Homepage section order

Announcement, nav, hero, logo marquee, dashboard visual, website scan, six-card bento, ad creative split, product photography split,
video ad split, small business / instant ads, personas, scoring, competitors, three steps, awards band, testimonial wall, pricing, FAQ, CTA, footer.
All are implemented in the same order.

## Pages

Built: 17 feature pages, why-go-pro, 3 use cases, pricing, enterprise, ROI calculator, affiliate, agency programme, media, blog, academy,
help, contact, about, sample playbook, 5 legal pages, login, signup, password recovery and reset.

## Deliberate differences

- No customer counts, brand logos, awards, testimonials, client results or Black Friday discount: none exist for BannerBrain. The same layout slots hold platform names, integrations, clearly labelled example use cases and a sample playbook.
- Monthly billing only: no quarterly or yearly payment links were supplied.
- Illustrations are original SVG; the reference's photography and video were not copied.
- Blog and academy have 3 original articles each, far fewer than the reference.
- Legal pages are short drafts that need legal review.
- The reference's logged-in application was not inspected (it needs an account). The BannerBrain app is designed from the public pages.
- Sub-pages share one template (hero, alternating feature cards, gallery, pricing, FAQ, CTA). Section topics follow each reference page; bespoke per-page layouts (affiliate tiers, enterprise, social post generator) are simplified.
- Tablet layout was not separately compared.

## Product workflows

| Workflow | How it works | Status |
|---|---|---|
| Ad creatives | Gemini concepts, canvas studio (5 layouts, 5 sizes), PNG export | AI call verified live |
| Instant ads, copy, social, UGC plan, video captions, personas, competitors, translation, recommendations | Gemini structured output validated with zod | AI calls verified live |
| Creative scoring | Gemini vision, attention overlay | AI call verified live |
| Compliance | Deterministic rules plus Gemini review | Verified |
| Creative insights | CSV parsing and exact metrics, fatigue flag, share link, print | Maths unit tested |
| Photoshoots, fashion photoshoots, AI images, face enhancer | Gemini image model | **Blocked: supplied key returns 429 quota** |
| Motion / product / fashion video | Browser canvas animation recorded to WebM | Not tested while signed in. No generative footage |
| UGC video | Script and storyboard only | No synthetic presenter |
| Background removal, upscaling, resizing | Browser pixel operations (plain backdrops only) | Background removal checked |
| Brands, library, templates, notifications, settings, team invites, billing | Supabase with RLS | Data layer verified on the hosted project |

## Not built

Direct ad-platform publishing or account sync, stock photo library, competitor traffic estimates, fine-tuning,
connected TV or blog-to-video, affiliate tracking and payouts, invite emails, self-service plan switching, multi-language site.

## Hosted verification (2 December 2026, tests/e2e.live.mjs)

Passed against the hosted Supabase project with two throwaway accounts (deleted afterwards): sign-in, protected routes (21 pages return 200), brand limit, private uploads, workspace isolation, credit and daily AI limits, share links, templates, settings, contact form, webhook signature rejection, simulated plan activation and cancellation, team invite, sign-out.

AI through the app: only ad-creatives succeeded. Google then returned 403 "free tier is not available for this project" for the models probed, so the other workflows failed. They had passed earlier when called directly. Enable billing on the Gemini project and rerun.

## Outstanding verification

- [ ] Rerun the AI section after Gemini billing is enabled
- [ ] Click through signed-in screens in a browser (canvas export, video recording, uploads)
- [ ] Email sign-up confirmation and password recovery emails
- [ ] Real Stripe checkout and webhook (needs signing secret and a deployed URL)
- [ ] Google sign-in (provider disabled in Supabase)

## B2B quality pass

Added invoice extraction (/app/invoices), removed emojis, lead forms and the contact, affiliate, agency, media and legal-notice pages,
limited public call-to-action buttons to account actions, added /checkout and /auth/confirm, and rewrote copy for business buyers.
Earlier sections above that mention the removed pages are superseded.
Open: Gemini key refused (403) so no AI workflow is verified; no live deployment; no support contact channel; legal pages need legal review.

## AI verification (2 December 2026)

With a working Gemini key, the hosted end-to-end run passed in full, including every text, vision and invoice workflow (earlier statements that AI is unverified are superseded).
Google returned intermittent 503 "high demand" errors in preceding runs; the server now falls back across five models and retries.
Image generation has no quota on this key, so photoshoot, AI image and face enhancement features are hidden (NEXT_PUBLIC_IMAGE_GENERATION=off).
Groq support is included but dormant until GROQ_API_KEY is set; it is tested only against a stubbed response.
