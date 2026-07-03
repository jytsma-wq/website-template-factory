# I18n Standard

## Purpose

Templates must be language-neutral. The factory must support clients that use English, Dutch, Georgian, Arabic, Hebrew, mixed-language sites, or any other locale code without changing shared components.

Reusable language packs live in `packages/content/src/i18n`. They provide base UI labels, form
copy, validation messages, SEO fallbacks, legal placeholders, and industry vocabulary. They do not
bulk-translate full websites.

## Required Locale Contract

Every template content/config must be able to define:

- `defaultLocale`
- `fallbackLocale`
- `enabledLocales`
- arbitrary locale codes, for example `en`, `nl`, `ka`, `ar`, `en-US`, `pt-BR`
- per-locale direction: `ltr` or `rtl`
- localized SEO
- localized navigation
- localized forms
- localized page content

No factory code may treat Dutch as the default website language. No factory code may force the same locale set on every template.

CMS-backed content must not use language-specific field names such as `title_en`, `title_nl`, or
`slug_ka`. Use arbitrary locale records or locale/value arrays, then resolve values through shared
helpers.

## Language Pack Merge Order

Client sites should resolve copy in this order:

1. base locale pack
2. industry locale pack
3. template-level content
4. client-specific overrides

Client overrides win. `fallbackLocale` fills missing keys. Missing translations must be detectable
in development through `pnpm run i18n:check`.

Initial base and industry packs exist for:

- `en`
- `ka`
- `ru`
- `de`
- `fr`
- `tr`
- `ar`
- `nl`
- `he`
- `es`

Arabic and Hebrew are `rtl`. Dutch and Spanish are `ltr`.

## Rendering Rules

- Template renderers must set `lang` and `dir` from content/config.
- Reusable UI components must receive visible text through props.
- Navigation labels, CTA labels, form labels, validation copy, FAQ copy, gallery captions, and page headings must come from content/config.
- Base paths must be caller-provided so preview routes and client routes can differ.
- Language switchers, when implemented, may show only `enabledLocales`.

## SEO Rules

Localized SEO must support:

- localized title
- localized description
- localized canonical path
- optional Open Graph image per locale
- language alternate map
- noindex where needed for preview-only routes

The shared SEO helper must accept language alternates instead of assuming a single canonical language.

## Helper Rules

Use the shared helpers in `packages/content`:

- `getLocalizedValue`
- `getLocalizedSlug`
- `getLocalizedSEO`
- `getDirectionForLocale`
- `detectMissingTranslations`
- `mergeTranslationLayers`
- `getBaseTranslations`
- `getIndustryTranslations`
- `formatDateForLocale`
- `formatCurrencyForLocale`
- `getTextDirection`
- `validateI18nSetup`

Adapters must resolve locale fallback before passing visible text into template renderers or shared
UI components.

## Form Rules

Forms must support localized:

- labels
- helper text
- placeholder text when used
- validation messages
- success messages
- consent text
- select options

## Review Requirements

Language pack translations are drafts. Production client sites require native/local review. Medical,
dental, aesthetic, legal, alcohol, SEO, and RTL content require specialist review and browser QA.

## Current Template Status

Completed templates currently ship static English demo content with `en` enabled by default. That is
acceptable because the content contract supports arbitrary future locale codes and does not treat
English, Dutch, or any other locale as a factory-wide default.

Future localized templates should add localized content records rather than hard-coding translated strings in renderers.

See `docs/template-specs/language-packs-standard.md`.
