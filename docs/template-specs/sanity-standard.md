# Sanity CMS Standard

## Status

Sanity is optional. Static content is the default and must remain fully functional without Sanity
credentials, Studio, network access, or a Sanity dataset.

## Packages

- `packages/content` owns the neutral `ContentSource` interface, localization helpers, and static
  adapter.
- `packages/cms-sanity` owns Sanity env parsing, client creation, GROQ queries, mappers, schema
  definitions, and the Sanity `ContentSource` adapter.
- `apps/showcase` and template packages must not import Sanity directly.
- `apps/studio` is example-only unless a client project intentionally enables Studio.

## Environment

Use placeholders only in `.env.example`:

- `SANITY_PROJECT_ID`
- `SANITY_DATASET`
- `SANITY_API_VERSION`
- `SANITY_READ_TOKEN`
- `SANITY_STUDIO_PROJECT_ID`
- `SANITY_STUDIO_DATASET`

If `contentSource` is set to `sanity` but required env is missing, the runtime must use static
content and log/document a clear warning. Do not fail showcase, template build, lint, typecheck, or
tests because Sanity is not configured.

## Content Source Rules

Every adapter must implement:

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

Static content remains the canonical fallback. Sanity output must be mapped into the same content
contracts before templates render.

## Localization

Do not create fields such as `title_en` or `slug_nl`.

Use arbitrary locale records or arrays with locale/value pairs. Resolve display content through:

- `getLocalizedValue`
- `getLocalizedSlug`
- `getLocalizedSEO`
- `getDirectionForLocale`
- missing translation detection

Each site must define `defaultLocale`, `fallbackLocale`, `enabledLocales`, and direction per locale.

## Schema Rules

Schemas must support:

- Global content: site settings, navigation, pages, SEO, FAQ, testimonials, gallery, locations,
  opening hours, forms.
- Hotel: rooms, room details, offers.
- Dentist: treatments, treatment details, practitioners, insurance/pricing, emergency-safe content.
- Beauty/spa: treatments, service details, practitioners, packages, memberships.
- Restaurant/bar: menu sections, menu items, events, private/group booking content.
- Shop: products, product details, collections.

Medical, dental, and aesthetic content must remain consultation-first. Do not model guaranteed
results, no-risk claims, or sensitive intake fields in public template demo forms.

## POC Scope

`restaurant-01-fine-dining` is the first CMS proof of concept. It declares static as the default
content source and can be mapped through the Sanity adapter without changing its visual renderer.

Future template batches may add Sanity mapping only after static output is stable and browser-checked.

## Sanity References

- Sanity JavaScript client: <https://www.sanity.io/docs/apis-and-sdks/js-client-getting-started>
- Sanity schema types: <https://www.sanity.io/docs/studio/schema-types>
- Sanity Studio configuration: <https://www.sanity.io/docs/studio/configuration>
- Sanity Structure tool: <https://www.sanity.io/docs/studio/structure-tool>
