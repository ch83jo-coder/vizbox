import { MovieGrid, VideoLinks } from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return pageMetadata(locale, "/movie", "MOVIE");
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <h1>MOVIE</h1>
      <MovieGrid locale={locale} />
      <VideoLinks locale={locale} />
    </div>
  );
}
