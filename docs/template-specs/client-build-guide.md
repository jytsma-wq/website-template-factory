# Client Build Guide

Date: 2026-07-02

Use this guide when turning one factory template into a client website.

## 1. Pick a Template

Start from `docs/template-specs/template-index.md`. Pick by business model and conversion path, not only by color or mood.

## 2. Define Client Content

Collect:

- business name
- address and service area
- phone and email
- hours
- primary CTA
- secondary CTA
- service/product/menu/room data
- FAQ
- compliance notes
- approved imagery
- SEO title and description per page

## 3. Decide Content Source

Default: static typed content in `packages/content`.

Optional: Sanity via `packages/cms-sanity`, only when the client explicitly needs CMS editing.

Do not make Sanity mandatory for all client sites.

## 4. Configure Languages

Set:

- `defaultLocale`
- `fallbackLocale`
- `enabledLocales`
- text direction per locale
- localized SEO
- localized navigation
- localized forms
- localized page content

Do not force Dutch, English or any fixed language strategy globally.

## 5. Customize Theme

Use `packages/tokens` for theme presets and template-level CSS variables. Preserve readable contrast and mobile spacing.

## 6. Connect Real Integrations

These are not included by default:

- checkout
- payments
- stock management
- hotel availability
- booking engine
- restaurant ordering
- appointment scheduling backend
- CRM
- email delivery
- analytics

Add integrations in a separate scoped client project.

## 7. Compliance Review

Required before launch for:

- dental claims
- aesthetic treatment claims
- medical suitability language
- alcohol policy
- allergens
- pricing disclaimers
- returns, shipping and tax
- privacy and consent

## 8. Verification

Run:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Then browser-check the final client site at 375px, 768px, 1024px and 1440px.
