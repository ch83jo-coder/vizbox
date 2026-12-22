import type { Metadata } from "next";
import { altOf, getImage, STAGE } from "@/lib/content";
import { LOCALES, type Locale } from "@/lib/i18n";
import { PAGE_SEO, type PageKey } from "./pages";

const OG_LOCALES = { ja: "ja_JP", ko: "ko_KR", en: "en_US" } as const;

/** 公式ドメインが決まるまでは null。canonical・hreflang・sitemap を出さない */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || null;

export const INDEXABLE = STAGE === "production" && SITE_URL !== null;

type PageMeta = {
  locale: Locale;
  /** 言語より後ろの部分("" や "/profile") */
  path: string;
  title: string;
  description: string;
  /** 共有用画像の ID */
  image?: string | null;
  article?: { publishedTime: string };
};

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
  article,
}: PageMeta): Metadata {
  const og = getImage(image ?? "og-default");
  const openGraph = {
    title,
    description,
    siteName: "LUMI:2",
    url: SITE_URL ? `/${locale}${path}` : undefined,
    locale: OG_LOCALES[locale],
    alternateLocale: LOCALES.filter((l) => l !== locale).map(
      (l) => OG_LOCALES[l],
    ),
    images: [
      {
        url: og.path,
        width: og.width,
        height: og.height,
        alt: altOf(og, locale),
      },
    ],
  };
  return {
    title,
    description,
    robots: INDEXABLE
      ? { index: true, follow: true, "max-image-preview": "large" }
      : { index: false, follow: false },
    alternates: SITE_URL
      ? { canonical: `/${locale}${path}`, languages: languageUrls(path) }
      : undefined,
    openGraph: article
      ? { ...openGraph, type: "article", ...article }
      : { ...openGraph, type: "website" },
    twitter: { card: "summary_large_image" },
  };
}

/** 固定ページ(一覧など)のメタ情報 */
export function sectionMetadata(locale: Locale, key: PageKey): Metadata {
  return pageMetadata({
    locale,
    path: key === "home" ? "" : `/${key}`,
    ...PAGE_SEO[locale][key],
  });
}

export function languageUrls(path: string, base = "") {
  return Object.fromEntries([
    ...LOCALES.map((l) => [l, `${base}/${l}${path}`]),
    ["x-default", `${base}/ja${path}`],
  ]);
}
