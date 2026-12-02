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
| Brands, library, templates, notifications, settings, team invites, billing | Supabase with RLS | SQL tested in embedded Postgres; not yet exercised on the hosted project |

## Not built

Direct ad-platform publishing or account sync, stock photo library, competitor traffic estimates, fine-tuning,
connected TV or blog-to-video, affiliate tracking and payouts, invite emails, self-service plan switching, multi-language site.

## Outstanding verification

- [ ] Run the migration on the hosted Supabase project
- [ ] Sign-up, login, recovery and every signed-in screen against the hosted project
- [ ] Stripe webhook end to end (needs signing secret and a deployed URL)
- [ ] Google sign-in (provider currently disabled in Supabase)
