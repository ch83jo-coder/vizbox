export const LOCALES = ["ja", "ko", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ja";
export const LOCALE_LABELS: Record<Locale, string> = {
  ja: "JP",
  ko: "KR",
  en: "EN",
};
export const LOCALE_NAMES: Record<Locale, string> = {
  ja: "日本語",
  ko: "한국어",
  en: "English",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** 今のパスを保ったまま言語だけを差し替える */
export function swapLocale(pathname: string, locale: Locale): string {
  const [, first = "", ...rest] = pathname.split("/");
  const tail = isLocale(first) ? rest : [first, ...rest];
  return `/${[locale, ...tail].filter(Boolean).join("/")}`;
}
