# Conversion Patterns

## Universal Funnel

1. Landing view communicates category, positioning, and primary task.
2. Immediate proof reduces doubt.
3. User selects task: book, call, reserve, order, view menu, browse, or buy.
4. Form, selector, cart, or handoff stays low friction.
5. Confirmation sets expectations.
6. Follow-up captures repeat behavior, reviews, loyalty, or newsletter.

## CTA Rules

- One primary CTA per page section.
- Header CTA matches the main business model.
- Secondary CTA supports evaluation without competing with conversion.
- Sticky mobile CTA uses the same wording as the primary action.
- CTA labels must be specific: use "Check rates," "Book appointment," "Reserve," "Order now," "Check in," or "Add to cart" instead of generic "Get started."

## Industry Patterns

| Industry     | Primary path                     | Secondary paths                         | Required proof near CTA                               |
| ------------ | -------------------------------- | --------------------------------------- | ----------------------------------------------------- |
| Hotel        | Check rates to booking           | View rooms, offers, dining, location    | Best-rate promise, reviews, cancellation, amenities   |
| Dentist      | Book appointment or call         | Insurance, financing, service detail    | Reviews, credentials, emergency availability, privacy |
| Beauty Salon | Book stylist/service or check in | View prices, lookbook, products         | Stylist expertise, pricing, gallery, reviews          |
| Restaurant   | Reserve or order                 | View menu, catering, events, directions | Hours, menu, dietary info, reviews                    |
| Bar          | Reserve, queue info, events      | View menu, private events, gift cards   | Awards, policies, hours, atmosphere                   |
| Shop         | Add to cart or buy               | Learn more, compare, find in store      | Reviews, returns, shipping, specs                     |

## Measurement Events

- Hotel: `rate_check`, `room_view`, `offer_click`, `booking_start`, `booking_complete`, `map_open`, `call_click`
- Dentist: `phone_click`, `emergency_click`, `book_start`, `appointment_submit`, `insurance_click`, `financing_click`
- Beauty Salon: `stylist_view`, `booking_start`, `checkin_start`, `price_list_open`, `lookbook_open`, `product_add_to_cart`
- Restaurant: `menu_view`, `reserve_start`, `reserve_submit`, `order_type_select`, `catering_start`, `directions_click`
- Bar: `reserve_start`, `queue_policy_view`, `event_click`, `group_booking_start`, `gift_voucher_click`, `directions_click`
- Shop: `view_item`, `select_item`, `add_to_cart`, `begin_checkout`, `purchase`, `search`, `filter_use`

## Handoff Rules

- Third-party booking, order, reservation, or checkout handoffs must preserve context and campaign parameters where possible.
- If a third-party widget loads slowly, show an accessible fallback CTA such as phone, email, or inquiry form.
- Never block the primary CTA behind animation, carousel interaction, or a cookie prompt.
