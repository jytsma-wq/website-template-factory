"use client";

import type { TemplateCategorySlug } from "@website-template-factory/content";
import { templateCategories, templateRegistry } from "@website-template-factory/content";
import Link from "next/link";
import { useMemo, useState } from "react";

const categoryOptions = [{ slug: "all", label: "All" }, ...templateCategories] as const;

function getStatusClass(status: string) {
  if (status === "complete") {
    return "border-emerald-200 bg-emerald-50 text-emerald-800";
  }

  if (status === "in-progress") {
    return "border-amber-200 bg-amber-50 text-amber-800";
  }

  return "border-slate-200 bg-slate-50 text-slate-600";
}

export function TemplateExplorer() {
  const [activeCategory, setActiveCategory] = useState<TemplateCategorySlug | "all">("all");

  const visibleTemplates = useMemo(
    () =>
      activeCategory === "all"
        ? templateRegistry
        : templateRegistry.filter((template) => template.category === activeCategory),
    [activeCategory]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="list" aria-label="Template category filters">
        {categoryOptions.map((category) => {
          const active = activeCategory === category.slug;

          return (
            <button
              key={category.slug}
              type="button"
              className={[
                "min-h-10 border px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-700",
                active
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-300 bg-white text-slate-700"
              ].join(" ")}
              aria-pressed={active}
              onClick={() => setActiveCategory(category.slug)}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleTemplates.map((template) => (
          <article key={template.id} className="border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                  {template.category.replace("-", " ")}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
                  {template.name}
                </h3>
              </div>
              <span
                className={[
                  "border px-2 py-1 text-xs font-semibold uppercase tracking-wide",
                  getStatusClass(template.status)
                ].join(" ")}
              >
                {template.status.replace("-", " ")}
              </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">{template.positioning}</p>
            <dl className="mt-5 grid gap-3 text-sm">
              <div>
                <dt className="font-semibold text-slate-950">Mood</dt>
                <dd className="mt-1 text-slate-600">{template.visualMood}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-950">CTA</dt>
                <dd className="mt-1 text-slate-600">
                  {template.primaryCta} / {template.secondaryCta}
                </dd>
              </div>
            </dl>

            <Link
              href={template.previewHref}
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center border border-slate-950 px-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-950 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-700"
            >
              {template.status === "complete" ? "Open preview" : "View placeholder"}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
