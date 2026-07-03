import { baseTranslationPacks } from "./base";
import { industryTranslationPacks } from "./industries";
import type {
  AnyIndustryTranslationPack,
  IndustrySlug,
  IndustryTranslationPackMap,
  TranslationLayer,
  TranslationPack
} from "./types";

type MergeTranslationLayersOptions = {
  locale: string;
  fallbackLocale: string;
  industry?: IndustrySlug;
  templateTranslations?: TranslationLayer;
  clientOverrides?: TranslationLayer;
};

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cloneTranslationValue<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => cloneTranslationValue(item)) as T;
  }

  if (isPlainRecord(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, cloneTranslationValue(item)])
    ) as T;
  }

  return value;
}

export function deepMergeTranslations<T extends TranslationLayer>(
  ...layers: Array<T | TranslationLayer | undefined>
): T {
  const result: TranslationLayer = {};

  for (const layer of layers) {
    if (!layer) {
      continue;
    }

    for (const [key, value] of Object.entries(layer)) {
      const currentValue = result[key];

      if (isPlainRecord(currentValue) && isPlainRecord(value)) {
        result[key] = deepMergeTranslations(currentValue, value);
      } else {
        result[key] = cloneTranslationValue(value);
      }
    }
  }

  return result as T;
}

export function getBaseTranslations(locale: string, fallbackLocale: string): TranslationPack {
  const packs = baseTranslationPacks as Record<string, TranslationPack>;
  const fallback = packs[fallbackLocale] ?? baseTranslationPacks.en;
  const localized = packs[locale] ?? fallback;

  return deepMergeTranslations<TranslationPack>(fallback, localized);
}

export function getIndustryTranslations<TIndustry extends IndustrySlug>(
  industry: TIndustry,
  locale: string,
  fallbackLocale: string
): IndustryTranslationPackMap[TIndustry] {
  const packs = industryTranslationPacks[industry];
  const indexablePacks = packs as Record<string, IndustryTranslationPackMap[TIndustry]>;
  const fallback = indexablePacks[fallbackLocale] ?? packs.en;
  const localized = indexablePacks[locale] ?? fallback;

  return deepMergeTranslations<IndustryTranslationPackMap[TIndustry]>(fallback, localized);
}

export function mergeTranslationLayers({
  locale,
  fallbackLocale,
  industry,
  templateTranslations,
  clientOverrides
}: MergeTranslationLayersOptions): TranslationLayer {
  const base = getBaseTranslations(locale, fallbackLocale);
  const industryTranslations: AnyIndustryTranslationPack | undefined = industry
    ? getIndustryTranslations(industry, locale, fallbackLocale)
    : undefined;

  return deepMergeTranslations(base, industryTranslations, templateTranslations, clientOverrides);
}

export function resolveClientTranslations(
  options: MergeTranslationLayersOptions
): TranslationLayer {
  return mergeTranslationLayers(options);
}

function readPath(value: TranslationLayer, path: string): unknown {
  return path.split(".").reduce<unknown>((current, segment) => {
    if (!isPlainRecord(current)) {
      return undefined;
    }

    return current[segment];
  }, value);
}

export function getTranslationValue(
  path: string,
  locale: string,
  fallbackLocale: string,
  options: Omit<MergeTranslationLayersOptions, "locale" | "fallbackLocale"> = {}
): string | undefined {
  const translations = resolveClientTranslations({
    ...options,
    locale,
    fallbackLocale
  });
  const value = readPath(translations, path);

  return typeof value === "string" ? value : undefined;
}
