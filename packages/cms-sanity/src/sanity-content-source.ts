import type {
  ContentSource,
  ContentSourceContext,
  SiteConfigContent
} from "@website-template-factory/content";

import { mapSanityDrinks, mapSanityBarEvents } from "./mappers/bar";
import {
  mapSanityBeautyPractitioners,
  mapSanityBeautyServices,
  mapSanityBeautyTreatments
} from "./mappers/beauty";
import {
  mapSanityBusinessInfo,
  mapSanityFAQ,
  mapSanityForms,
  mapSanityGallery,
  mapSanityLocation,
  mapSanityNavigation,
  mapSanityPages,
  mapSanityTestimonials,
  type SanityMapperOptions
} from "./mappers/common";
import {
  mapSanityDentistPractitioners,
  mapSanityDentistServices,
  mapSanityDentistTreatments
} from "./mappers/dentist";
import { mapSanityHotelOffers, mapSanityRooms } from "./mappers/hotel";
import { mapSanityMenuSections, mapSanityRestaurantEvents } from "./mappers/restaurant";
import { mapSanityCollections, mapSanityProducts } from "./mappers/shop";
import { barContentByTemplateQuery } from "./queries/bar";
import { beautyContentByTemplateQuery } from "./queries/beauty";
import {
  faqByTemplateQuery,
  formsByTemplateQuery,
  galleryByTemplateQuery,
  navigationByTemplateQuery,
  pagesByTemplateQuery,
  siteSettingsByTemplateQuery,
  testimonialsByTemplateQuery
} from "./queries/common";
import { dentistContentByTemplateQuery } from "./queries/dentist";
import { hotelContentByTemplateQuery } from "./queries/hotel";
import { restaurantContentByTemplateQuery } from "./queries/restaurant";
import { shopContentByTemplateQuery } from "./queries/shop";
import type {
  SanityBarDocument,
  SanityBeautyDocument,
  SanityDentistDocument,
  SanityFAQDocument,
  SanityFormConfigDocument,
  SanityGalleryDocument,
  SanityHotelDocument,
  SanityNavigationDocument,
  SanityPageDocument,
  SanityRestaurantDocument,
  SanityShopDocument,
  SanitySiteSettingsDocument,
  SanityTestimonialDocument
} from "./types";

export type SanityFetchClient = {
  fetch: <T>(query: string, params?: Record<string, unknown>) => Promise<T>;
};

export type SanityContentSourceOptions = {
  templateId?: string;
  defaultLocale?: string;
  fallbackLocale?: string;
  basePath?: string;
};

const fallbackSiteConfig = {
  contentSource: "sanity" as const,
  defaultLocale: "en",
  fallbackLocale: "en",
  enabledLocales: ["en"],
  directions: {
    en: "ltr" as const
  }
} satisfies SiteConfigContent;

function templateIdFor(
  context: ContentSourceContext | undefined,
  options: SanityContentSourceOptions
) {
  return context?.templateId ?? options.templateId ?? "restaurant-01-fine-dining";
}

function paramsFor(context: ContentSourceContext | undefined, options: SanityContentSourceOptions) {
  return {
    templateId: templateIdFor(context, options),
    slug: context?.slug ?? ""
  };
}

function mapperOptionsFor(
  context: ContentSourceContext | undefined,
  options: SanityContentSourceOptions
): SanityMapperOptions {
  const mapperOptions: SanityMapperOptions = {
    locale: context?.locale ?? options.defaultLocale ?? "en",
    fallbackLocale: options.fallbackLocale ?? "en"
  };

  const basePath = context?.basePath ?? options.basePath;

  if (basePath) {
    mapperOptions.basePath = basePath;
  }

  return mapperOptions;
}

export function createSanityContentSource(
  client: SanityFetchClient,
  options: SanityContentSourceOptions = {}
): ContentSource {
  async function fetchSite(context?: ContentSourceContext) {
    return client.fetch<SanitySiteSettingsDocument | null>(
      siteSettingsByTemplateQuery,
      paramsFor(context, options)
    );
  }

  async function fetchRestaurant(context?: ContentSourceContext) {
    return client.fetch<SanityRestaurantDocument | null>(
      restaurantContentByTemplateQuery,
      paramsFor(context, options)
    );
  }

  async function fetchHotel(context?: ContentSourceContext) {
    return client.fetch<SanityHotelDocument | null>(
      hotelContentByTemplateQuery,
      paramsFor(context, options)
    );
  }

  async function fetchBeauty(context?: ContentSourceContext) {
    return client.fetch<SanityBeautyDocument | null>(
      beautyContentByTemplateQuery,
      paramsFor(context, options)
    );
  }

  async function fetchDentist(context?: ContentSourceContext) {
    return client.fetch<SanityDentistDocument | null>(
      dentistContentByTemplateQuery,
      paramsFor(context, options)
    );
  }

  async function fetchBar(context?: ContentSourceContext) {
    return client.fetch<SanityBarDocument | null>(
      barContentByTemplateQuery,
      paramsFor(context, options)
    );
  }

  async function fetchShop(context?: ContentSourceContext) {
    return client.fetch<SanityShopDocument | null>(
      shopContentByTemplateQuery,
      paramsFor(context, options)
    );
  }

  async function getMappedPages(context?: ContentSourceContext) {
    const pages = await client.fetch<readonly SanityPageDocument[]>(
      pagesByTemplateQuery,
      paramsFor(context, options)
    );

    return mapSanityPages(pages, mapperOptionsFor(context, options));
  }

  async function getMappedBusinessInfo(context?: ContentSourceContext) {
    return mapSanityBusinessInfo(await fetchSite(context), mapperOptionsFor(context, options));
  }

  async function getMappedRooms(context?: ContentSourceContext) {
    return mapSanityRooms(await fetchHotel(context));
  }

  async function getMappedTreatments(context?: ContentSourceContext) {
    const templateId = templateIdFor(context, options);

    if (templateId.startsWith("dentist")) {
      return mapSanityDentistTreatments(await fetchDentist(context));
    }

    return mapSanityBeautyTreatments(await fetchBeauty(context));
  }

  async function getMappedServices(context?: ContentSourceContext) {
    const templateId = templateIdFor(context, options);

    if (templateId.startsWith("dentist")) {
      return mapSanityDentistServices(await fetchDentist(context));
    }

    return mapSanityBeautyServices(await fetchBeauty(context));
  }

  async function getMappedMenuSections(context?: ContentSourceContext) {
    return mapSanityMenuSections(await fetchRestaurant(context));
  }

  async function getMappedProducts(context?: ContentSourceContext) {
    const templateId = templateIdFor(context, options);

    if (templateId.startsWith("bar")) {
      return mapSanityDrinks(await fetchBar(context));
    }

    return mapSanityProducts(await fetchShop(context));
  }

  return {
    kind: "sanity",
    async getSiteConfig(context) {
      const site = await fetchSite(context);

      if (!site) {
        return fallbackSiteConfig;
      }

      return {
        contentSource: "sanity",
        defaultLocale: site.defaultLocale ?? fallbackSiteConfig.defaultLocale,
        fallbackLocale: site.fallbackLocale ?? fallbackSiteConfig.fallbackLocale,
        enabledLocales: site.enabledLocales ?? fallbackSiteConfig.enabledLocales,
        directions: site.directions ?? fallbackSiteConfig.directions
      };
    },
    async getBusinessInfo(context) {
      return getMappedBusinessInfo(context);
    },
    async getNavigation(context) {
      const navigation = await client.fetch<SanityNavigationDocument | null>(
        navigationByTemplateQuery,
        paramsFor(context, options)
      );

      return mapSanityNavigation(navigation, mapperOptionsFor(context, options));
    },
    async getSEO(context) {
      const pages = await getMappedPages(context);
      const slug = context?.slug ?? "";

      return pages.find((page) => page.slug === slug)?.seo ?? null;
    },
    async getPages(context) {
      return getMappedPages(context);
    },
    async getPage(context) {
      const pages = await getMappedPages(context);
      const slug = context?.slug ?? "";

      return pages.find((page) => page.slug === slug) ?? null;
    },
    async getGallery(context) {
      const gallery = await client.fetch<readonly SanityGalleryDocument[]>(
        galleryByTemplateQuery,
        paramsFor(context, options)
      );

      return mapSanityGallery(gallery, mapperOptionsFor(context, options));
    },
    async getTestimonials(context) {
      const testimonials = await client.fetch<readonly SanityTestimonialDocument[]>(
        testimonialsByTemplateQuery,
        paramsFor(context, options)
      );

      return mapSanityTestimonials(testimonials, mapperOptionsFor(context, options));
    },
    async getFAQ(context) {
      const faq = await client.fetch<readonly SanityFAQDocument[]>(
        faqByTemplateQuery,
        paramsFor(context, options)
      );

      return mapSanityFAQ(faq, mapperOptionsFor(context, options));
    },
    async getLocations(context) {
      return mapSanityLocation(await fetchSite(context), mapperOptionsFor(context, options));
    },
    async getOpeningHours(context) {
      const business = await getMappedBusinessInfo(context);

      if (!business) {
        return [];
      }

      return [
        {
          label: business.name,
          lines: business.hours
        }
      ];
    },
    async getFormsConfig(context) {
      const forms = await client.fetch<readonly SanityFormConfigDocument[]>(
        formsByTemplateQuery,
        paramsFor(context, options)
      );

      return mapSanityForms(forms, mapperOptionsFor(context, options));
    },
    async getRooms(context) {
      return getMappedRooms(context);
    },
    async getRoomDetail(context) {
      const rooms = await getMappedRooms(context);
      const slug = context?.slug ?? "";

      return rooms.find((room) => room.slug === slug) ?? null;
    },
    async getHotelOffers(context) {
      return mapSanityHotelOffers(await fetchHotel(context));
    },
    async getTreatments(context) {
      return getMappedTreatments(context);
    },
    async getTreatmentDetail(context) {
      const treatments = await getMappedTreatments(context);
      const slug = context?.slug ?? "";

      return treatments.find((treatment) => treatment.slug === slug) ?? null;
    },
    async getPractitioners(context) {
      const templateId = templateIdFor(context, options);

      if (templateId.startsWith("dentist")) {
        return mapSanityDentistPractitioners(await fetchDentist(context));
      }

      return mapSanityBeautyPractitioners(await fetchBeauty(context));
    },
    async getServices(context) {
      return getMappedServices(context);
    },
    async getServiceDetail(context) {
      const services = await getMappedServices(context);
      const slug = context?.slug ?? "";

      return services.find((service) => service.slug === slug) ?? null;
    },
    async getMenuSections(context) {
      return getMappedMenuSections(context);
    },
    async getMenuItems(context) {
      const sections = await getMappedMenuSections(context);

      return sections.flatMap((section) => section.items);
    },
    async getProducts(context) {
      return getMappedProducts(context);
    },
    async getProductDetail(context) {
      const products = await getMappedProducts(context);
      const slug = context?.slug ?? "";

      return products.find((product) => product.slug === slug) ?? null;
    },
    async getCollections(context) {
      return mapSanityCollections(await fetchShop(context));
    },
    async getEvents(context) {
      const templateId = templateIdFor(context, options);

      if (templateId.startsWith("bar")) {
        return mapSanityBarEvents(await fetchBar(context));
      }

      return mapSanityRestaurantEvents(await fetchRestaurant(context));
    }
  };
}
