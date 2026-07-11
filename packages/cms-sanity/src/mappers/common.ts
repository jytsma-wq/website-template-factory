import {
  createTemplatePath,
  getLocalizedSEO,
  getLocalizedSlug,
  getLocalizedValue,
  type BusinessInfoContent,
  type FAQContent,
  type FormConfigContent,
  type GalleryContent,
  type LocationContent,
  type NavigationContent,
  type PageContent,
  type SEOContent,
  type TestimonialContent
} from "@website-template-factory/content";

import type {
  LocalizedSanityValue,
  SanityFAQDocument,
  SanityFormConfigDocument,
  SanityGalleryDocument,
  SanityNavigationDocument,
  SanityPageDocument,
  SanitySEODocument,
  SanitySiteSettingsDocument,
  SanitySlug,
  SanityTestimonialDocument
} from "../types";

export type SanityMapperOptions = {
  locale: string;
  fallbackLocale?: string;
  basePath?: string;
};

type SlugLike = string | SanitySlug;

function localizedRecord<T>(
  value: LocalizedSanityValue<T> | undefined
): Record<string, T | undefined> | undefined {
  if (!value) {
    return undefined;
  }

  if (!Array.isArray(value)) {
    return value as Record<string, T | undefined>;
  }

  return Object.fromEntries(value.map((item) => [item.locale, item.value])) as Record<
    string,
    T | undefined
  >;
}

function localizedString(
  value: LocalizedSanityValue<string> | undefined,
  options: SanityMapperOptions
) {
  return getLocalizedValue<string>(localizedRecord(value), options) ?? "";
}

function isSanitySlug(value: unknown): value is SanitySlug {
  return typeof value === "object" && value !== null && !Array.isArray(value) && "current" in value;
}

function localizedSlug(
  value: SanitySlug | LocalizedSanityValue<SlugLike> | undefined,
  options: SanityMapperOptions
) {
  if (!value) {
    return "";
  }

  if (isSanitySlug(value)) {
    return getLocalizedSlug(value, options);
  }

  return getLocalizedSlug(localizedRecord(value), options);
}

function createHref(basePath: string | undefined, slug: string) {
  if (!basePath) {
    return slug;
  }

  return createTemplatePath(basePath, slug);
}

export function mapSanityBusinessInfo(
  doc: SanitySiteSettingsDocument | null | undefined,
  options: SanityMapperOptions
): BusinessInfoContent | null {
  if (!doc) {
    return null;
  }

  const business: BusinessInfoContent = {
    name: localizedString(doc.businessName, options),
    tagline: localizedString(doc.tagline, options),
    description: localizedString(doc.description, options),
    phone: doc.phone ?? "",
    email: doc.email ?? "",
    address: localizedString(doc.address, options),
    hours: (doc.hours ?? [])
      .map((hour) => localizedString(hour, options))
      .filter((hour) => hour.length > 0)
  };

  if (doc.emergencyPhone) {
    return {
      ...business,
      emergencyPhone: doc.emergencyPhone
    };
  }

  return business;
}

export function mapSanityNavigation(
  doc: SanityNavigationDocument | null | undefined,
  options: SanityMapperOptions
): readonly NavigationContent[] {
  return (doc?.items ?? []).map((item) => {
    const slug = localizedSlug(item.slug, options);

    return {
      label: localizedString(item.label, options),
      slug,
      href: createHref(options.basePath, slug)
    };
  });
}

export function mapSanitySEO(
  doc: SanitySEODocument | SanityPageDocument | null | undefined,
  options: SanityMapperOptions
): SEOContent | null {
  const seo = getLocalizedSEO(localizedRecord(doc?.seo), options);

  if (!seo) {
    return null;
  }

  return {
    ...seo,
    locale: options.locale
  };
}

export function mapSanityPage(doc: SanityPageDocument, options: SanityMapperOptions): PageContent {
  const slug = localizedSlug(doc.slug, options);
  const title = localizedString(doc.title, options);
  const intro = localizedString(doc.intro, options);
  const mappedSEO =
    mapSanitySEO(doc, options) ??
    ({
      title,
      description: intro,
      canonicalPath: createHref(options.basePath, slug),
      locale: options.locale
    } satisfies SEOContent);
  const seo = options.basePath
    ? {
        ...mappedSEO,
        canonicalPath: createTemplatePath(options.basePath, slug)
      }
    : mappedSEO;

  return {
    slug,
    title,
    navLabel: localizedString(doc.navLabel, options) || title,
    intro,
    seo
  };
}

export function mapSanityPages(
  docs: readonly SanityPageDocument[] | null | undefined,
  options: SanityMapperOptions
): readonly PageContent[] {
  return (docs ?? []).map((doc) => mapSanityPage(doc, options));
}

export function mapSanityGallery(
  docs: readonly SanityGalleryDocument[] | null | undefined,
  options: SanityMapperOptions
): readonly GalleryContent[] {
  return (docs ?? []).map((doc) => {
    const item: GalleryContent = {
      title: localizedString(doc.title, options),
      alt: localizedString(doc.alt ?? doc.image?.alt, options)
    };

    if (doc.tone) {
      item.tone = doc.tone;
    }

    if (doc.image?.url) {
      item.src = doc.image.url;
    }

    return item;
  });
}

export function mapSanityTestimonials(
  docs: readonly SanityTestimonialDocument[] | null | undefined,
  options: SanityMapperOptions
): readonly TestimonialContent[] {
  return (docs ?? []).map((doc) => {
    const testimonial: TestimonialContent = {
      quote: localizedString(doc.quote, options),
      author: doc.author ?? "",
      context: localizedString(doc.context, options)
    };

    if (doc.rating !== undefined) {
      testimonial.rating = doc.rating;
    }

    return testimonial;
  });
}

export function mapSanityFAQ(
  docs: readonly SanityFAQDocument[] | null | undefined,
  options: SanityMapperOptions
): readonly FAQContent[] {
  return (docs ?? []).map((doc) => {
    const faq: FAQContent = {
      question: localizedString(doc.question, options),
      answer: localizedString(doc.answer, options)
    };

    if (doc.category) {
      faq.category = doc.category;
    }

    return faq;
  });
}

export function mapSanityForms(
  docs: readonly SanityFormConfigDocument[] | null | undefined,
  options: SanityMapperOptions
): readonly FormConfigContent[] {
  return (docs ?? []).map((doc) => {
    const form: FormConfigContent = {
      id: doc.id ?? "form",
      title: localizedString(doc.title, options),
      description: localizedString(doc.description, options),
      successMessage: localizedString(doc.successMessage, options),
      fields: doc.fields ?? []
    };

    const submitLabel = localizedString(doc.submitLabel, options);

    if (submitLabel) {
      return {
        ...form,
        submitLabel
      };
    }

    return form;
  });
}

export function mapSanityLocation(
  doc: SanitySiteSettingsDocument | null | undefined,
  options: SanityMapperOptions
): readonly LocationContent[] {
  const business = mapSanityBusinessInfo(doc, options);

  if (!business) {
    return [];
  }

  return [
    {
      name: business.name,
      address: business.address,
      phone: business.phone,
      email: business.email,
      notes: business.hours
    }
  ];
}
