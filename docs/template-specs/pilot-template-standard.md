# Pilot Template Standard

## Purpose

`restaurant-01-fine-dining` / Nocturne Table is the quality and architecture checkpoint for future templates. It is not a design style to duplicate.

Minimum acceptance for every completed template:

- score at least 88 / 100
- no High AI-generic risk
- lint, typecheck, tests, and build pass
- browser preview logged at 375, 768, 1024, and 1440px
- QA audit and scorecard created before starting later batches

## Current Pilot Structure

Content/config:

- `packages/content/src/index.ts`
- owns template registry, page slugs, business content, navigation slugs, form fields, SEO, locale config, and path helpers

Template renderer:

- `templates/restaurant/src/restaurant-01-fine-dining/preview.tsx`
- owns restaurant-specific page composition and accepts `basePath` plus asset configuration

Shared primitives:

- `packages/ui`
- owns accessible buttons, sections, headers, mobile navigation, forms, galleries, FAQ, location, CTA, and SEO helpers

Theme:

- `packages/tokens`
- owns `restaurant-01-fine-dining` theme preset and CSS variable creation

Preview shell:

- `apps/showcase/app/templates/[templateId]/[[...slug]]/page.tsx`
- validates route params, provides metadata, renders placeholders, and delegates completed template rendering to the template package

QA:

- `docs/qa/restaurant-01-fine-dining-audit.md`
- `docs/qa/restaurant-01-fine-dining-scorecard.md`
- `docs/qa/screenshots/restaurant-01-fine-dining/`

## What Future Templates Must Copy

- typed content/config separate from rendering
- template package renderer separate from showcase routing
- page slugs and static params generated from config
- base-path-aware links and SEO
- locale config on each template
- shared UI primitives for common behavior
- safe mock form validation and success states
- browser preview route matrix
- scorecard and execution log updates

## What Future Templates Must Not Copy

- Nocturne Table brand, copy, menu, page text, hero image, or visual mood
- the same hero layout without a category-specific reason
- the same section order without a conversion reason
- the same dark palette, brass button treatment, or low-lit imagery
- the same gallery rhythm if it makes later templates feel mass-produced

## Required QA Pattern

For each completed template inspect:

- showcase card and preview link
- homepage
- all required inner pages
- primary conversion page
- one invalid form submit
- one valid form submit
- desktop navigation
- mobile navigation
- FAQ or gallery interaction
- 404 route
- no console errors
- no hydration errors
- no horizontal overflow

Required widths:

- 375px
- 768px
- 1024px
- 1440px

## Batch Gate

Do not start another batch if any completed template is below 88/100 or has High AI-generic risk.
