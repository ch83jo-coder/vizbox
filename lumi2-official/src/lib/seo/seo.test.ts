import { describe, expect, it } from "vitest";
import { getMovies, getNews, getReleases } from "@/lib/content";
import { LOCALES } from "@/lib/i18n";
import { builders } from "./jsonld";
import { PAGE_SEO } from "./pages";

const SITE = "https://example.com";

describe.each(LOCALES)("%s", (locale) => {
  const b = builders(SITE, locale);

  it("タイトルと説明が重複しない", () => {
    const entries = Object.values(PAGE_SEO[locale]);
    expect(new Set(entries.map((e) => e.title)).size).toBe(entries.length);
    expect(new Set(entries.map((e) => e.description)).size).toBe(
      entries.length,
    );
  });

  it("動画には Google が必須とする項目がそろう", () => {
    const videos = [
      ...b.movies(getMovies()),
      ...getReleases().flatMap((r) => b.release(r)),
    ].filter((x) => x["@type"] === "VideoObject");
    expect(videos.length).toBeGreaterThan(0);
    for (const v of videos)
      expect(v).toMatchObject({
        name: expect.any(String),
        uploadDate: expect.stringMatching(/^\d{4}-\d\d-\d\dT/),
        thumbnailUrl: [expect.stringContaining(`${SITE}/images/`)],
      });
  });

  it("ニュースとパンくずは絶対 URL を使う", () => {
    for (const n of getNews()) {
      const [article, crumbs] = b.news(n);
      expect(article).toMatchObject({
        mainEntityOfPage: `${SITE}/${locale}/news/${n.slug}`,
      });
      expect(JSON.stringify(crumbs)).toContain(`${SITE}/${locale}/news`);
    }
  });
});
