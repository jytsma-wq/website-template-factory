import { getLocaleConfig, getLocaleDirection, normalizeLocale } from "./registry";

function getIntlLocale(localeCode: string, kind: "date" | "number") {
  try {
    const config = getLocaleConfig(localeCode);

    if (kind === "date") {
      return config.dateLocale ?? config.code;
    }

    return config.numberLocale ?? config.dateLocale ?? config.code;
  } catch {
    return normalizeLocale(localeCode);
  }
}

export function formatDateForLocale(
  date: Date | number | string,
  localeCode: string,
  options?: Intl.DateTimeFormatOptions
): string {
  return new Intl.DateTimeFormat(getIntlLocale(localeCode, "date"), options).format(new Date(date));
}

export function formatTimeForLocale(
  date: Date | number | string,
  localeCode: string,
  options?: Intl.DateTimeFormatOptions
): string {
  return new Intl.DateTimeFormat(getIntlLocale(localeCode, "date"), {
    hour: "2-digit",
    minute: "2-digit",
    ...options
  }).format(new Date(date));
}

export function formatNumberForLocale(
  value: number,
  localeCode: string,
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat(getIntlLocale(localeCode, "number"), options).format(value);
}

export function formatCurrencyForLocale(
  value: number,
  localeCode: string,
  currency?: string,
  options?: Intl.NumberFormatOptions
): string {
  let resolvedCurrency = currency;

  if (!resolvedCurrency) {
    try {
      resolvedCurrency = getLocaleConfig(localeCode).defaultCurrency;
    } catch {
      resolvedCurrency = "USD";
    }
  }

  return new Intl.NumberFormat(getIntlLocale(localeCode, "number"), {
    style: "currency",
    currency: resolvedCurrency ?? "USD",
    ...options
  }).format(value);
}

export function getTextDirection(localeCode: string): "ltr" | "rtl" {
  return getLocaleDirection(localeCode);
}

export function getHtmlLang(localeCode: string): string {
  return normalizeLocale(localeCode);
}
