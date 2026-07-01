# Customization Guide

Date: 2026-07-02

## Principles

- Preserve each template's category-specific personality.
- Keep static typed content as the default source.
- Keep Sanity optional.
- Avoid copying exact layouts, copy, imagery, brands, logos or unique compositions from references.
- Re-run browser checks after visual changes.

## Edit Content

Static content lives in `packages/content/src`.

- Business details: name, address, phone, hours and descriptions.
- Page metadata: title, description and canonical path.
- Navigation: template-specific page slugs and labels.
- Forms: labels, helper text, validation copy and success copy.
- FAQ: practical buyer questions.

When adding a language, follow `docs/template-specs/i18n-standard.md` instead of hardcoding a global language.

## Edit Visual Design

Template rendering lives in `templates/<category>/src/<template-id>/preview.tsx`.

Safe edits:

- Palette and theme variables.
- Typography scale and weight.
- Section spacing.
- Image assets and art direction.
- CTA copy and destinations.
- Template-specific section composition.

Avoid:

- Moving category-specific content into generic shared components.
- Making all templates share the same hero layout or section order.
- Using generic gradients or repeated card grids as the primary identity.

## Edit Tokens

Theme presets live in `packages/tokens/src/index.ts`.

Use token changes for reusable color, typography, spacing and shadow decisions. Do not hide template-specific business copy or unique design rhythm in tokens.

## Edit Shared UI

Shared UI lives in `packages/ui/src`.

Only abstract behavior that is repeated and stable:

- headers
- footers
- managed forms
- FAQ accordions
- containers
- SEO helpers
- generic cards or sections

Do not abstract unique hero sections, visual narratives or category-specific conversion blocks.

## Replace Images

Use original, commercially usable assets. For regulated categories, use approved and consented media.

Image replacement checklist:

- No copied brand assets.
- No copyrighted competitor media.
- Meaningful alt text.
- Stable aspect ratios at 375px, 768px, 1024px and 1440px.
- No large accidental raw exports.

## Verification

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Use browser preview after customization and update relevant QA notes.
