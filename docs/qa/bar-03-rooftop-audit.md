# bar-03-rooftop Audit

Date: 2026-07-01
Status: Pass

## Routes Inspected

- `/templates/bar-03-rooftop`
- `/templates/bar-03-rooftop/drinks`
- `/templates/bar-03-rooftop/food`
- `/templates/bar-03-rooftop/events`
- `/templates/bar-03-rooftop/private-bookings`
- `/templates/bar-03-rooftop/group-packages`
- `/templates/bar-03-rooftop/gallery`
- `/templates/bar-03-rooftop/reservations`
- `/templates/bar-03-rooftop/contact`
- `/templates/bar-03-rooftop/faq`
- `/templates/bar-03-rooftop/missing-page`

## Viewports Inspected

- 375px
- 768px
- 1024px
- 1440px

## Browser Preview Findings

- Production preview target: `http://localhost:3003`.
- Direct in-app Browser control was not exposed by tool discovery; Chrome browser automation was used against the same local preview surface.
- Full matrix passed for all real routes and the 404 route at every required viewport.
- Real-route console pass completed 116 checks with no console errors and no hydration errors.
- Mobile and desktop navigation worked.
- Primary CTA routed to reservations.
- Reservation form showed accessible validation and a local success state.
- FAQ accordion toggled correctly.
- Events, private bookings, group packages, gallery and contact routes rendered without overflow.
- Screenshot artifacts:
  - `docs/qa/screenshots/batch-4/bar-03-rooftop-desktop.png`
  - `docs/qa/screenshots/batch-4/bar-03-rooftop-mobile.png`

## Strongest Design Points

- Skyline and weather-aware hero clearly distinguishes the rooftop template from cocktail and pub bars.
- Group packages and private bookings are conversion-specific rather than decorative.
- Weather, lift access and age-policy notes are present before guests book.
- Mobile polish fixed header and secondary CTA contrast while keeping the rooftop visual in the fold.

## Weakest Design Points

- Weather handling is content-only and not connected to operations.
- Package cards are inquiry routes, not real checkout or deposit products.
- Gallery uses original placeholder art rather than a full sale-ready terrace image set.

## Accessibility Notes

- Header, navigation, main content and footer are semantic.
- Mobile menu and FAQ controls are keyboard reachable.
- Form fields are labeled and validation messages are exposed through visible alerts.
- Responsible-service and access notes are readable before the form.

## Performance Notes

- Static routes build successfully.
- Local hero image is used.
- No heavy runtime dependency was added.
- No console errors, hydration errors, broken images or horizontal overflow were found on real routes.

## Responsible Hospitality Notes

- Copy avoids exaggerated party claims and intoxication-led rooftop language.
- Weather, lift access, age-policy and safe-transport placeholders are visible before guests book.
- Group package cards are inquiry-led and avoid unsafe bottle-service or consumption claims.
- Reservation copy emphasizes timing, access and host planning instead of nightlife excess.

## AI-Generic Risk

Low. The template has rooftop-specific logic: weather notes, lift access, skyline timing, group packages and private booking paths.

## Fixes Applied

- Forced rooftop header token colors so the brand and navigation remain readable on a light header.
- Forced secondary CTA contrast on the light hero background.
- Added the shared favicon to prevent browser-level missing-resource noise in QA.

## Remaining Medium/Low Issues

- Low: Connect weather policy, guest messaging and deposit logic in real client implementations.
- Low: Replace placeholder terrace art with a larger original image set.

## Final Verdict

Pass. `bar-03-rooftop` is distinct, conversion-ready at the template level, responsive, and above the 88-point threshold.
