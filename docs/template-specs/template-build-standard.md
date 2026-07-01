# Template Build Standard

## Scope

Use this standard for every real template after `restaurant-01-fine-dining`.

## Required Structure

Each template must have:

- a template registry entry in `packages/content`
- typed content/config outside route components
- a template-specific renderer/module in the matching `templates/[category]` package
- one preview route in `apps/showcase/app/templates/[templateId]` that stays a thin shell
- all required pages from `docs/template-specs/template-matrix.md`
- SEO metadata per implemented page
- accessible navigation and mobile navigation
- one clear primary conversion route
- form validation and safe mock success state where forms are required
- QA audit and scorecard in `docs/qa`

## Content Rules

- Keep business copy in typed content files.
- Keep route paths derived from a caller-provided base path.
- Keep locale, direction, SEO, navigation, forms, and page content in content/config contracts.
- Use `packages/content` content-source contracts for static and optional CMS-backed content.
- Static content must remain the default and must not require CMS credentials.
- Template packages must not import Sanity directly; CMS data must be normalized before render.
- Use original placeholder content with concrete industry details.
- Do not copy real restaurant, hotel, clinic, salon, bar, or shop copy.
- Avoid generic lines such as "Experience excellence" or "Discover our passion."
- Include practical trust and policy details near conversion points.

## Component Rules

- Use shared components from `packages/ui` for primitives and common behavior.
- Keep template-specific composition in the matching `templates/[category]` package.
- Keep `apps/showcase` responsible for preview routing, metadata bridging, and placeholders only.
- Do not over-abstract a visual pattern after only one template.
- Preserve visual distinction between templates even when components are shared.

## Theme Rules

- Select the matching theme preset from `packages/tokens`.
- Apply theme CSS variables at the route or layout root.
- Do not hard-code reusable token values in shared components.
- Template-specific one-off visual treatments are allowed when they support category identity.

## Language-Neutral Rules

- Do not make Dutch, English, or any other language a factory-wide default for client sites.
- Every template content contract must support `defaultLocale`, `fallbackLocale`, `enabledLocales`, arbitrary locale codes, and `ltr` or `rtl` direction.
- Reusable UI components must not hard-code major visible website text.
- Template renderers must read navigation labels, CTA labels, form labels, SEO, and page copy from content/config.
- SEO helpers must support localized canonical paths and language alternates.
- CMS integrations must use arbitrary locale records or locale/value arrays, never language-specific
  field names.
- See `docs/template-specs/i18n-standard.md`.
- See `docs/template-specs/sanity-standard.md` before adding Sanity-backed content.

## Page Requirements

Each complete template must include:

- Home
- primary conversion page
- core category content page
- detail page where relevant
- gallery or visual proof page where relevant
- contact/location page
- FAQ
- 404

## Accessibility Requirements

- Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`.
- Visible focus states.
- Keyboard-operable navigation, forms, FAQ, filters, and galleries.
- Labels connected to every form field.
- Validation errors visible and field-specific.
- Meaningful alt text or accessible names for visual media.
- No hover-only controls.

## Performance Requirements

- Use local or licensed assets.
- Prioritize the hero/LCP image.
- Reserve media dimensions or stable aspect ratios.
- Keep interactions lightweight.
- Defer heavy third parties; use static placeholders unless a real integration is requested.

## Browser Preview Requirements

Before a template is accepted, inspect:

- homepage
- every required page
- primary conversion route
- one invalid form submit
- one valid form submit
- desktop navigation
- mobile navigation
- FAQ or gallery interaction
- 404 route

Required viewports:

- 375px
- 768px
- 1024px
- 1440px

## Scorecard

Every completed template must score at least 88/100:

- Visual identity: 15
- Typography: 10
- Layout and spacing: 10
- Imagery composition: 10
- Above-the-fold strength: 10
- Conversion clarity: 10
- Mobile quality: 10
- Category specificity: 10
- Originality / non-AI feel: 10
- Code/accessibility/performance basics: 5

## Done Checklist

- Template route exists.
- Required pages exist.
- Showcase card links to the route.
- Content is typed and configurable.
- SEO metadata exists.
- Forms validate and show success locally.
- Browser preview checks are logged.
- Audit and scorecard exist.
- `pnpm lint` passes.
- `pnpm typecheck` passes.
- `pnpm test` passes.
- `pnpm build` passes.

## Pilot Standard

`restaurant-01-fine-dining` is the structural pilot, not the visual pattern to repeat.

Copy structurally:

- typed content in `packages/content`
- template renderer in `templates/restaurant/src/restaurant-01-fine-dining`
- preview shell in `apps/showcase/app/templates/[templateId]/[[...slug]]`
- theme selection through `packages/tokens`
- shared primitives from `packages/ui`
- QA audit, scorecard, screenshots, browser route checks, and command verification

Do not copy visually:

- dark fine-dining color palette
- low-lit hero composition
- brass CTA treatment
- menu/tasting/private-dining section order unless the new template needs it
- Nocturne Table copy, image direction, or brand mood
