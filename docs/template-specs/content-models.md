# Content Models

## Purpose

These models describe the shared data shapes templates should support. The first typed contracts live in `packages/content`; future templates should extend that package rather than inventing local ad hoc shapes.

## Shared Models

| Model           | Required content                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| Business        | Name, category, tagline, description, phone, email, address, coordinates, hours, languages, social links |
| Locale Config   | Default locale, fallback locale, enabled locales, locale direction map                                   |
| Page SEO        | Localized title, description, canonical path, language alternates, Open Graph image, noindex flag        |
| Navigation Item | Localized label, slug or derived href, children, CTA priority, external flag                             |
| CTA             | Label, href, intent, analytics event, variant, opens modal flag                                          |
| Media Asset     | Source, alt text, caption, width, height, focal point, license note                                      |
| Trust Signal    | Type, label, value, source, display priority                                                             |
| FAQ Item        | Question, answer, category, related page                                                                 |
| Testimonial     | Quote, author, role/context, rating, source                                                              |
| Offer           | Title, description, eligibility, start/end dates, CTA, terms                                             |
| Location        | Name, address, coordinates, hours, phone, directions URL, services, parking/transit notes                |
| Article         | Title, slug, excerpt, body, author, published date, tags, hero image                                     |
| Analytics Event | Event name, trigger, payload fields, consent requirement                                                 |

## Language-Neutral Content Pattern

Every client-facing content model must be able to become locale-aware without changing shared UI components.

Required pattern:

- keep `defaultLocale`, `fallbackLocale`, `enabledLocales`, and `directions` in template config
- allow arbitrary locale codes
- derive links from `basePath` plus slugs
- keep labels, SEO, form fields, and page copy in content/config
- use localized records when a template enables more than one locale
- reuse `packages/content/src/i18n` base packs for common labels, forms, validation, SEO fallbacks,
  and legal placeholders
- reuse industry packs for repeated bar, hotel, dentist, beauty, restaurant, and shop vocabulary
- keep template-specific and client-specific copy in template content or client overrides

Example shape:

```ts
type TemplateLocaleConfig = {
  defaultLocale: string;
  fallbackLocale: string;
  enabledLocales: string[];
  directions: Record<string, "ltr" | "rtl">;
};

type LocalizedValue<T> = Record<string, T>;
```

The first pilot currently uses one locale, `en`, but the model must not make `en`, `nl`, or any other locale mandatory for future sites.

Language-pack merge order:

1. base locale pack
2. industry locale pack
3. template-level content
4. client-specific overrides

Client overrides win. `fallbackLocale` fills missing keys. Run `pnpm run i18n:check` before
shipping localized client content.

## Content Source Contract

All content backends must map into the shared `ContentSource` contract in `packages/content`.

Required global methods:

- `getSiteConfig`
- `getBusinessInfo`
- `getNavigation`
- `getSEO`
- `getPages`
- `getPage`
- `getGallery`
- `getTestimonials`
- `getFAQ`
- `getLocations`
- `getOpeningHours`
- `getFormsConfig`

Required industry methods:

- `getRooms`
- `getRoomDetail`
- `getHotelOffers`
- `getTreatments`
- `getTreatmentDetail`
- `getPractitioners`
- `getServices`
- `getServiceDetail`
- `getMenuSections`
- `getMenuItems`
- `getProducts`
- `getProductDetail`
- `getCollections`
- `getEvents`

Static content is the default adapter. Optional CMS adapters, including Sanity, must normalize data
into these contracts before template renderers receive it.

## Sanity CMS Mapping

Sanity schemas live in `packages/cms-sanity` and must follow `docs/template-specs/sanity-standard.md`.
CMS fields must not hard-code a specific language into field names. Use locale/value structures and
the localization helpers in `packages/content`.

## Hotel Models

| Model          | Required content                                                                              |
| -------------- | --------------------------------------------------------------------------------------------- |
| Room           | Name, slug, summary, description, sleep count, size, price-from, amenities, gallery, policies |
| Amenity        | Name, icon, description, availability, included flag                                          |
| Booking Search | Destination, arrival date, departure date, guests, rooms, promo code                          |
| Experience     | Title, description, category, date/season, price note, CTA                                    |
| Dining Venue   | Name, cuisine, hours, dress code, reservation CTA, gallery                                    |

## Dentist Models

| Model               | Required content                                                                |
| ------------------- | ------------------------------------------------------------------------------- |
| Service             | Name, slug, summary, symptoms, process, duration, price/financing note, FAQ     |
| Dentist Profile     | Name, credentials, specialties, bio, photo, languages, locations                |
| Appointment Request | Location, service, preferred date, contact method, insurance selection, consent |
| Insurance Option    | Provider name, accepted flag, note, verification CTA                            |
| Emergency Banner    | Message, phone CTA, hours, after-hours instruction                              |

## Beauty Salon Models

| Model         | Required content                                               |
| ------------- | -------------------------------------------------------------- |
| Service       | Name, category, duration, price-from, description, booking CTA |
| Stylist       | Name, role, specialties, bio, photo, portfolio, booking link   |
| Lookbook Item | Title, service, hair type/style tag, image, stylist, alt text  |
| Membership    | Name, price, benefits, billing cadence, CTA                    |
| Product       | Name, category, price, image, benefits, add-to-cart CTA        |

## Restaurant Models

| Model               | Required content                                                   |
| ------------------- | ------------------------------------------------------------------ |
| Menu Item           | Name, description, price, category, dietary tags, allergens, image |
| Menu Section        | Name, description, items, availability                             |
| Reservation Request | Date, time, party size, location, occasion, contact details        |
| Order Mode          | Pickup, delivery, catering, group order, availability, CTA         |
| Event               | Title, date, time, description, price note, booking CTA            |

## Bar Models

| Model                 | Required content                                                     |
| --------------------- | -------------------------------------------------------------------- |
| Drink                 | Name, description, ingredients, category, price, image               |
| Venue Status          | Reservation status, walk-in policy, queue note, age rule, dress code |
| Bar Event             | Title, date, time, type, capacity note, RSVP CTA                     |
| Private Event Package | Name, group size, inclusions, starting price, inquiry CTA            |
| Press Item            | Source, quote/title, date, URL, award/ranking flag                   |

## Shop Models

| Model            | Required content                                                                                     |
| ---------------- | ---------------------------------------------------------------------------------------------------- |
| Product          | Name, slug, description, price, compare-at price, images, variants, specs, reviews, inventory status |
| Product Variant  | Option name, option value, SKU, price, availability, image                                           |
| Collection       | Name, slug, description, products, filters, SEO content                                              |
| Cart Item        | Product, variant, quantity, price, discounts                                                         |
| Checkout Step    | Step name, fields, validation summary, completion status                                             |
| Shipping/Returns | Shipping options, delivery estimate, return window, policy summary                                   |
