import type { MetadataRoute } from "next";
import { getGalleries, getMembers, getNews, getReleases } from "@/lib/content";
import { LOCALES } from "@/lib/i18n";
import { INDEXABLE, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!INDEXABLE) return [];
  const paths = [
    "",
    "/news",
    "/profile",
    "/music",
    "/movie",
    "/gallery",
    "/about",
    ...getMembers().map((m) => `/profile/${m.id}`),
    ...getNews().map((n) => `/news/${n.slug}`),
    ...getReleases().map((r) => `/music/${r.slug}`),
    ...getGalleries().map((g) => `/gallery/${g.slug}`),
  ];
  return paths.flatMap((path) =>
    LOCALES.map((l) => ({
      url: `${SITE_URL}/${l}${path}`,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((x) => [x, `${SITE_URL}/${x}${path}`]),
        ),
      },
    })),
  );
}
