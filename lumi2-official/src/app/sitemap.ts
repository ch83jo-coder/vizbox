import type { MetadataRoute } from "next";
import {
  getGalleries,
  getImage,
  getMembers,
  getNews,
  getReleases,
} from "@/lib/content";
import { LOCALES } from "@/lib/i18n";
import { INDEXABLE, languageUrls, SITE_URL } from "@/lib/seo";

type Page = { path: string; images?: string[]; lastModified?: string };

export default function sitemap(): MetadataRoute.Sitemap {
  if (!INDEXABLE || !SITE_URL) return [];
  const site = SITE_URL;
  const pages: Page[] = [
    { path: "", images: ["hero-duo-desktop"] },
    { path: "/news", lastModified: getNews()[0]?.published_at ?? undefined },
    { path: "/profile" },
    { path: "/music" },
    { path: "/movie" },
    { path: "/gallery" },
    { path: "/about", images: ["duo-studio"] },
    ...getMembers().map((m) => ({
      path: `/profile/${m.id}`,
      images: [m.image],
    })),
    ...getNews().map((n) => ({
      path: `/news/${n.slug}`,
      images: n.image ? [n.image] : [],
      lastModified: n.published_at ?? undefined,
    })),
    ...getReleases().map((r) => ({
      path: `/music/${r.slug}`,
      images: r.cover ? [r.cover] : [],
    })),
    ...getGalleries().map((g) => ({
      path: `/gallery/${g.slug}`,
      images: g.images,
    })),
  ];
  return pages.flatMap(({ path, images = [], lastModified }) =>
    LOCALES.map((l) => ({
      url: `${site}/${l}${path}`,
      lastModified,
      images: images.map((id) => `${site}${getImage(id).path}`),
      alternates: { languages: languageUrls(path, site) },
    })),
  );
}
