# Language Packs Correction Audit

Date: 2026-07-31
Status: Corrected; native and specialist review still required for production client copy

## Scope

This audit covers the reusable language-pack system for:

- English (`en`)
- Georgian (`ka`)
- Russian (`ru`)
- German (`de`)
- French (`fr`)
- Turkish (`tr`)
- Arabic (`ar`)
- Dutch (`nl`)
- Hebrew (`he`)
- Spanish (`es`)

The packs supply shared interface, form, validation, SEO, legal-placeholder, and industry wording for
bar, hotel, dentist, beauty, restaurant, and shop templates. The static template demonstrations
remain English-only by design.

## Root Cause

The previous validation checked the generated pack shape after `phrase()` had already filled missing
locale entries with English. A non-English locale therefore appeared complete even when its direct
dictionary contained only 36 to 39 of the 277 source phrases.

Before this correction, 2,166 of the 2,493 non-English phrase entries were absent and silently
displayed English.

## Corrections

- Completed every direct locale dictionary.
- Added localized accessibility labels for primary, mobile, and footer navigation.
- Added a localized minimum-value validation message.
- Corrected confirmed unnatural or ambiguous wording while completing the packs.
- Made direct locale dictionaries exhaustive at compile time.
- Added `getMissingPhraseKeys()` and integrated direct-coverage checks into `validateI18nSetup()`.
- Removed English defaults from the shared managed form component; callers must provide localized
  select and validation text.
- Removed hard-coded English navigation labels from shared header, mobile-navigation, and footer
  components.

## Result

Each of the 10 initial locales now contains all 281 direct phrases. Base and all six industry packs
remain generated from the same typed source, preserving key and placeholder parity.

## Production Review Boundary

These are reusable draft translations, not jurisdiction-specific final copy. A client launch still
requires native/local review. Medical, dental, aesthetic, legal, alcohol, allergen, SEO, and RTL copy
also requires the relevant professional review and browser QA described in the i18n standards.

## Required Verification

- `pnpm run i18n:check`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm run format:check`
- `git diff --check`
