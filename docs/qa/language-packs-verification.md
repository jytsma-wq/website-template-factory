# Language Packs Verification

Date: 2026-07-03
Status: Pass

## Scope

Implemented a reusable language-pack system without starting client-site work, redesigning templates,
or making Sanity mandatory.

Static content remains the default source. Sanity remains optional.

## Initial Locales

| Code | Language | Direction | Registry status | Base pack status |
| ---- | -------- | --------- | --------------- | ---------------- |
| `en` | English  | `ltr`     | Present         | Present          |
| `ka` | Georgian | `ltr`     | Present         | Present          |
| `ru` | Russian  | `ltr`     | Present         | Present          |
| `de` | German   | `ltr`     | Present         | Present          |
| `fr` | French   | `ltr`     | Present         | Present          |
| `tr` | Turkish  | `ltr`     | Present         | Present          |
| `ar` | Arabic   | `rtl`     | Present         | Present          |
| `nl` | Dutch    | `ltr`     | Present         | Present          |
| `he` | Hebrew   | `rtl`     | Present         | Present          |
| `es` | Spanish  | `ltr`     | Present         | Present          |

## Industry Packs

Each industry has packs for all 10 initial locales:

- `bar`
- `hotel`
- `dentist`
- `beauty`
- `restaurant`
- `shop`

## Architecture Checks

- Locale registry supports `defaultLocale`, `fallbackLocale`, `enabledLocales`, and direction.
- `createLocaleRegistry` allows future locale codes without changing template renderers.
- Merge order exists: base -> industry -> template -> client override.
- Fallback behavior exists for missing locale packs.
- Client overrides win.
- Missing required keys are detectable through validation helpers.
- `pnpm run i18n:check` is configured.
- Static content remains default.
- Sanity remains optional.

## Focused Verification

| Command                                                                                                              | Result                   |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `pnpm exec vitest run packages/content/src/i18n/language-packs.test.ts packages/content/src/i18n/i18n-check.test.ts` | Pass; 2 files / 36 tests |
| `pnpm run i18n:check`                                                                                                | Pass; 1 file / 1 test    |
| `pnpm --filter @website-template-factory/content typecheck`                                                          | Pass                     |
| `pnpm --filter @website-template-factory/ui typecheck`                                                               | Pass                     |
| `pnpm --filter @website-template-factory/template-restaurant typecheck`                                              | Pass                     |
| `pnpm --filter @website-template-factory/showcase typecheck`                                                         | Pass                     |

## Browser Preview

Target: `http://localhost:3001`

Browser: system Chrome through Playwright.

Routes checked:

- `/`
- `/templates/bar-01-cocktail`
- `/templates/bar-01-cocktail/reservations`
- `/templates/hotel-01-luxury`
- `/templates/hotel-01-luxury/booking`
- `/templates/dentist-01-clinical`
- `/templates/dentist-01-clinical/appointment`
- `/templates/beauty-03-aesthetic-clinic`
- `/templates/shop-01-fashion`
- `/templates/shop-01-fashion/cart-preview`

Viewports checked:

- 375px
- 768px
- 1024px
- 1440px

Results:

- Route/viewport checks: 40.
- Mobile navigation checks: 9.
- Console errors: 0.
- Page errors: 0.
- Hydration or application error text: 0.
- Broken route failures: 0.
- Horizontal overflow failures: 0.
- Form routes checked: bar reservation, hotel booking, dentist appointment.
- Forms rendered on every checked form route and viewport.
- Existing templates still render with static content.
- No Sanity env crash.

## Final Verification

| Command                              | Result                          |
| ------------------------------------ | ------------------------------- |
| `pnpm install --frozen-lockfile`     | Pass; already up to date        |
| `pnpm run --if-present format`       | Pass                            |
| `pnpm run --if-present format:check` | Pass                            |
| `pnpm lint`                          | Pass                            |
| `pnpm typecheck`                     | Pass                            |
| `pnpm test`                          | Pass; 7 files / 66 tests        |
| `pnpm build`                         | Pass; 184 static pages          |
| `pnpm run --if-present i18n:check`   | Pass; 1 file / 1 test           |
| `pnpm run --if-present e2e`          | Pass; no root script configured |

## Review Requirements

The base translations are draft reusable labels. Production client sites require:

- native/local review for all translated copy
- medical, dental, and aesthetic professional review where relevant
- legal review for privacy, terms, consent, cookies, and data-processing copy
- alcohol and hospitality compliance review where relevant
- SEO review by a native/local speaker
- visual QA for RTL sites

No translation in this package is legally, medically, culturally, or commercially production-approved
by default.
