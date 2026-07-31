import { baseTranslationPacks } from "./base";
import { getMissingPhraseKeys } from "./base/copy";
import { industryTranslationPacks } from "./industries";
import {
  assertValidSiteLanguageConfig,
  initialLocaleCodes,
  localeRegistry,
  type InitialLocaleCode
} from "./registry";
import type { IndustrySlug, SiteLanguageConfig, TranslationLayer } from "./types";

export type I18nValidationIssue = {
  label: string;
  path: string;
  message: string;
};

export type ValidateTranslationShapeOptions = {
  label: string;
  value: TranslationLayer;
  requiredPaths: readonly string[];
};

const industrySlugs = ["bar", "hotel", "dentist", "beauty", "restaurant", "shop"] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readPath(value: TranslationLayer, path: string): unknown {
  return path.split(".").reduce<unknown>((current, segment) => {
    if (!isRecord(current)) {
      return undefined;
    }

    return current[segment];
  }, value);
}

export function flattenTranslationPaths(value: unknown, prefix = ""): string[] {
  if (!isRecord(value)) {
    return prefix ? [prefix] : [];
  }

  return Object.entries(value).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return flattenTranslationPaths(child, path);
  });
}

export function validateTranslationShape({
  label,
  value,
  requiredPaths
}: ValidateTranslationShapeOptions): I18nValidationIssue[] {
  return requiredPaths
    .filter((path) => {
      const found = readPath(value, path);
      return found === undefined || found === null || found === "";
    })
    .map((path) => ({
      label,
      path,
      message: "Missing required translation"
    }));
}

export function validateSiteLanguageConfig(config: SiteLanguageConfig): I18nValidationIssue[] {
  try {
    assertValidSiteLanguageConfig(config);
    return [];
  } catch (error) {
    return [
      {
        label: "siteLanguageConfig",
        path: "enabledLocales",
        message: error instanceof Error ? error.message : "Invalid site language config"
      }
    ];
  }
}

function validateLocaleRegistry(): I18nValidationIssue[] {
  const issues: I18nValidationIssue[] = [];

  for (const locale of initialLocaleCodes) {
    const config = localeRegistry[locale];

    if (!config) {
      issues.push({
        label: "localeRegistry",
        path: locale,
        message: "Missing locale registry entry"
      });
      continue;
    }

    if (config.direction !== "ltr" && config.direction !== "rtl") {
      issues.push({
        label: `localeRegistry.${locale}`,
        path: "direction",
        message: "Invalid locale direction"
      });
    }
  }

  return issues;
}

function validateBasePacks(): I18nValidationIssue[] {
  const requiredPaths = flattenTranslationPaths(baseTranslationPacks.en);
  const issues: I18nValidationIssue[] = [];

  for (const locale of initialLocaleCodes) {
    for (const key of getMissingPhraseKeys(locale)) {
      issues.push({
        label: `base/${locale}`,
        path: key,
        message: "Missing direct locale phrase; English fallback would be used"
      });
    }

    const pack = baseTranslationPacks[locale];

    if (!pack) {
      issues.push({
        label: `base/${locale}`,
        path: locale,
        message: "Missing base translation pack"
      });
      continue;
    }

    issues.push(
      ...validateTranslationShape({
        label: `base/${locale}`,
        value: pack,
        requiredPaths
      })
    );
  }

  return issues;
}

function validateIndustryPacks(): I18nValidationIssue[] {
  const issues: I18nValidationIssue[] = [];

  for (const industry of industrySlugs) {
    const packs = industryTranslationPacks[industry];
    const englishPack = packs.en;
    const requiredPaths = flattenTranslationPaths(englishPack);

    for (const locale of initialLocaleCodes) {
      const pack = packs[locale as InitialLocaleCode];

      if (!pack) {
        issues.push({
          label: `industries/${industry}/${locale}`,
          path: `${industry}.${locale}`,
          message: "Missing industry translation pack"
        });
        continue;
      }

      issues.push(
        ...validateTranslationShape({
          label: `industries/${industry}/${locale}`,
          value: pack,
          requiredPaths
        })
      );
    }
  }

  return issues;
}

export function validateI18nSetup(): I18nValidationIssue[] {
  return [...validateLocaleRegistry(), ...validateBasePacks(), ...validateIndustryPacks()];
}

export function assertI18nSetupValid(): void {
  const issues = validateI18nSetup();

  if (issues.length) {
    const details = issues
      .map((issue) => `${issue.label}:${issue.path} - ${issue.message}`)
      .join("\n");

    throw new Error(`i18n validation failed:\n${details}`);
  }
}

export { industrySlugs };
export type { IndustrySlug };
