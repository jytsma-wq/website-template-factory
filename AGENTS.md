# AGENTS.md

## Scope

These instructions apply to the entire repository.

## Project

This repository is a website template factory for 18 premium, commercially usable website templates:

- 3 Hotel templates
- 3 Dentist templates
- 3 Beauty Salon templates
- 3 Restaurant templates
- 3 Bar templates
- 3 Shop templates

## Required Stack

- Use Next.js App Router.
- Use TypeScript for application and package code.
- Use Tailwind CSS for styling.
- Use pnpm workspaces for apps and shared packages.
- Put reusable UI components, design tokens, and content models in shared packages instead of duplicating them inside templates.

## Template Standards

- Templates must be original, polished, responsive, accessible, fast, SEO-ready, and easy to customize.
- Each template must have a distinct visual direction and information architecture appropriate to its business category.
- Use semantic HTML, keyboard-accessible interactions, meaningful alt text, valid metadata, and sensible heading order.
- Keep content, theme tokens, and business data configurable through typed models.
- Optimize images, fonts, scripts, and route-level rendering choices for performance.

## Originality And References

- The research report at `C:\Users\Jasper\Downloads\deep-research-report.md` may be used only for inspiration, market patterns, and feature analysis.
- Do not copy exact layouts, brand assets, images, text, code, logos, names, trade dress, or unique compositions from reference websites.
- Do not recreate a reference site with minor color, spacing, or copy changes.
- Use only assets that are original, generated with commercial rights, public domain, or otherwise licensed for commercial template resale.

## Development Rules

- Prefer shared package abstractions when behavior, styling primitives, or content structures are reused across templates.
- Keep template-specific code isolated to the template/app layer.
- Avoid hard-coded business copy or design values when they should be editable by buyers.
- Add or update tests when changing shared behavior, content models, routing, accessibility-critical components, or build tooling.
- Do not introduce unrelated refactors, generated churn, or dependency changes unless required by the task.

## Done Definition

Work is done only when:

- `pnpm lint` passes.
- `pnpm typecheck` passes.
- `pnpm build` passes.
- Relevant tests pass.
- The final response lists changed files and the verification commands that were run.
