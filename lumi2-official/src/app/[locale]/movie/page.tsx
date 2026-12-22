import { MovieGrid, VideoLinks } from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import { JsonLd } from "@/components/ui/JsonLd";
import { getMovies } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { sectionMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return sectionMetadata(locale, "movie");
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <JsonLd locale={locale} build={(b) => b.movies(getMovies())} />
      <h1>MOVIE</h1>
      <MovieGrid locale={locale} />
      <VideoLinks locale={locale} />
    </div>
  );
}
