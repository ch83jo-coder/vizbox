import type { Metadata } from "next";
import { getImage, STAGE } from "@/lib/content";
import { LOCALES, type Locale } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";

/** 公式ドメインが決まるまでは null。canonical・hreflang・sitemap を出さない */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || null;

export const INDEXABLE = STAGE === "production" && SITE_URL !== null;

/** path は言語より後ろの部分("" や "/profile") */
export function pageMetadata(
  locale: Locale,
  path: string,
  title?: string,
  description = MESSAGES[locale].description,
): Metadata {
  const og = getImage("og-default");
  const fullTitle = title
    ? `${title} | LUMI:2`
    : `LUMI:2 OFFICIAL | ${MESSAGES[locale].tagline}`;
  return {
    title: fullTitle,
    description,
    robots: INDEXABLE ? undefined : { index: false, follow: false },
    alternates: SITE_URL
      ? {
          canonical: `/${locale}${path}`,
          languages: Object.fromEntries([
            ...LOCALES.map((l) => [l, `/${l}${path}`]),
            ["x-default", `/ja${path}`],
          ]),
        }
      : undefined,
    openGraph: {
      title: fullTitle,
      description,
      siteName: "LUMI:2",
      type: "website",
      locale: { ja: "ja_JP", ko: "ko_KR", en: "en_US" }[locale],
      images: [{ url: og.path, width: og.width, height: og.height }],
    },
    twitter: { card: "summary_large_image" },
  };
}
