# Hotel 02 Boutique Audit

Date: 2026-07-01
Template ID: `hotel-02-boutique`
Template name: Marlowe House
Category: Hotel
Verdict: Premium
Score: 91 / 100
AI-generic risk level: Low

## Browser Preview Evidence

Browser preview target: `http://localhost:3001`

Routes inspected:

- `/`
- `/templates/hotel-02-boutique`
- `/templates/hotel-02-boutique/rooms`
- `/templates/hotel-02-boutique/rooms/atelier-room`
- `/templates/hotel-02-boutique/neighborhood`
- `/templates/hotel-02-boutique/journal`
- `/templates/hotel-02-boutique/gallery`
- `/templates/hotel-02-boutique/offers`
- `/templates/hotel-02-boutique/booking`
- `/templates/hotel-02-boutique/contact`
- `/templates/hotel-02-boutique/faq`
- `/templates/hotel-02-boutique/not-a-page`

Viewport checks completed:

- 375px
- 768px
- 1024px
- 1440px

Browser findings:

- 40 route-width checks passed for the 10 real template routes.
- 404 route passed at 375px and 1440px with template-specific not-found metadata.
- No horizontal overflow, broken images, console errors, or hydration errors found.
- Desktop navigation is visible at desktop widths; mobile navigation opens at 375px and includes room, neighborhood, offers, booking, and CTA links.
- Booking form validation passed at 375px and 1440px.
- FAQ accordion toggled correctly at 375px and 1440px.
- Showcase homepage exposes the completed preview link.

## Strongest Design Points

- Local independent-hotel identity is clear through neighborhood guide, journal, desk note, and direct-book offer language.
- Room cards and room detail are practical enough for commercial customization.
- Original hero asset shows a boutique lobby/coffee-bar concept without copied trade dress.
- Warm editorial palette is distinct from `hotel-01-luxury`.
- CTA flow supports both direct room inquiry and exploration.

## Weakest Design Points

- Gallery is still a designed placeholder grid rather than a full set of original room/local images.
- All room cards currently route to one detail page; future work should prove multiple detail records.
- The section vocabulary still uses some shared card/list patterns, so future hotel templates must avoid reusing this rhythm.
- Booking remains a safe local demo form until a real booking adapter is added.
- E2E automation is not configured yet.

## AI-Generic Risk Check

| Risk pattern            | Finding                                                                   | Risk |
| ----------------------- | ------------------------------------------------------------------------- | ---- |
| Repeated hero pattern   | Two-column hero exists, but local desk note and lobby asset add identity. | Low  |
| Repeated section order  | Rooms, neighborhood, journal, offers, and reviews fit boutique hotels.    | Low  |
| Repeated card grids     | Room cards are purposeful; gallery remains a future improvement.          | Low  |
| Generic copy            | Copy references local maps, coffee bar, room types, and arrival details.  | Low  |
| Weak typography         | Editorial hierarchy is clear and mobile-readable.                         | Low  |
| Generic gradients       | No generic SaaS gradient language.                                        | Low  |
| Excessive rounded cards | Squared editorial surfaces preserve a premium feel.                       | Low  |
| Weak image direction    | Original asset is category-specific and commercially safe.                | Low  |
| Weak mobile design      | Mobile nav, CTA stack, booking form, and FAQ passed Browser checks.       | Low  |

## Fixes Applied During Audit

- Added typed Batch 2 content, SEO helpers, route config, and showcase routing.
- Added original generated hero asset: `apps/showcase/public/templates/hotel-02-boutique/hero-boutique.png`.
- Replaced the hero proof strip with an explicit RGBA background after Browser preview showed weak contrast.
- Added static content-source coverage for Batch 2 hotel rooms and offers.

## Top 5 Required Improvements

These are not blockers for the 88-point gate.

1. Add more original room, lobby, breakfast, and neighborhood imagery.
2. Add multiple room-detail slugs to prove room inventory scalability.
3. Add booking-engine adapter examples without coupling the template to a vendor.
4. Add e2e route and form tests.
5. Compare future hotel templates against this one to prevent repeating the boutique editorial rhythm.

Gate status: Pass. The template scores above 88 and has no High AI-generic risk.
