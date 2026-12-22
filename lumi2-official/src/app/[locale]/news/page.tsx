import { Empty, newsRows } from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import { NewsList } from "@/components/ui/NewsList";
import type { Locale } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return pageMetadata(locale, "/news", "NEWS");
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = MESSAGES[locale];
  const rows = newsRows(locale);
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <h1>NEWS</h1>
      {rows.length ? (
        <NewsList
          rows={rows}
          labels={{ all: t.all, prevPage: t.prevPage, nextPage: t.nextPage }}
        />
      ) : (
        <Empty>{t.newsEmpty}</Empty>
      )}
    </div>
  );
}
