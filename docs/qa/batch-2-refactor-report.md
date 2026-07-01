# Batch 2 Refactor Report

Date: 2026-07-01
Status: Pass

## Scope

Batch 2 completed templates:

- `hotel-02-boutique`
- `dentist-02-premium-cosmetic`
- `beauty-01-salon`

The refactor was limited to high-value duplication that helps future template batches without reducing visual distinction.

## Duplicated Patterns Found

- Inner-page intro shells repeated the same semantic structure:
  - home link
  - H1
  - intro text
  - right-side media block
  - responsive two-column grid
- Route-level page intro implementation was repeated across the three Batch 2 renderers.
- FAQ and form sections also repeat, but they are already handled by shared UI components.
- Gallery, hero, service, treatment, room, pricing, and offer sections share broad concepts but carry template identity and should remain template-specific.

## What Was Refactored

- Added `TemplatePageIntro` in `packages/ui/src/template-page-intro.tsx`.
- Exported it from `packages/ui/src/index.ts`.
- Replaced the three Batch 2 local inner-page intro shell implementations with the shared component.
- Preserved template-specific:
  - colors
  - home labels
  - image assets
  - image alt text
  - grid ratio overrides
  - media borders/backgrounds
  - copy

## What Was Intentionally Not Refactored

- Unique hero compositions.
- Category-specific service/treatment/room sections.
- Template-specific gallery art direction.
- Template-specific conversion blocks and CTA copy.
- Form field sets and validation copy.
- Local visual rhythms that make each template feel distinct.

## Risk Assessment

- Visual identity risk: Low. The new component is only a semantic shell with class and media slots.
- Regression risk: Low. TypeScript, lint, and browser route checks passed after the change.
- Generic-template risk: Low. The shared component does not impose colors, typography beyond existing token defaults, imagery, layout content, or CTA behavior.
- Future-batch value: Medium. New templates can reuse the shell for inner pages while still passing a distinct media slot and style classes.

## Browser Preview Routes Checked

Showcase:

- `/`

Batch 2 route matrix:

- All 10 real routes for `hotel-02-boutique`.
- All 10 real routes for `dentist-02-premium-cosmetic`.
- All 10 real routes for `beauty-01-salon`.

Interaction routes:

- `/templates/hotel-02-boutique/booking`
- `/templates/hotel-02-boutique/faq`
- `/templates/dentist-02-premium-cosmetic/pricing-consultation`
- `/templates/dentist-02-premium-cosmetic/faq`
- `/templates/beauty-01-salon/booking`
- `/templates/beauty-01-salon/faq`

## Viewport Checks

- 375px
- 768px
- 1024px
- 1440px

Post-refactor browser matrix: 120 route-width checks.

## Browser Findings

- No horizontal overflow.
- No broken images.
- No console errors or hydration errors.
- Showcase links remained valid.
- Mobile navigation still opened at 375px.
- FAQ accordions still toggled.
- Booking/consultation form validation still worked.
- Inner-page intro routes retained expected titles, H1s, and media.
- Batch 2 scores remain at least 88/100.

## Command Results

- `pnpm run --if-present format`: pass.
- `pnpm lint`: pass.
- `pnpm typecheck`: pass.

Final full command matrix is recorded in `docs/qa/codex-execution-log.md`.

## Final Status

Pass. Useful duplication was reduced without making the completed templates visually generic.
