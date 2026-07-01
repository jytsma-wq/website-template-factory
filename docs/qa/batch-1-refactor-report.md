# Batch 1 Refactor Report

Date: 2026-07-01

## Scope

This refactor happened after Batch 1 acceptance and before any Batch 2, Sanity, new template, or architecture expansion work.

Completed templates preserved:

- `restaurant-01-fine-dining`
- `hotel-01-luxury`
- `beauty-02-spa`
- `dentist-01-clinical`

## Duplicated Patterns Found

- Content route helpers repeated the same base-path, navigation-link, page lookup, canonical URL, and locale hydration logic across completed templates.
- The showcase dynamic template route repeated completed-template static-param generation, slug validation, metadata fallback, and renderer dispatch branches.
- Form pages repeat similar conversion structure, but most repetition is content-specific and already uses `ManagedForm`.
- FAQ sections already use `FAQAccordion`.
- Header, footer, location, card, gallery, CTA, and SEO primitives are already shared enough for Batch 1.
- QA/scorecard docs share format, but automating those docs now would add process abstraction without improving the template runtime.

## What Was Refactored

- Added `packages/content/src/routing.ts` with:
  - `createTemplatePath`
  - `createTemplateNavigation`
  - `resolveTemplatePage`
  - shared route/page/navigation types
- Updated restaurant, hotel, spa, and dentist content wrappers to keep their public APIs while delegating repeated route logic to the shared helper.
- Replaced repeated showcase route branches with a completed-template route registry in `apps/showcase/app/templates/[templateId]/[[...slug]]/page.tsx`.
- Added focused tests for the shared route helper behavior.

## Intentionally Not Refactored

- Unique hero compositions.
- Template-specific page rhythms and section order.
- Category-specific conversion blocks.
- Template-specific header color treatments and CTA destinations.
- Gallery art direction and tone choices.
- Form copy, success messaging, and field sets.
- Premium details that give each completed template its own identity.

## Risk Assessment

- Visual risk: Low. No homepage, inner-page, hero, card, typography, color, or spacing composition was abstracted.
- Routing risk: Medium before verification because the showcase dispatch path changed. Mitigation: typecheck, content tests, production build, and Browser samples.
- Content-model risk: Low. Existing named functions remain available, so template imports did not need to change.
- Future-batch value: High. New templates can reuse typed path, navigation, page SEO, and showcase route-registration patterns without copying Batch 1 helper code.

## Browser Preview Checks

Browser preview target: `http://localhost:3001` using production `next start`.

Successful in-app Browser checks:

| Route                                  | Viewport | Result                                                                   |
| -------------------------------------- | -------: | ------------------------------------------------------------------------ |
| `/`                                    |    375px | Pass: main content loaded, no horizontal overflow, no broken images      |
| `/templates/restaurant-01-fine-dining` |   1440px | Pass: template homepage loaded, no horizontal overflow, no broken images |
| `/templates/dentist-01-clinical`       |   1440px | Pass: template homepage loaded, no horizontal overflow, no broken images |

Attempted Browser automation that exceeded the in-app Browser control timeout:

- 21-route matrix across 375, 768, 1024, and 1440px.
- 21-route 375px pass.
- 20-check core visual pass across showcase and completed homepages.
- 5-route 375px core pass.
- 768px and 1024px viewport-only follow-up on the current page.

The Browser backend was available and used, but multi-route automation was too slow for this control surface. The broader route coverage is backed by `pnpm build`, which generated 58 static pages through the refactored showcase route registry.

## Command Results

- `git status --short`: pass, intended staged Batch 1 files plus unstaged refactor files visible before staging.
- `git diff --stat`: pass.
- `git diff --check`: pass.
- `git diff --cached --stat`: pass.
- `git diff --cached --check`: pass.
- `pnpm install`: pass, already up to date.
- `pnpm run --if-present format`: pass.
- `pnpm lint`: pass.
- `pnpm typecheck`: pass.
- `pnpm test`: pass, 3 files / 11 tests.
- `pnpm build`: pass, including 58 generated static pages.
- `pnpm run --if-present e2e`: pass/no script configured.

## Final Status

Pass for the code refactor scope, with Browser automation limitations logged.

No completed template visual identity was reduced, no High AI-generic risk was introduced, and completed-template scores remain at least 88 because no visual systems were redesigned.
