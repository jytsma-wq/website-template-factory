# Accessibility Rules

## Baseline

- Target WCAG 2.2 AA.
- Use semantic HTML landmarks: header, nav, main, section, article, aside, footer.
- Provide skip links and visible focus states.
- All interactive elements must be keyboard reachable and operable.
- Do not rely on hover-only behavior.

## Forms

- Every input needs a visible label or clearly associated accessible label.
- Use fieldsets and legends for grouped choices such as guests, insurance, order mode, filters, and payment method.
- Validation errors must identify the field, explain the issue, and describe recovery.
- Loading, success, and failure states must be announced or visibly clear.
- Do not collect sensitive health information in generic dentist forms.

## Media

- All meaningful images need alt text.
- Decorative images should be marked as decorative in implementation.
- Video needs captions or equivalent content when it communicates information.
- Autoplay media must be muted, pausable, and disabled or simplified for reduced-motion users.
- Galleries, sliders, dialogs, and lightboxes need keyboard controls and clear close behavior.

## Contrast And Text

- Text, buttons, and form controls must meet contrast requirements.
- Dark bar and lounge templates still need readable contrast.
- Do not put critical text over busy imagery without a stable contrast layer.
- Text must not overflow buttons, cards, forms, or mobile sticky bars.

## Mobile And Touch

- Touch targets must be large enough for reliable use.
- Sticky CTAs must not obscure form controls, cart totals, menu filters, or footer links.
- Bottom sheets must trap focus while open and return focus when closed.
- Date pickers, filters, variant pickers, and reservation widgets must work without precise pointer control.

## Industry-Specific Rules

- Hotel: date pickers and booking widgets must be fully keyboard usable.
- Dentist: emergency call actions must be clear, and appointment forms must avoid unnecessary sensitive data.
- Beauty Salon: lookbook filters and service/pricing tables must be usable without hover.
- Restaurant: menus must be HTML, not image-only PDFs.
- Bar: queue, dress code, age, and reservation rules must be visible and readable.
- Shop: filters, swatches, galleries, cart, and checkout must support keyboard and screen reader flows.
