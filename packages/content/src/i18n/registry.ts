import type { LocaleConfig, LocaleDirection, SiteLanguageConfig } from "./types";

export const initialLocaleCodes = [
  "en",
  "ka",
  "ru",
  "de",
  "fr",
  "tr",
  "ar",
  "nl",
  "he",
  "es"
] as const;

export type InitialLocaleCode = (typeof initialLocaleCodes)[number];

export const localeRegistry = {
  en: {
    code: "en",
    label: "English",
    nativeLabel: "English",
    direction: "ltr",
    dateLocale: "en",
    numberLocale: "en",
    defaultCurrency: "USD"
  },
  ka: {
    code: "ka",
    label: "Georgian",
    nativeLabel: "ქართული",
    direction: "ltr",
    dateLocale: "ka-GE",
    numberLocale: "ka-GE",
    defaultCurrency: "GEL"
  },
  ru: {
    code: "ru",
    label: "Russian",
    nativeLabel: "Русский",
    direction: "ltr",
    dateLocale: "ru",
    numberLocale: "ru",
    defaultCurrency: "EUR"
  },
  de: {
    code: "de",
    label: "German",
    nativeLabel: "Deutsch",
    direction: "ltr",
    dateLocale: "de-DE",
    numberLocale: "de-DE",
    defaultCurrency: "EUR"
  },
  fr: {
    code: "fr",
    label: "French",
    nativeLabel: "Français",
    direction: "ltr",
    dateLocale: "fr-FR",
    numberLocale: "fr-FR",
    defaultCurrency: "EUR"
  },
  tr: {
    code: "tr",
    label: "Turkish",
    nativeLabel: "Türkçe",
    direction: "ltr",
    dateLocale: "tr-TR",
    numberLocale: "tr-TR",
    defaultCurrency: "TRY"
  },
  ar: {
    code: "ar",
    label: "Arabic",
    nativeLabel: "العربية",
    direction: "rtl",
    dateLocale: "ar",
    numberLocale: "ar",
    defaultCurrency: "AED"
  },
  nl: {
    code: "nl",
    label: "Dutch",
    nativeLabel: "Nederlands",
    direction: "ltr",
    dateLocale: "nl-NL",
    numberLocale: "nl-NL",
    defaultCurrency: "EUR"
  },
  he: {
    code: "he",
    label: "Hebrew",
    nativeLabel: "עברית",
    direction: "rtl",
    dateLocale: "he-IL",
    numberLocale: "he-IL",
    defaultCurrency: "ILS"
  },
  es: {
    code: "es",
    label: "Spanish",
    nativeLabel: "Español",
    direction: "ltr",
    dateLocale: "es-ES",
    numberLocale: "es-ES",
    defaultCurrency: "EUR"
  }
} as const satisfies Record<InitialLocaleCode, LocaleConfig>;

export type LocaleRegistryApi = {
  locales: Record<string, LocaleConfig>;
  getLocaleConfig: (localeCode: string) => LocaleConfig;
  isLocaleSupported: (localeCode: string) => boolean;
  getLocaleDirection: (localeCode: string) => LocaleDirection;
  assertValidSiteLanguageConfig: (config: SiteLanguageConfig) => void;
};

export function normalizeLocale(localeCode: string): string {
  const normalized = localeCode.trim().replace("_", "-");

  if (!normalized) {
    return normalized;
  }

  return normalized
    .split("-")
    .map((part, index) => {
      if (index === 0) {
        return part.toLowerCase();
      }

      return part.length === 2 ? part.toUpperCase() : part;
    })
    .join("-");
}

function unsupportedLocaleError(localeCode: string) {
  return new Error(
    `Unsupported locale "${localeCode}". Add it to the locale registry before referencing it.`
  );
}

export function createLocaleRegistry(
  customLocales: readonly LocaleConfig[] = []
): LocaleRegistryApi {
  const locales: Record<string, LocaleConfig> = Object.fromEntries(
    [...Object.values(localeRegistry), ...customLocales].map((locale) => [
      normalizeLocale(locale.code),
      {
        ...locale,
        code: normalizeLocale(locale.code)
      }
    ])
  );

  function getLocaleConfigFromRegistry(localeCode: string): LocaleConfig {
    const normalized = normalizeLocale(localeCode);
    const locale = locales[normalized];

    if (!locale) {
      throw unsupportedLocaleError(localeCode);
    }

    return locale;
  }

  function isLocaleSupportedByRegistry(localeCode: string): boolean {
    return Boolean(locales[normalizeLocale(localeCode)]);
  }

  function getLocaleDirectionFromRegistry(localeCode: string): LocaleDirection {
    return getLocaleConfigFromRegistry(localeCode).direction;
  }

  function assertValidSiteLanguageConfigForRegistry(config: SiteLanguageConfig): void {
    const defaultLocale = normalizeLocale(config.defaultLocale);
    const fallbackLocale = normalizeLocale(config.fallbackLocale);
    const enabledLocales = config.enabledLocales.map(normalizeLocale);

    if (!enabledLocales.length) {
      throw new Error("Site language config must include at least one enabled locale.");
    }

    if (!enabledLocales.includes(defaultLocale)) {
      throw new Error(
        `defaultLocale "${config.defaultLocale}" must be included in enabledLocales.`
      );
    }

    if (!enabledLocales.includes(fallbackLocale)) {
      throw new Error(
        `fallbackLocale "${config.fallbackLocale}" must be included in enabledLocales.`
      );
    }

    for (const locale of enabledLocales) {
      getLocaleConfigFromRegistry(locale);
    }
  }

  return {
    locales,
    getLocaleConfig: getLocaleConfigFromRegistry,
    isLocaleSupported: isLocaleSupportedByRegistry,
    getLocaleDirection: getLocaleDirectionFromRegistry,
    assertValidSiteLanguageConfig: assertValidSiteLanguageConfigForRegistry
  };
}

export const defaultLocaleRegistry = createLocaleRegistry();

export function getLocaleConfig(localeCode: string): LocaleConfig {
  return defaultLocaleRegistry.getLocaleConfig(localeCode);
}

export function isLocaleSupported(localeCode: string): boolean {
  return defaultLocaleRegistry.isLocaleSupported(localeCode);
}

export function getLocaleDirection(localeCode: string): LocaleDirection {
  return defaultLocaleRegistry.getLocaleDirection(localeCode);
}

export function assertValidSiteLanguageConfig(config: SiteLanguageConfig): void {
  defaultLocaleRegistry.assertValidSiteLanguageConfig(config);
}
