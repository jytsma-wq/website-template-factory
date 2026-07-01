# Global Design Principles

## Originality

- Use references only for pattern analysis.
- Do not copy exact layouts, imagery, copy, logos, brand assets, or unique compositions.
- Every template needs a distinct visual direction, information architecture, and content voice.
- Use original, generated-with-rights, public-domain, or commercially licensed assets only.

## Template Architecture

- Templates compose shared UI, tokens, and content models.
- Shared packages should own primitives, common sections, forms, analytics names, and data models.
- Template apps should own page composition, industry-specific copy, mock content, routing, and visual styling.
- Keep business content configurable through typed data, not hard-coded deep inside components.

## Layout System

- Use responsive grids with stable section rhythm.
- Keep primary actions above the fold.
- Use full-width sections or constrained layouts, not unnecessary nested cards.
- Reserve card UI for repeated items, modals, and framed tools.
- Avoid layout shifts from images, carousels, forms, and sticky CTAs.

## Visual Quality

- Make the first viewport communicate the business category immediately.
- Match type scale to context: large type for heroes, compact type for tools and dense panels.
- Use restrained motion that supports orientation and feedback.
- Avoid one-note color palettes. Each template needs clear neutrals, accent, success, warning, and error colors.
- Use real visual assets or generated bitmap imagery where the user needs to inspect place, product, food, room, treatment, or venue.

## Component Behavior

- CTA groups must support primary, secondary, and tertiary actions.
- Forms must show labels, helper text, validation, loading, success, and failure states.
- Galleries must support keyboard operation, alt text, captions, and reduced-motion behavior.
- Navigation must expose core task paths without hiding them behind decorative interactions.
- Mobile sticky CTAs must not cover content or form controls.

## Content Principles

- Lead with user intent, not company biography.
- Put proof near conversion decisions.
- Use plain-language policies for price, cancellation, emergency, queue, shipping, returns, and privacy.
- Avoid generic filler copy. Mock content should demonstrate how buyers customize the template.
- Use industry-specific page metadata and structured data placeholders.

## Quality Bar

- Responsive at mobile, tablet, laptop, desktop, and wide desktop sizes.
- Keyboard usable end to end.
- WCAG 2.2 AA aligned.
- Core Web Vitals aware.
- SEO-ready with crawlable content.
- Analytics-ready with clear event names.
