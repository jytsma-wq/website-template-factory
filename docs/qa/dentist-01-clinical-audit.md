# Dentist 01 Clinical Audit

Date: 2026-07-01
Template ID: `dentist-01-clinical`
Template name: Clearline Dental Studio
Category: Dentist
Verdict: Premium
Score: 90 / 100
AI-generic risk level: Low

## Browser Preview Evidence

Browser preview target: `http://localhost:3001`

Routes inspected:

- `/`
- `/templates/dentist-01-clinical`
- `/templates/dentist-01-clinical/treatments`
- `/templates/dentist-01-clinical/treatments/preventive-care`
- `/templates/dentist-01-clinical/team`
- `/templates/dentist-01-clinical/pricing-insurance`
- `/templates/dentist-01-clinical/reviews`
- `/templates/dentist-01-clinical/emergency-dental`
- `/templates/dentist-01-clinical/appointment`
- `/templates/dentist-01-clinical/contact`
- `/templates/dentist-01-clinical/faq`
- `/templates/dentist-01-clinical/not-a-real-page`

Viewport checks completed:

- 375px
- 768px
- 1024px
- 1440px

Screenshots captured:

- `docs/qa/screenshots/dentist-01-clinical/home-375.png`
- `docs/qa/screenshots/dentist-01-clinical/home-1440.png`
- `docs/qa/screenshots/dentist-01-clinical/appointment-375.png`
- `docs/qa/screenshots/dentist-01-clinical/appointment-1440.png`

## Browser Findings

- All inspected routes loaded at the required viewports.
- No horizontal overflow, broken images, or dev overlay artifacts were detected in the route sweep.
- Desktop and mobile navigation expose treatments, team, insurance, reviews, emergency, and appointment paths.
- Appointment validation shows required-field messages, then a local success state after valid input.
- The appointment form avoids sensitive medical-history collection and includes a safe insurance helper note.
- FAQ accordion exposes claims, emergency, pricing, and privacy/intake guidance.

## Strongest Design Points

- Trust-first dental positioning is clear without relying on exaggerated smile-transformation claims.
- Emergency path, insurance guidance, credentials, reviews, and appointment CTA are visible early.
- Copy uses careful medical/legal wording and avoids guaranteed outcomes.
- Treatment detail pages include process, timing, expectations, and booking context.
- Form model keeps intake lightweight and safer for a demo template.

## Weakest Design Points

- Hero imagery is intentionally clinical and restrained; more practice photography would improve premium richness.
- Pricing/insurance sections are static and should be connected to real buyer-specific policies at launch.
- Doctor profiles are concise; a future variant could support richer credentials and location-specific providers.
- Emergency guidance is call-first but should be reviewed locally for regulated markets.
- E2E automation is not configured yet.

## AI-Generic Risk Check

| Risk pattern            | Finding                                                                                | Risk |
| ----------------------- | -------------------------------------------------------------------------------------- | ---- |
| Repeated hero pattern   | Hero is clinical, copy-led, and emergency-aware rather than generic wellness imagery.  | Low  |
| Repeated section order  | Flow prioritizes treatments, safety, insurance, team, reviews, and appointment.        | Low  |
| Repeated card grids     | Cards carry treatment/team content, but legal and emergency strips break the rhythm.   | Low  |
| Generic copy            | Copy references diagnosis, insurance estimates, triage, hygiene, and appointment flow. | Low  |
| Weak typography         | Clear clinical hierarchy supports readability and patient confidence.                  | Low  |
| Generic gradients       | No generic gradient identity.                                                          | Low  |
| Excessive rounded cards | Components are restrained and square enough for a clinical surface.                    | Low  |
| Weak image direction    | Hero image is original and aligned to modern clinical care.                            | Low  |
| Weak mobile design      | Mobile nav, emergency CTA, appointment form, and route layout passed Browser checks.   | Low  |

## Fixes Applied During Audit

- Added the completed dentist renderer, content model, SEO helpers, navigation, and route coverage.
- Added an original generated clinical dental hero asset and concept artifact.
- Tuned the mobile hero overlay and CTA contrast during implementation.
- Added careful appointment-form helper text to avoid sensitive policy numbers or health history in the demo.
- Refreshed QA screenshots after final route and interaction checks.

## Top 5 Required Improvements

These are not blockers for the 88-point gate.

1. Add automated e2e coverage for appointment validation and route health.
2. Add optional multi-location/provider records for larger clinics.
3. Add a compliance checklist for dental advertising claims by launch region.
4. Add richer insurance and financing configuration examples.
5. Ensure future dentist templates do not reuse this clinical hero and emergency strip composition.

Gate status: Pass. The template scores above 88 and has no High AI-generic risk.
