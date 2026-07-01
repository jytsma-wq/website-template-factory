import { getTemplateById, templateIds, type TemplateId } from "@website-template-factory/content";
import {
  RestaurantFineDiningTemplate,
  getRestaurantFineDiningSeo,
  isRestaurantFineDiningSlug,
  restaurantFineDiningTemplateConfig
} from "@website-template-factory/template-restaurant";
import { Badge, Container, createSeoMetadata } from "@website-template-factory/ui";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageParams = {
  templateId: string;
  slug?: string[];
};

type PageProps = {
  params: Promise<PageParams>;
};

function isTemplateId(id: string): id is TemplateId {
  return (templateIds as readonly string[]).includes(id);
}

function getSlug(parts?: string[]) {
  return parts?.join("/") ?? "";
}

export function generateStaticParams() {
  return [
    ...templateIds.map((templateId) => ({ templateId, slug: [] })),
    ...restaurantFineDiningTemplateConfig.pageSlugs
      .filter((slug) => slug !== "")
      .map((slug) => ({
        templateId: restaurantFineDiningTemplateConfig.id,
        slug: [slug]
      }))
  ];
}

export async function generateMetadata({ params }: PageProps) {
  const { templateId, slug } = await params;

  if (templateId === restaurantFineDiningTemplateConfig.id) {
    const joinedSlug = getSlug(slug);
    if (!isRestaurantFineDiningSlug(joinedSlug)) {
      return createSeoMetadata({
        title: "Restaurant page not found",
        description: "Missing route for the restaurant pilot template.",
        noIndex: true
      });
    }

    return createSeoMetadata(getRestaurantFineDiningSeo(joinedSlug));
  }

  if (!isTemplateId(templateId)) {
    return createSeoMetadata({
      title: "Template not found",
      description: "Missing template route.",
      noIndex: true
    });
  }

  const template = getTemplateById(templateId);
  return createSeoMetadata({
    title: `${template.name} | Placeholder Preview`,
    description: `${template.name} is planned but not implemented yet.`,
    canonicalPath: `/templates/${template.id}`,
    noIndex: true
  });
}

export default async function TemplateRoute({ params }: PageProps) {
  const { templateId, slug } = await params;

  if (!isTemplateId(templateId)) {
    notFound();
  }

  if (templateId !== restaurantFineDiningTemplateConfig.id) {
    if (slug && slug.length > 0) {
      notFound();
    }

    return <TemplatePlaceholder templateId={templateId} />;
  }

  const joinedSlug = getSlug(slug);
  if (!isRestaurantFineDiningSlug(joinedSlug)) {
    notFound();
  }

  return (
    <RestaurantFineDiningTemplate
      slug={joinedSlug}
      basePath={restaurantFineDiningTemplateConfig.defaultBasePath}
      heroImageSrc={restaurantFineDiningTemplateConfig.defaultHeroImage}
    />
  );
}

function TemplatePlaceholder({ templateId }: { templateId: TemplateId }) {
  const template = getTemplateById(templateId);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Container className="py-16">
        <Link className="text-sm font-semibold text-sky-300" href="/">
          Back to showcase
        </Link>
        <div className="mt-16 max-w-3xl">
          <Badge className="border-slate-700 bg-slate-900 text-slate-300">
            {template.status.replace("-", " ")}
          </Badge>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">{template.name}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">{template.positioning}</p>
          <dl className="mt-8 grid gap-4 border border-slate-700 p-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-400">Primary CTA</dt>
              <dd className="mt-1 font-semibold">{template.primaryCta}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Visual mood</dt>
              <dd className="mt-1 font-semibold">{template.visualMood}</dd>
            </div>
          </dl>
          <p className="mt-8 text-sm leading-6 text-slate-400">
            This placeholder keeps the preview link valid while making it clear that the real
            template route has not been built yet.
          </p>
        </div>
      </Container>
    </main>
  );
}
