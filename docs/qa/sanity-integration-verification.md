# Sanity Integration Verification

## Scope

Optional Sanity CMS integration layer for the website template factory.

Static content remains the default. No completed template depends on Sanity credentials.

## Implemented

- Added `packages/content` content-source contracts, localization helpers, and static adapter.
- Added `packages/cms-sanity` with env parsing, guarded client creation, GROQ query modules,
  mappers, schema definitions, and a Sanity `ContentSource` adapter.
- Added `.env.example` with Sanity placeholders only.
- Added optional Studio example docs/config in `apps/studio`.
- Connected `restaurant-01-fine-dining` as the POC by declaring `contentSource: "static"` in the
  template config and exposing restaurant data through the shared static source.
- Updated content, i18n, build, and Sanity standards.

## CMS Safety Checks

- Missing Sanity env returns `null` client and a static fallback warning path.
- Showcase and template packages do not import Sanity.
- Sanity package maps CMS data into `packages/content` contracts before render.
- Localization supports arbitrary locale records and locale/value arrays.
- No `title_en`, `slug_nl`, or other language-specific CMS field naming was added.
- Dental/aesthetic modeling avoids guaranteed outcomes and sensitive public intake fields.

## Browser Preview

Target: `http://localhost:3001` using `pnpm dev`.

Routes checked:

- `/`
- `/templates/restaurant-01-fine-dining`
- `/templates/restaurant-01-fine-dining/menu`
- `/templates/restaurant-01-fine-dining/tasting-menu`
- `/templates/restaurant-01-fine-dining/reservations`
- `/templates/restaurant-01-fine-dining/contact`
- `/templates/restaurant-01-fine-dining/faq`
- `/templates/restaurant-01-fine-dining/not-a-real-page`
- `/templates/hotel-01-luxury`
- `/templates/beauty-02-spa`
- `/templates/dentist-01-clinical`

Viewports checked:

- 375px
- 768px
- 1024px
- 1440px

Findings:

- All routes rendered expected H1/title content.
- No horizontal overflow detected.
- No broken images detected.
- No console errors detected.
- No hydration errors detected.
- Static template output remained visually available after the CMS package was added.
- Restaurant 404 route rendered the template 404 page.

Interaction checks:

- Restaurant mobile navigation opened at 375px and navigated to private dining with scoped mobile
  navigation.
- Restaurant FAQ accordion opened a closed FAQ item.
- Restaurant reservation form showed field-specific validation on empty submit.
- Restaurant primary CTA destination resolved to `/templates/restaurant-01-fine-dining/reservations`.

## Command Verification

- `git status --short`: pass, intended files staged.
- `git diff --stat`: pass, no unstaged diff after staging.
- `git diff --check`: pass.
- `git diff --cached --stat`: pass, 48 staged files / 3358 insertions.
- `git diff --cached --check`: pass.
- `pnpm install`: pass, already up to date.
- `pnpm run --if-present format`: pass.
- `pnpm lint`: pass.
- `pnpm typecheck`: pass.
- `pnpm test`: pass, 5 files / 19 tests.
- `pnpm build`: pass, including `packages/cms-sanity` and 58 generated showcase pages.
- `pnpm run --if-present e2e`: pass/no root script configured.

## Remaining Notes

- Studio is example-only until a client project installs and configures Sanity Studio.
- `pnpm run --if-present e2e` remains a no-op because no root `e2e` script is configured.
- Future templates should add CMS mappers only after static output and browser QA pass.

Status: Pass.
