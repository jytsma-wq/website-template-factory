# Codex Browser Preview Control Protocol

## Purpose

Codex must not rely only on code, linting, type checking, or build output.

For this website template project, visual quality is part of the product. Therefore Codex must use its browser preview after every meaningful UI, layout, styling, routing, form, navigation, or content change to control whether the website actually works and looks correct.

This file is mandatory project guidance.

## Absolute rule

```txt
No browser preview check = no phase complete.
No visual control = no next task.
No green checks = no next phase.
```

Codex must inspect the result in the browser before marking any UI-related task as done.

## When Codex must use browser preview

Codex must open and inspect the browser preview after changes to:

- pages
- layouts
- routes
- navigation
- headers
- footers
- forms
- buttons
- CTA sections
- cards
- galleries
- product grids
- room/service/menu/treatment pages
- detail pages
- theme tokens
- colors
- typography
- spacing
- responsive behavior
- animations
- mobile navigation
- SEO-visible page structure
- showcase links
- template preview links

Codex must also use browser preview after every batch, every QA fix, every refactor that touches UI code, and before the final release audit is considered complete.

## Browser preview procedure

After making changes, Codex must:

1. Start the development server if needed.

   ```bash
   pnpm dev
   ```

   If the project uses a specific app command, use the correct command, for example:

   ```bash
   pnpm --filter showcase dev
   ```

2. Open the browser preview.

3. Visit the changed route or template.

4. Verify the page visually.

5. Test navigation and primary CTAs.

6. Test forms where present.

7. Check mobile and desktop behavior.

8. Log findings in the relevant QA file or in:

   ```txt
   docs/qa/codex-execution-log.md
   ```

9. Fix issues found during browser preview.

10. Run verification commands again.

## Required viewport checks

Codex must check every changed template or page at these viewport widths:

```txt
375px mobile
768px tablet
1024px laptop
1440px desktop
```

If browser preview does not allow exact viewport sizes, Codex must use the closest available mobile, tablet, and desktop preview sizes.

## Required visual checks

For every changed page, Codex must verify:

- the page loads without runtime errors
- there are no hydration errors
- there are no broken routes
- there are no obvious layout shifts
- there are no overlapping elements
- there is no horizontal overflow on mobile
- typography is readable
- spacing looks intentional
- CTA buttons are visible and clear
- images have correct aspect ratios
- cards align correctly
- sections have enough breathing room
- header/navigation works
- mobile navigation opens and closes
- footer is complete
- forms are usable
- hover/focus states are visible
- the page looks commercially polished
- the template still matches its intended category and visual mood

## Required functional checks in browser preview

Codex must manually verify in browser preview:

### Navigation

- desktop navigation links work
- mobile navigation links work
- logo/home link works
- active or hover states are not broken
- sticky header behavior is acceptable if present

### Forms

For booking, reservation, appointment, contact, newsletter, or checkout-preview forms:

- required fields show validation
- invalid input shows useful feedback
- successful submission state or placeholder behavior works
- labels are connected to inputs
- keyboard navigation works
- focus states are visible

### Galleries and interactive sections

- images render correctly
- gallery layout does not break
- accordions open and close
- tabs or filters work if present
- animations do not block interaction
- reduced motion behavior is respected if implemented

### Template links

From the showcase app:

- every completed template card links to the correct preview
- every preview route loads
- category filters work
- no completed template points to a placeholder route

## Browser preview checks per phase

### After design tokens

Codex must preview theme examples and verify:

- colors apply correctly
- typography tokens apply correctly
- spacing is not broken
- all theme presets can be selected or previewed if the showcase supports it

### After shared UI components

Codex must preview component examples and verify:

- buttons render correctly
- cards render correctly
- forms render correctly
- header and mobile navigation work
- footer renders correctly
- gallery/grid components do not break responsively

### After each template

Codex must preview:

- homepage
- every required page
- one detail page
- booking/reservation/appointment/contact page
- FAQ page
- 404 page
- showcase link to that template

### After each batch

Codex must preview:

- all templates in the batch
- the showcase category filter for the batch category
- any shared components changed during the batch
- desktop and mobile versions

### After final release audit

Codex must preview:

- showcase homepage
- all 18 template cards
- all 18 template preview routes
- at least one key page inside every template
- all primary CTA routes
- all form pages

## Required command checks after browser preview

Browser preview does not replace technical checks.

After visual/browser checks, Codex must still run:

```bash
git status
git diff --stat
git diff --check
pnpm install
pnpm run --if-present format
pnpm run lint
pnpm run typecheck
pnpm run --if-present test
pnpm run build
pnpm run --if-present e2e
```

If a command does not exist, Codex must note that clearly in the execution log and continue with the available checks.

## Failure handling

If browser preview reveals a problem, Codex must not continue to the next phase.

Codex must:

1. Describe the issue.
2. Fix the issue.
3. Re-run browser preview.
4. Re-run relevant commands.
5. Update the QA or execution log.
6. Only then continue.

## Execution log format

For every phase, Codex must add an entry to:

```txt
docs/qa/codex-execution-log.md
```

Use this format:

```md
## Phase [LETTER] - [NAME]

Date:
Scope:

### Browser preview checks

Routes checked:

- [route 1]
- [route 2]

Viewports checked:

- 375px
- 768px
- 1024px
- 1440px

Manual checks performed:

- navigation
- mobile navigation
- primary CTA
- forms
- gallery/interactive sections
- responsive layout
- visual polish

Findings:

- [finding 1]
- [finding 2]

Fixes applied:

- [fix 1]
- [fix 2]

### Command verification

- `git diff --check`: pass/fail/not available
- `pnpm run lint`: pass/fail/not available
- `pnpm run typecheck`: pass/fail/not available
- `pnpm run test`: pass/fail/not available
- `pnpm run build`: pass/fail/not available
- `pnpm run e2e`: pass/fail/not available

Status:
Pass / Blocked

Remaining issues:

- [issue, or none]
```

## Definition of done

A phase is done only when all of the following are true:

- code changes are complete
- browser preview was used
- changed routes were visually inspected
- relevant viewports were checked
- navigation was tested
- forms were tested where relevant
- visual issues were fixed
- command checks were run
- QA/execution log was updated
- no Critical or High issue remains

## Final instruction to Codex

Always inspect the website in browser preview after making changes.

Do not claim that a template, batch, refactor, or release is complete without browser preview verification.

This project is judged by visual quality as much as by code correctness.
