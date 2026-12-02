# BannerBrain

AI ad creative workspace: Next.js 15, React 19, TypeScript, Tailwind 4, Supabase, Gemini, Stripe Payment Links.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. In the Supabase SQL editor, run `supabase/migrations/0001_init.sql` once on a fresh project, then `0002_grants.sql`.
4. Supabase > Authentication > URL configuration: set the Site URL and add `<site>/auth/callback` to the redirect URLs.
5. For confirmation and reset links that work on any device, set the Supabase email templates to link to
   `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=signup` (use `type=recovery` in the reset template).
6. Optional: enable the Google provider in Supabase (the "Google" buttons need it).
7. `npm run dev`

## Environment variables

| Name | Scope | Purpose |
|---|---|---|
| NEXT_PUBLIC_SITE_URL | public | Canonical site URL |
| NEXT_PUBLIC_SUPABASE_URL | public | Supabase project URL |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | public | Supabase anon key |
| SUPABASE_SERVICE_ROLE_KEY | server | Used only by the Stripe webhook |
| GROQ_API_KEY | server | AI workflows (preferred when set) |
| NEXT_PUBLIC_IMAGE_GENERATION | public | `on` shows photoshoot and image tools; needs paid Gemini |
| GEMINI_API_KEY | server | AI fallback and image generation |
| GEMINI_TEXT_MODELS | server | Comma-separated fallback list |
| GEMINI_IMAGE_MODEL | server | Image model (needs paid quota) |
| STRIPE_WEBHOOK_SECRET | server | Verifies webhook signatures |
| NEXT_PUBLIC_STRIPE_LINK_STARTER / PLUS / PRO | public | Payment links ($47 / $57 / $97 monthly) |

## Payments

Plans are activated only by `/api/stripe/webhook` after signature verification. In Stripe, add an endpoint at
`<site>/api/stripe/webhook` with events `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
`invoice.paid`, `customer.subscription.updated`, `customer.subscription.deleted`, then set `STRIPE_WEBHOOK_SECRET`.
The checkout amount before discounts (4700 / 5700 / 9700 cents) selects the plan.

## Deploy to Vercel

Import the repository, add the variables above, deploy, then update the Supabase redirect URLs and the Stripe endpoint.

## Tests

- `npm test`: database migration, row level security, credit limits, metrics, compliance rules, URL safety, webhook signatures.
- `node --env-file=.env.local tests/ai.live.mjs`: live Gemini workflows.
- `tests/e2e.live.mjs`: full run against the connected project and a local server (see the header of the file).
- `node --env-file=.env.local tests/supabase.check.mjs`: checks the connected project has the schema.

See `docs/AUDIT-AND-CHECKLIST.md` for the reference audit, scope and known limitations.
