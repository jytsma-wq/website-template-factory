# Performance Rules

## Targets

- Optimize for Core Web Vitals: LCP, INP, and CLS.
- First viewport must load fast enough to show the primary CTA without waiting on noncritical scripts.
- Avoid layout shift from media, sticky UI, forms, filters, carousels, and third-party widgets.

## Images And Video

- Use optimized formats such as AVIF or WebP where supported.
- Render the LCP image in HTML and prioritize it appropriately.
- Do not lazy-load the hero image.
- Lazy-load below-the-fold galleries, lookbooks, product grids, and venue media.
- Reserve width, height, or aspect ratio for all media.
- Use one hero video maximum per page, with poster fallback and reduced-motion behavior.

## JavaScript

- Keep template interactions lightweight.
- Defer maps, booking vendors, ordering widgets, commerce widgets, chat, reviews, and social embeds until needed.
- Avoid shipping full product-list or ordering app bundles before the user chooses that path.
- Prefer server-rendered or statically generated content for menus, room lists, services, products, and articles.

## CSS And Fonts

- Use Tailwind tokens consistently.
- Limit font families and weights.
- Load fonts with Next.js font handling.
- Avoid decorative font choices that hurt readability in forms, menus, prices, and checkout.

## Third Parties

- Load analytics and advertising tags with consent-aware behavior.
- Keep fallback CTAs available if a third-party booking, order, or checkout widget fails.
- Preserve attribution across vendor handoffs where possible.
- Audit third-party scripts by template type before launch.

## Industry Rules

- Hotel: audit CLS from date pickers and booking bars.
- Dentist: defer maps and before/after galleries; keep phone and booking fast.
- Beauty Salon: aggressively optimize lookbook images and avoid loading shop widgets too early.
- Restaurant: keep menu and order decision fast; delay full ordering bundle until user selects order mode.
- Bar: constrain cinematic media and compress gallery assets.
- Shop: keep PLP filters/search lightweight and optimize every product image.
