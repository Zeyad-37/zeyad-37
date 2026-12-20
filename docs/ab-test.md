# Homepage A/B test

Two designs of the same homepage, from the Claude Design samples:

| Variant | Look | Preview |
|---|---|---|
| `editorial` (control) | Serif, generous whitespace, light | `/v/editorial/` |
| `engineering` | Mono details, grid, dark | `/v/engineering/` |

Facts (years, companies, prices, quotes, links) live once in `src/data/site.ts`, so the
variants differ only in design and tone.

## How the split works

`functions/_middleware.js` runs on Cloudflare Pages. A first visit to `/` gets a random
variant (50/50) and a 90-day `zg_variant` cookie, so returning visitors see the same
design. It is a server-side rewrite: the URL stays `/` and nothing flickers.
A cookie for a variant that is no longer in the test (such as `warm`, dropped on
2026-12-17) is ignored, and that visitor is reassigned.

- Force a variant for QA: `/?variant=engineering`
- End the test: set the `WINNER` environment variable in Cloudflare Pages (e.g. `engineering`).
- Without the middleware (local dev, another host), `/` serves `editorial`.

## What is measured

Umami Cloud (free Hobby plan). Every pageview and event carries the variant as Umami's `tag`
(`editorial` or `engineering`), and events also send `variant` as a property. The website ID
lives in `analytics.umamiWebsiteId` in `src/data/site.ts`; empty means tracking is off.

- **Primary metric: CTA rate** = visitors who clicked any call to action (`CTA` event) ÷
  visitors on `/`. Clicks are frequent enough to read in months rather than years.
- **Secondary: `Contact`** = submitted contact forms. Too rare to decide on alone.

In Umami, filter by tag to compare the variants, and use Events (`CTA`, `Contact`) with their
`cta` property to see which calls to action convert. Nothing needs configuring ahead of time.

## Stopping rule (agree before launch, don't peek-and-stop)

Stop at whichever comes first:

1. **4,000 visitors per variant.** That detects a CTA rate moving from about 2% to 3%
   with 80% power at p < 0.05.
2. **12 weeks.**

Then compare the two CTA rates with a two-proportion z-test (or chi-square). If `engineering` wins at p < 0.05, set it as
`WINNER`. If not, or if `editorial` wins, the designs are too close to tell apart at this traffic: keep `editorial`.

## Deploying

1. Create a Cloudflare Pages project from this repo. Build command `npm run build`,
   output directory `dist`.
2. Add the custom domain `zeyadgasser.com` in Pages and move DNS off GitHub Pages
   (the current site is the `gh-pages` branch).
3. Add the site in Umami Cloud and paste its website ID into `src/data/site.ts`.
