import { mergeTranslationLayers, type SiteLanguageConfig, type TranslationLayer } from "../index";

export const batumiBarLanguageConfig = {
  defaultLocale: "en",
  fallbackLocale: "en",
  enabledLocales: ["en", "ka", "ru", "tr"]
} satisfies SiteLanguageConfig;

export const rtlClientLanguageConfig = {
  defaultLocale: "he",
  fallbackLocale: "en",
  enabledLocales: ["he", "en", "ar"]
} satisfies SiteLanguageConfig;

export const batumiBarClientOverrides = {
  hero: {
    title: "Harbor-view cocktails for calm evenings in Batumi",
    subtitle: "Client-specific positioning belongs in the client site, not the base pack."
  },
  common: {
    actions: {
      bookNow: "Reserve harbor table"
    }
  },
  seo: {
    title: "Batumi Harbor Bar",
    description: "Cocktail bar website copy customized for a specific Batumi client."
  },
  contact: {
    phone: "+995 000 000 000",
    openingHours: ["Mon-Thu 17:00-01:00", "Fri-Sat 17:00-02:00"]
  },
  forms: {
    messages: {
      success: "Thanks. The team will confirm your table request soon."
    }
  },
  faq: [
    {
      question: "Can we request a terrace table?",
      answer: "Yes, add the request to the reservation note. Availability is confirmed manually."
    }
  ],
  bar: {
    labels: {
      signatureDrinks: "Harbor signatures"
    }
  }
} satisfies TranslationLayer;

export const batumiBarTranslations = mergeTranslationLayers({
  locale: "ka",
  fallbackLocale: batumiBarLanguageConfig.fallbackLocale,
  industry: "bar",
  clientOverrides: batumiBarClientOverrides
});
