import { plannedTemplateCount, templateRegistry } from "@website-template-factory/content";
import { templateThemeIds, themePresets, tokens } from "@website-template-factory/tokens";
import {
  Badge,
  Button,
  Card,
  Container,
  FAQAccordion,
  ReservationForm,
  Section
} from "@website-template-factory/ui";
import Link from "next/link";

import { TemplateExplorer } from "../components/template-explorer";

const qualityGates = ["Original", "Responsive", "Accessible", "Fast", "SEO-ready", "Customizable"];
const completedTemplateCount = templateRegistry.filter(
  (template) => template.status === "complete"
).length;

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <header className="border-b border-slate-200 bg-white">
        <Container className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="text-sm font-semibold tracking-tight text-slate-950">
            Website Template Factory
          </Link>
          <nav aria-label="Showcase navigation" className="flex flex-wrap gap-2 text-sm">
            <a className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100" href="#surface">
              Surface
            </a>
            <a
              className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100"
              href="#categories"
            >
              Templates
            </a>
            <a className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100" href="#quality">
              Quality gates
            </a>
            <a
              className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100"
              href="#design-system"
            >
              Design system
            </a>
          </nav>
        </Container>
      </header>

      <main id="main">
        <section className="bg-slate-950 text-white">
          <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-sky-300">
                Premium template production system
              </p>
              <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Build 18 distinct commercial templates without making them feel mass-produced.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                The factory is organized around shared tokens, reusable UI, typed content, and
                strict QA gates for hotel, dentist, beauty, restaurant, bar, and shop templates.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href="#categories"
                  variant="secondary"
                  className="border-white bg-white text-slate-950 hover:bg-slate-100"
                >
                  Review template matrix
                </Button>
                <Button
                  href="/templates/restaurant-01-fine-dining"
                  variant="secondary"
                  className="border-slate-600 bg-transparent text-white hover:bg-slate-900"
                >
                  Open pilot template
                </Button>
              </div>
            </div>

            <div
              id="surface"
              className="border border-slate-700 bg-slate-900/80 p-5 shadow-2xl shadow-black/30"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                Current implementation surface
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden border border-slate-700 bg-slate-700 text-sm">
                <div className="bg-slate-900 p-4">
                  <dt className="text-slate-400">Total templates</dt>
                  <dd className="mt-1 text-3xl font-bold">{plannedTemplateCount}</dd>
                </div>
                <div className="bg-slate-900 p-4">
                  <dt className="text-slate-400">Theme presets</dt>
                  <dd className="mt-1 text-3xl font-bold">{templateThemeIds.length}</dd>
                </div>
                <div className="bg-slate-900 p-4">
                  <dt className="text-slate-400">Completed templates</dt>
                  <dd className="mt-1 text-3xl font-bold">{completedTemplateCount}</dd>
                </div>
                <div className="bg-slate-900 p-4">
                  <dt className="text-slate-400">Template previews</dt>
                  <dd className="mt-1 text-3xl font-bold">{plannedTemplateCount}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                All 18 templates are complete across Hotel, Dentist, Beauty Salon, Restaurant, Bar,
                and Shop. Static typed content is the default source; Sanity is optional.
              </p>
            </div>
          </Container>
        </section>

        <section id="categories" className="bg-slate-50 py-14 sm:py-16">
          <Container>
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
                  Template inventory
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                  Six industries, three directions each
                </h2>
                <p className="mt-3 max-w-2xl text-slate-600">
                  Filter the full matrix by category. Every card opens a completed preview backed by
                  typed static content, localization-ready structure, and honest demo flows without
                  live booking, payment, checkout, CRM, or email delivery backends.
                </p>
              </div>
              <div className="border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
                Token seed:{" "}
                <span className="font-semibold text-slate-950">{tokens.colors.primary}</span>
              </div>
            </div>

            <div className="mt-8">
              <TemplateExplorer />
            </div>
          </Container>
        </section>

        <section id="quality" className="bg-white py-14 sm:py-16">
          <Container>
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
                  Acceptance bar
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                  Every template must earn its place in the showcase.
                </h2>
                <p className="mt-3 text-slate-600">
                  The next implementation phases should keep the bar measurable: category-specific
                  design, accessible conversion flows, responsive layouts, and commercially usable
                  original content.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {qualityGates.map((gate) => (
                  <div key={gate} className="border border-slate-200 bg-slate-50 px-4 py-3">
                    <p className="text-sm font-semibold text-slate-950">{gate}</p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <Section id="design-system" bleed="muted" className="text-slate-950">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
                  Design-system preview
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">
                  Foundation pieces are ready for real templates.
                </h2>
                <p className="mt-3 text-slate-600">
                  Shared UI covers buttons, cards, sections, headers, mobile navigation, galleries,
                  FAQ, forms, location blocks, CTAs, and SEO helpers. Tokens expose all 18 theme
                  presets.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Badge>Tokenized</Badge>
                  <Badge>Keyboard-ready</Badge>
                  <Badge>Form validation</Badge>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="rounded-none shadow-none">
                  <h3 className="text-lg font-semibold">Component sample</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Buttons, badges, cards, accordions, and forms can be themed per template.
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <Button href="/templates/restaurant-01-fine-dining" className="rounded-none">
                      Open pilot
                    </Button>
                    <Button href="#categories" variant="secondary" className="rounded-none">
                      Matrix
                    </Button>
                  </div>
                </Card>
                <Card className="rounded-none shadow-none">
                  <FAQAccordion
                    items={[
                      {
                        question: "Is Sanity required?",
                        answer:
                          "No. Static typed content is the default source; Sanity remains an optional adapter."
                      },
                      {
                        question: "Are tokens complete?",
                        answer: "All 18 template IDs have typed theme presets."
                      }
                    ]}
                  />
                </Card>
                <Card className="rounded-none shadow-none md:col-span-2">
                  <ReservationForm
                    title="Demo reservation form"
                    description="Shared form validation preview for future booking, appointment, and reservation flows."
                    submitLabel="Request reservation"
                    successMessage="Reservation request received. This is a local demo state."
                    emptySelectLabel="Select an option"
                    validationMessages={{
                      required: "{field} is required.",
                      email: "Enter a valid email address.",
                      numberMin: "{field} must be at least {min}."
                    }}
                    fields={[
                      { name: "name", label: "Name", type: "text", required: true },
                      { name: "email", label: "Email", type: "email", required: true },
                      { name: "date", label: "Date", type: "date", required: true }
                    ]}
                  />
                </Card>
              </div>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {templateThemeIds.map((themeId) => {
                const theme = themePresets[themeId];

                return (
                  <div key={themeId} className="border border-slate-200 bg-white p-4">
                    <div className="flex gap-2" aria-hidden="true">
                      <span
                        className="h-8 w-8 border"
                        style={{ backgroundColor: theme.colors.background }}
                      />
                      <span
                        className="h-8 w-8 border"
                        style={{ backgroundColor: theme.colors.surface }}
                      />
                      <span
                        className="h-8 w-8 border"
                        style={{ backgroundColor: theme.colors.accent }}
                      />
                      <span
                        className="h-8 w-8 border"
                        style={{ backgroundColor: theme.colors.button }}
                      />
                    </div>
                    <p className="mt-3 text-sm font-semibold">{theme.name}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {theme.spacing.mood} / {theme.motion.mood}
                    </p>
                  </div>
                );
              })}
            </div>
          </Container>
        </Section>
      </main>
    </>
  );
}
