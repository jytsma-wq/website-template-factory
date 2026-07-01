# Deployment Guide

Date: 2026-07-02

## Build

```bash
pnpm install
pnpm build
```

The showcase app is a standard Next.js App Router app.

## Preview Production Build

```bash
pnpm --filter @website-template-factory/showcase exec next start -p 3004
```

Then open `http://localhost:3004`.

## Deploy Targets

Suitable targets:

- Vercel
- Netlify with Next.js support
- Render
- Node hosting that supports Next.js
- Static-like preview where generated routes are served by the Next.js build output

## Environment Variables

No environment variables are required for static content.

Sanity variables are optional and must only be used when the optional CMS source is enabled:

- `SANITY_PROJECT_ID`
- `SANITY_DATASET`
- `SANITY_API_VERSION`
- `SANITY_READ_TOKEN`
- `SANITY_STUDIO_PROJECT_ID`
- `SANITY_STUDIO_DATASET`

Do not commit real `.env` files or secrets.

## SEO Files

Client sites should generate their own `robots.txt` and `sitemap.xml` from the final domain and enabled routes. The showcase documents this requirement but does not force a client-site sitemap strategy.

## Pre-Deploy Checklist

- `pnpm lint` passes.
- `pnpm typecheck` passes.
- `pnpm test` passes.
- `pnpm build` passes.
- Browser checks pass at 375px, 768px, 1024px and 1440px.
- No Critical or High accessibility, SEO, content, performance or visual issues remain.
- No real secrets are committed.
