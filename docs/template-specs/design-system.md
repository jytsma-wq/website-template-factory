# Design System

## Purpose

The design system gives the template factory a shared foundation without forcing the 18 templates into the same visual pattern. Shared tokens and UI components should provide consistency for accessibility, spacing, forms, and navigation while leaving each template free to use distinct composition, imagery, type hierarchy, and industry-specific content.

## Token Package

Source: `packages/tokens`

The token package exposes:

- `templateThemeIds`: the 18 required template theme IDs.
- `themePresets`: typed theme presets for every planned template.
- `getThemePreset(themeId)`: returns one preset.
- `createThemeCssVariables(themeId)`: maps a preset to CSS variables for app or template roots.
- `tokens`: default seed tokens for shared UI and early showcase work.

Each theme preset must include:

- colors: background, foreground, surface, muted, border, accent, button, status colors
- typography: heading family, body family, heading direction, body direction
- spacing: page, section, stack, spacing mood
- radius: sm, md, lg, xl, radius mood
- shadows: soft, elevated, overlay, shadow mood
- borders: default and strong border values
- layout: max width, content width, grid gap
- motion: duration, easing, motion mood
- z-index: header, overlay, modal

## Tailwind Integration

Tailwind should consume token-backed values through CSS variables and narrow content globs. Template apps should set the selected theme at the route or layout level using `createThemeCssVariables(themeId)`.

Recommended CSS variable names:

- `--wtf-color-background`
- `--wtf-color-foreground`
- `--wtf-color-surface`
- `--wtf-color-accent`
- `--wtf-color-border`
- `--wtf-font-heading`
- `--wtf-font-body`
- `--wtf-spacing-page`
- `--wtf-spacing-section`
- `--wtf-radius-md`
- `--wtf-shadow-soft`
- `--wtf-layout-max-width`
- `--wtf-motion-duration`

## Shared UI Rules

Source: `packages/ui`

Shared UI should own accessible primitives and common layout pieces, not template personality. Components may handle structure, keyboard behavior, focus states, responsive constraints, and form states. Template-level code should own industry-specific page composition, imagery direction, content, and visual mood.

Current foundation components:

- `Badge`
- `Button`
- `Card`
- `Container`
- `CTASection`
- `FAQAccordion`
- `FeatureGrid`
- `Footer`
- `ContactForm`
- `BookingForm`
- `ReservationForm`
- `AppointmentForm`
- `NewsletterForm`
- `GalleryGrid`
- `Header`
- `Heading`
- `Hero`
- `LocationBlock`
- `MobileNavigation`
- `PricingCard`
- `Section`
- `ServiceCard`
- `SplitSection`
- `TestimonialCard`
- `createSeoMetadata`
- `JsonLd`
- `cx`

Before a component becomes shared, it must remove meaningful duplication across templates or enforce a quality standard that should be consistent everywhere.

## Template Selection

Each implemented template must select exactly one theme preset matching its template ID. The selected theme should control base colors, typography direction, spacing rhythm, radius mood, shadows, motion, and layout widths.

Template-specific sections may override composition and emphasis, but they must not hard-code reusable business data or copy deep inside generic components.

## Anti-Generic Guardrails

- Do not reuse the same hero layout across categories.
- Do not rely on generic gradient backgrounds as the main visual identity.
- Avoid excessive rounded cards and repeated bento grids.
- Change section order by industry intent, not by a universal landing-page formula.
- Give every template a distinct typography and imagery direction.
- Keep copy concrete to the business model: rates, appointments, reservations, queues, orders, products, policies.
- Use browser preview at 375, 768, 1024, and 1440 widths before accepting a template.
