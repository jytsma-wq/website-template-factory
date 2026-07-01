# Batch 4 Build Report

Date: 2026-07-01
Status: Pass

## Scope

Built Batch 4 bar templates only:

- `bar-01-cocktail`
- `bar-02-pub`
- `bar-03-rooftop`

Batch 5 was not started. Batch 4 was not committed.

## Scores

| Template ID       | Score | Verdict | AI-generic risk |
| ----------------- | ----: | ------- | --------------- |
| `bar-01-cocktail` |    92 | Premium | Low             |
| `bar-02-pub`      |    91 | Premium | Low             |
| `bar-03-rooftop`  |    92 | Premium | Low             |

High AI-generic risk remaining: None.

## Browser Preview

- Target: `http://localhost:3003`.
- Direct in-app Browser control was not exposed by tool discovery; Chrome browser automation was used against the same local production preview.
- Viewports checked: 375px, 768px, 1024px, 1440px.
- Full route matrix: 148 checks covering Batch 4 real routes, Batch 4 404 routes, showcase homepage and completed-template regression home routes.
- Real-route console pass: 116 checks, no console errors, no hydration errors.
- Interaction checks: 16.

## Browser Findings

- Showcase links to all three Batch 4 templates were present.
- Mobile navigation opened at 375px for all three templates.
- Desktop navigation was visible at 1440px for all three templates.
- Booking/reservation forms validated empty submissions and showed local success states after valid input.
- FAQ accordions toggled correctly.
- Primary CTAs routed to each template's form page.
- No horizontal overflow or broken images were found.
- Intentional 404 probes returned HTTP 404 as expected; browser resource messages from those 404 navigations were not present on real routes.

## Fixes Applied

- Added `apps/showcase/public/favicon.ico` to prevent favicon missing-resource noise.
- Reduced Batch 4 mobile hero type scale.
- Moved the cocktail proof strip below the hero image so visual context appears in the mobile first viewport.
- Forced rooftop header and secondary CTA colors to fix mobile contrast.

## Remaining Issues

- Low: All three bar templates need larger original gallery image sets before final theme packaging.
- Low: Booking, events, fixture, weather and deposit workflows are static demo flows until connected to a backend or CMS.
- Low: E2E is still not configured at the root; `pnpm run --if-present e2e` exits cleanly when run.

## Final Status

Pass. Batch 4 bar templates are implemented, browser-checked, above the 88-point score threshold, and ready for Git review after final command verification.
