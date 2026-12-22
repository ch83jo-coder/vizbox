import { ReleaseGrid } from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return pageMetadata(locale, "/music", "MUSIC");
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <h1>MUSIC</h1>
      <ReleaseGrid locale={locale} />
    </div>
  );
}
