# Optional Sanity Studio

This folder is an example Studio setup for projects that want CMS editing.

It is intentionally not part of the default build pipeline. The factory must run with static content
when Sanity credentials are missing.

To enable Studio in a client project:

1. Install `sanity` in this workspace or in the client project.
2. Copy `sanity.config.example.ts` to `sanity.config.ts`.
3. Set `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET`.
4. Register `schemaTypes` from `@website-template-factory/cms-sanity/schemas`.
5. Keep `apps/showcase` and all template builds independent from Studio credentials.

Static content remains the default source for previews and generated template packages.
