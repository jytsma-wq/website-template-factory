# Pilot Checkpoint Verification

Date: 2026-07-01
Branch: `codex/execute-campaign-g-ac`
Checkpoint: `restaurant-01-fine-dining` / Nocturne Table
Status: Pass

## Git Status Summary

Initial issue: the project files were untracked, so `git diff --stat` did not show the real work.

Resolution:

- Ran `git status --short`.
- Ran `git ls-files --others --exclude-standard`.
- Confirmed `.gitignore` excludes `node_modules`, `.next`, build output, coverage, env files, and TypeScript build info.
- Staged intended project files with `git add .`.
- Staged review is now visible through `git diff --cached --stat`.

Current staged checkpoint summary:

- 112 staged files
- foundation configs and pnpm workspace
- showcase app
- shared packages: `packages/ui`, `packages/tokens`, `packages/content`
- template package placeholders
- `restaurant-01-fine-dining` renderer in `templates/restaurant`
- restaurant hero asset and QA concept/screenshot assets
- research docs, template specs, QA docs, audit, and scorecard

Not staged:

- build output
- `node_modules`
- `.next`
- cache files
- env files

## Architecture Verification

Result: Pass after refactor.

Findings before checkpoint refactor:

- `apps/showcase/app/templates/[templateId]/[[...slug]]/page.tsx` owned too much restaurant-specific rendering.
- That would not scale cleanly to 18 templates.

Refactor completed:

- `apps/showcase` is now a thin preview shell for route validation, metadata bridging, placeholders, and template delegation.
- `templates/restaurant/src/restaurant-01-fine-dining/preview.tsx` owns the pilot renderer and restaurant-specific page composition.
- `packages/content` owns typed content/config, page slugs, locale config, path helpers, SEO, navigation slugs, and form fields.
- `packages/ui` owns reusable accessible primitives and common behavior.
- `packages/tokens` owns theme presets and CSS variable generation.

Scalability result:

- Future templates should follow the same pattern: content/config in `packages/content`, renderer in the matching `templates/[category]` package, and preview routing in `apps/showcase`.
- The showcase is no longer the hardcoded dumping ground for completed template logic.

## Language-Readiness Verification

Result: Pass for checkpoint standard.

Implemented:

- `TemplateLocaleConfig`
- `TextDirection`
- `LocalizedValue<T>`
- `defaultLocale`
- `fallbackLocale`
- `enabledLocales`
- per-locale `directions`
- route links derived from a caller-provided `basePath`
- localized metadata fields on `SeoContent`
- language alternates support in `createSeoMetadata`
- template renderer sets `lang` and `dir`
- `docs/template-specs/i18n-standard.md`
- updated `docs/template-specs/content-models.md`

Current pilot locale:

- `defaultLocale`: `en`
- `fallbackLocale`: `en`
- `enabledLocales`: `en`
- direction: `ltr`

This does not make English or Dutch a factory-wide default. Future templates can define arbitrary locale codes and directions.

## Browser Preview

Browser preview target: `http://localhost:3001`

Routes checked after refactor:

- `/`
- `/templates/restaurant-01-fine-dining`
- `/templates/restaurant-01-fine-dining/menu`
- `/templates/restaurant-01-fine-dining/tasting-menu`
- `/templates/restaurant-01-fine-dining/chef-story`
- `/templates/restaurant-01-fine-dining/gallery`
- `/templates/restaurant-01-fine-dining/private-dining`
- `/templates/restaurant-01-fine-dining/reservations`
- `/templates/restaurant-01-fine-dining/contact`
- `/templates/restaurant-01-fine-dining/faq`
- `/templates/restaurant-01-fine-dining/not-a-page`

Viewport checks:

- 375px
- 768px
- 1024px
- 1440px

Browser findings:

- All routes loaded after the refactor.
- No horizontal overflow was detected.
- No console errors were detected.
- Restaurant pages expose `lang="en"` and `dir="ltr"` from template config.
- Desktop reserve navigation works.
- Mobile navigation opens.
- Reservation invalid submit shows six field-specific errors.
- Reservation valid submit shows the local success state.
- FAQ accordion expands.
- Showcase Restaurant filter returns three restaurant cards and includes the completed Nocturne Table card.

Design score impact:

- No visual design regression was found.
- Pilot remains at 93 / 100.
- AI-generic risk remains Low.

## Command Results

- `git status --short`: pass, staged files are visible as `A`
- `git ls-files --others --exclude-standard`: pass, used to identify intended untracked project files before staging
- `git diff --stat`: pass, empty after staging because review moved to cached diff
- `git diff --check`: pass
- `git diff --cached --stat`: pass, staged checkpoint visible
- `git diff --cached --check`: pass
- `pnpm install`: pass
- `pnpm run --if-present format`: pass
- `pnpm lint`: pass
- `pnpm typecheck`: pass
- `pnpm test`: pass, 3 files / 8 tests
- `pnpm build`: pass
- `pnpm run --if-present e2e`: pass/no script configured

## Remaining Limitations

- No dedicated e2e script is configured yet.
- Only `restaurant-01-fine-dining` is complete.
- The remaining 17 templates must not reuse Nocturne Table visual language, section order, or copy.
- Multi-locale content records are not populated yet; the standard and model are ready for them.

## Final Gate

Pass. Batch 1 may start only after this checkpoint is committed or otherwise accepted for review.
