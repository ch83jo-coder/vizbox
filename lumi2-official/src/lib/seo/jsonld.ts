import { getImage, getOfficialLinks, videoTitleOf } from "@/lib/content";
import type { Member, Movie, News, Release } from "@/lib/content/schema";
import type { Locale } from "@/lib/i18n";
import { PAGE_SEO } from "./pages";

/** 構造化データ。画面に載っている事実だけを書く */
export function builders(site: string, locale: Locale) {
  const url = (path: string) => `${site}/${locale}${path}`;
  const image = (id: string) => `${site}${getImage(id).path}`;
  const groupId = `${site}/#lumi2`;
  const group = { "@id": groupId };

  const video = (m: Pick<Movie, "video_id" | "poster" | "published_at">) =>
    m.poster && m.published_at
      ? {
          "@type": "VideoObject",
          thumbnailUrl: [image(m.poster)],
          uploadDate: m.published_at,
          embedUrl: `https://www.youtube.com/embed/${m.video_id}`,
          url: `https://www.youtube.com/watch?v=${m.video_id}`,
        }
      : null;

  return {
    home: () => [
      {
        "@type": "WebSite",
        "@id": `${site}/#website`,
        name: "LUMI:2",
        alternateName: ["ルミツー", "LUMI:2 OFFICIAL"],
        url: site,
        inLanguage: ["ja", "ko", "en"],
        publisher: group,
      },
      {
        "@type": "MusicGroup",
        "@id": groupId,
        name: "LUMI:2",
        alternateName: "ルミツー",
        url: site,
        description: PAGE_SEO[locale].about.description,
        image: image("og-default"),
        logo: `${site}/brand/icon-512.png`,
        sameAs: getOfficialLinks()
          .filter(({ name }) => name !== "youtube_shorts")
          .map((l) => l.url),
      },
    ],
    movies: (movies: Movie[]) =>
      movies.flatMap((m) => {
        const v = video(m);
        const name = m.localized_title[locale];
        return v
          ? [
              {
                ...v,
                name,
                description: `${name} - ${PAGE_SEO[locale].movie.description}`,
              },
            ]
          : [];
      }),
    release: (r: Release) => {
      const name = r.localized_title[locale];
      const description = r.localized_description[locale];
      const v = r.video_id
        ? video({
            video_id: r.video_id,
            poster: r.cover,
            published_at: r.published_at,
          })
        : null;
      return [
        {
          "@type": "MusicRecording",
          name,
          description,
          url: url(`/music/${r.slug}`),
          image: r.cover ? image(r.cover) : undefined,
          datePublished: r.release_date ?? undefined,
          sameAs: r.links.length ? r.links.map((l) => l.url) : undefined,
          byArtist: { "@type": "MusicGroup", ...group, name: "LUMI:2" },
          recordingOf: {
            "@type": "MusicComposition",
            name,
            inLanguage: "ja",
            lyrics: r.lyrics.length
              ? {
                  "@type": "CreativeWork",
                  inLanguage: "ja",
                  text: r.lyrics.map((l) => l.text).join("\n\n"),
                }
              : undefined,
          },
        },
        ...(v ? [{ ...v, name: videoTitleOf(r, locale), description }] : []),
        crumbs(["MUSIC", "/music"], [name, `/music/${r.slug}`]),
      ];
    },
    news: (n: News) => [
      {
        "@type": "NewsArticle",
        headline: n.localized_title[locale],
        description: n.localized_body[locale],
        datePublished: n.published_at,
        inLanguage: locale,
        mainEntityOfPage: url(`/news/${n.slug}`),
        image: [image(n.og_image ?? "og-default")],
        author: { "@type": "MusicGroup", ...group, name: "LUMI:2", url: site },
      },
      crumbs(["NEWS", "/news"], [n.localized_title[locale], `/news/${n.slug}`]),
    ],
    member: (m: Member) => [
      crumbs(["PROFILE", "/profile"], [m.name, `/profile/${m.id}`]),
    ],
  };

  function crumbs(...items: [name: string, path: string][]) {
    return {
      "@type": "BreadcrumbList",
      itemListElement: [["LUMI:2", ""], ...items].map(([name, path], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: url(path),
      })),
    };
  }
}
