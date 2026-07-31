import { describe, expect, it } from "vitest";

import {
  baseTranslationPacks,
  createLocaleRegistry,
  deepMergeTranslations,
  formatCurrencyForLocale,
  formatDateForLocale,
  getBaseTranslations,
  getMissingPhraseKeys,
  getIndustryTranslations,
  getLocaleDirection,
  industryTranslationPacks,
  initialLocaleCodes,
  mergeTranslationLayers,
  validateI18nSetup,
  validateTranslationShape,
  type LocaleConfig,
  type TranslationPack,
  type TranslationLayer
} from "./index";

const initialLocales = ["en", "ka", "ru", "de", "fr", "tr", "ar", "nl", "he", "es"] as const;
const industries = ["bar", "hotel", "dentist", "beauty", "restaurant", "shop"] as const;

function flattenStrings(value: unknown, prefix = ""): Record<string, string> {
  if (typeof value === "string") {
    return { [prefix]: value };
  }

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(value).flatMap(([key, child]) =>
      Object.entries(flattenStrings(child, prefix ? `${prefix}.${key}` : key))
    )
  );
}

function placeholders(value: string): string[] {
  return [...value.matchAll(/\{[^}]+\}/g)].map(([token]) => token).sort();
}

describe("locale registry", () => {
  it.each(initialLocales)("contains %s", (locale) => {
    expect(initialLocaleCodes).toContain(locale);
  });

  it("resolves required text directions", () => {
    expect(getLocaleDirection("ar")).toBe("rtl");
    expect(getLocaleDirection("he")).toBe("rtl");
    expect(getLocaleDirection("nl")).toBe("ltr");
    expect(getLocaleDirection("es")).toBe("ltr");
  });

  it("allows arbitrary future locales through a custom registry", () => {
    const registry = createLocaleRegistry([
      {
        code: "pt-BR",
        label: "Portuguese (Brazil)",
        nativeLabel: "Portugues do Brasil",
        direction: "ltr",
        dateLocale: "pt-BR",
        defaultCurrency: "BRL"
      } satisfies LocaleConfig
    ]);

    expect(registry.isLocaleSupported("pt-BR")).toBe(true);
    expect(registry.getLocaleDirection("pt-BR")).toBe("ltr");
  });
});

describe("base and industry language packs", () => {
  it.each(initialLocales)("has a base pack for %s", (locale) => {
    expect(baseTranslationPacks[locale]).toBeDefined();
    expect(baseTranslationPacks[locale]?.forms.buttons.requestBooking).toBeTruthy();
    expect(baseTranslationPacks[locale]?.seo.pageNotFoundTitle).toBeTruthy();
    expect(baseTranslationPacks[locale]?.legal.professionalReviewRequired).toBeTruthy();
    expect(getMissingPhraseKeys(locale)).toEqual([]);
  });

  it.each(initialLocales.filter((locale) => locale !== "en"))(
    "does not silently reuse English review copy for %s",
    (locale) => {
      expect(baseTranslationPacks[locale].legal.professionalReviewRequired).not.toBe(
        baseTranslationPacks.en.legal.professionalReviewRequired
      );
      expect(baseTranslationPacks[locale].seo.pageNotFoundDescription).not.toBe(
        baseTranslationPacks.en.seo.pageNotFoundDescription
      );
    }
  );

  it.each(initialLocales)("preserves interpolation placeholders for %s", (locale) => {
    const englishStrings = flattenStrings(baseTranslationPacks.en);
    const localizedStrings = flattenStrings(baseTranslationPacks[locale]);

    for (const [path, englishValue] of Object.entries(englishStrings)) {
      expect(placeholders(localizedStrings[path] ?? ""), path).toEqual(placeholders(englishValue));
    }
  });

  it.each(industries)("has industry packs for every initial locale in %s", (industry) => {
    for (const locale of initialLocales) {
      expect(industryTranslationPacks[industry]?.[locale]).toBeDefined();
    }
  });

  it("validates the complete i18n setup", () => {
    expect(validateI18nSetup()).toEqual([]);
  });

  it("detects missing required keys with clear paths", () => {
    const issues = validateTranslationShape({
      label: "test/base/en",
      value: {
        common: {
          navigation: {
            home: "Home"
          }
        }
      } as TranslationLayer,
      requiredPaths: ["common.navigation.home", "common.navigation.contact"]
    });

    expect(issues).toEqual([
      {
        label: "test/base/en",
        path: "common.navigation.contact",
        message: "Missing required translation"
      }
    ]);
  });
});

describe("translation merging", () => {
  it("merges base, industry, template, and client layers with client overrides winning", () => {
    const translations = mergeTranslationLayers({
      locale: "ka",
      fallbackLocale: "en",
      industry: "bar",
      templateTranslations: {
        common: {
          actions: {
            bookNow: "Template booking"
          }
        }
      },
      clientOverrides: {
        common: {
          actions: {
            bookNow: "Client booking"
          }
        },
        hero: {
          title: "Client hero"
        }
      }
    }) as TranslationPack &
      TranslationLayer & {
        bar: {
          labels: {
            signatureDrinks: string;
          };
        };
        hero: {
          title: string;
        };
      };

    expect(translations.common.actions.bookNow).toBe("Client booking");
    expect(translations.hero.title).toBe("Client hero");
    expect(translations.bar.labels.signatureDrinks).toBeTruthy();
  });

  it("falls back to fallbackLocale when a locale pack is unavailable", () => {
    expect(getBaseTranslations("pt-BR", "en").common.navigation.home).toBe(
      baseTranslationPacks.en.common.navigation.home
    );
    expect(getIndustryTranslations("shop", "pt-BR", "en").shop.labels.products).toBe(
      industryTranslationPacks.shop.en.shop.labels.products
    );
  });

  it("deep merges nested translation objects without mutating inputs", () => {
    const base = { common: { actions: { bookNow: "Book", viewMenu: "Menu" } } };
    const override = { common: { actions: { bookNow: "Reserve" } } };

    expect(deepMergeTranslations(base, override)).toEqual({
      common: {
        actions: {
          bookNow: "Reserve",
          viewMenu: "Menu"
        }
      }
    });
    expect(base.common.actions.bookNow).toBe("Book");
  });
});

describe("locale formatting", () => {
  it("formats dates and currencies through locale registry metadata", () => {
    const date = new Date("2026-07-03T12:00:00Z");

    expect(
      formatDateForLocale(date, "de", { year: "numeric", month: "2-digit", day: "2-digit" })
    ).toMatch(/\d/);
    expect(formatCurrencyForLocale(25, "nl", "EUR")).toContain("25");
  });

  it("uses rtl text direction for Arabic and Hebrew", () => {
    expect(getLocaleDirection("ar")).toBe("rtl");
    expect(getLocaleDirection("he")).toBe("rtl");
  });
});
