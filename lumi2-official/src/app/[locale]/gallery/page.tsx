import Image from "next/image";
import Link from "next/link";
import { Empty, ReviewTag, toPhoto } from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import { getGalleries } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return pageMetadata(locale, "/gallery", "GALLERY");
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = MESSAGES[locale];
  const galleries = getGalleries();
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <h1>GALLERY</h1>
      {galleries.length ? (
        <div className={styles.collections}>
          {galleries.map((g) => {
            const cover = toPhoto(g.cover, locale);
            return (
              <Link
                key={g.id}
                href={`/${locale}/gallery/${g.slug}`}
                className={styles.collection}
              >
                <Image
                  src={cover.path}
                  width={cover.width}
                  height={cover.height}
                  alt={cover.alt}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  loading="eager"
                />
                <h2>
                  {g.localized_title[locale]}
                  <ReviewTag item={g} locale={locale} />
                </h2>
              </Link>
            );
          })}
        </div>
      ) : (
        <Empty>{t.galleryEmpty}</Empty>
      )}
    </div>
  );
}
