# Website Template Factory

Premium Next.js template factory containing 18 commercially oriented website templates for hotels, dentists, beauty businesses, restaurants, bars and shops.

## Stack

- Next.js App Router
- TypeScript strict mode
- Tailwind CSS
- pnpm workspaces
- Shared packages for UI, tokens, static content and optional Sanity CMS integration

## Install

```bash
pnpm install
```

## Run Locally

```bash
pnpm dev
```

Showcase app: `http://localhost:3001`

## Verify

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

`pnpm run --if-present e2e` is accepted by the QA protocol, but no root e2e script is configured yet.

## Preview Templates

Open `/` in the showcase app and use the category filters, or navigate directly to a template:

```text
/templates/hotel-01-luxury
/templates/dentist-01-clinical
/templates/beauty-03-aesthetic-clinic
/templates/restaurant-03-fast-casual
/templates/bar-01-cocktail
/templates/shop-03-specialty
```

The full template index is in `docs/template-specs/template-index.md`.

## Structure

- `apps/showcase`: Next.js preview app.
- `apps/studio`: optional Sanity Studio scaffold notes.
- `packages/ui`: reusable UI primitives.
- `packages/tokens`: theme presets and CSS variable helpers.
- `packages/content`: static typed content, routes, SEO metadata and registry.
- `packages/cms-sanity`: optional Sanity client, queries, mappers and schemas.
- `templates/*`: industry-specific renderers.
- `docs/qa`: audits, scorecards and browser QA logs.
- `docs/template-specs`: implementation, customization, i18n, Sanity and deployment standards.

## Customization

Use static content by default. Edit content in `packages/content`, visual rendering in the matching `templates/*` package, and theme presets in `packages/tokens`.

Do not copy exact layouts, brand assets, images, logos, text, code or unique compositions from reference sites. Templates must remain original and commercially usable.

## Languages

The demo content is English, but the structure is language-neutral. Client sites can define `defaultLocale`, `fallbackLocale`, `enabledLocales`, arbitrary locale codes, LTR/RTL direction, localized SEO, navigation, pages and forms.

See `docs/template-specs/i18n-standard.md`.

## Optional Sanity

Static content remains the default source. Sanity is optional and must not be required for template rendering. See `docs/template-specs/sanity-standard.md` and `apps/studio/README.md`.

## Not Included

These templates do not include live checkout, payment processing, hotel availability, restaurant ordering, booking engines, appointment scheduling backends, stock management, CRM, email delivery or regulated medical/legal review.

## Release Status

Final release audit verdict: Release Candidate Pass.

See `docs/qa/final-release-audit.md`.
