# Template Index

Date: 2026-07-02

All 18 planned templates are implemented and registered as complete.

| Template ID                   | Category     | Positioning                                     | Preview route                            |
| ----------------------------- | ------------ | ----------------------------------------------- | ---------------------------------------- |
| `hotel-01-luxury`             | Hotel        | Luxury city hotel with rooms, spa and offers    | `/templates/hotel-01-luxury`             |
| `hotel-02-boutique`           | Hotel        | Local boutique hotel with neighborhood focus    | `/templates/hotel-02-boutique`           |
| `hotel-03-resort`             | Hotel        | Resort with villas, activities and families     | `/templates/hotel-03-resort`             |
| `dentist-01-clinical`         | Dentist      | Clinical practice with emergency and insurance  | `/templates/dentist-01-clinical`         |
| `dentist-02-premium-cosmetic` | Dentist      | Cosmetic dental clinic with consultation focus  | `/templates/dentist-02-premium-cosmetic` |
| `dentist-03-family`           | Dentist      | Family dental practice with first-visit flow    | `/templates/dentist-03-family`           |
| `beauty-01-salon`             | Beauty Salon | Editorial hair salon with services and stylists | `/templates/beauty-01-salon`             |
| `beauty-02-spa`               | Beauty Salon | Calm spa with treatments, packages and gifts    | `/templates/beauty-02-spa`               |
| `beauty-03-aesthetic-clinic`  | Beauty Salon | Aesthetic clinic with safety and aftercare      | `/templates/beauty-03-aesthetic-clinic`  |
| `restaurant-01-fine-dining`   | Restaurant   | Fine dining restaurant with tasting menu        | `/templates/restaurant-01-fine-dining`   |
| `restaurant-02-bistro`        | Restaurant   | Neighborhood bistro with menu and events        | `/templates/restaurant-02-bistro`        |
| `restaurant-03-fast-casual`   | Restaurant   | Fast-casual concept with menu and order stub    | `/templates/restaurant-03-fast-casual`   |
| `bar-01-cocktail`             | Bar          | Cocktail bar with drinks and private hire       | `/templates/bar-01-cocktail`             |
| `bar-02-pub`                  | Bar          | Pub with food, drinks, sports and bookings      | `/templates/bar-02-pub`                  |
| `bar-03-rooftop`              | Bar          | Rooftop bar with events and group packages      | `/templates/bar-03-rooftop`              |
| `shop-01-fashion`             | Shop         | Fashion shop with collection and cart preview   | `/templates/shop-01-fashion`             |
| `shop-02-lifestyle`           | Shop         | Lifestyle shop with gift guide and categories   | `/templates/shop-02-lifestyle`           |
| `shop-03-specialty`           | Shop         | Specialty coffee tools shop with comparisons    | `/templates/shop-03-specialty`           |

## Ownership

- Content and route metadata: `packages/content`.
- Shared UI: `packages/ui`.
- Theme presets: `packages/tokens`.
- Template rendering: `templates/<category>/src/<template-id>/preview.tsx`.
- Showcase route shell: `apps/showcase/app/templates/[templateId]/[[...slug]]/page.tsx`.
