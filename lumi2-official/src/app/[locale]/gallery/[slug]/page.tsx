import Link from "next/link";
import { notFound } from "next/navigation";
import { ReviewTag, toPhoto } from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import { PhotoGrid } from "@/components/ui/PhotoGrid";
import { getGalleries } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";
import { PAGE_SEO } from "@/lib/seo/pages";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  getGalleries().map((i) => ({ slug: i.slug }));

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  const item = getGalleries().find((i) => i.slug === slug);
  if (!item) notFound();
  return { locale, item };
}

export async function generateMetadata({ params }: Props) {
  const { locale, item } = await load(params);
  return pageMetadata({
    locale,
    path: `/gallery/${item.slug}`,
    title: `${item.localized_title[locale]} | LUMI:2 ${MESSAGES[locale].gallery}`,
    description: PAGE_SEO[locale].gallery.description,
    image: null,
  });
}

export default async function Page({ params }: Props) {
  const { locale, item } = await load(params);
  const t = MESSAGES[locale];
  const title = item.localized_title[locale];
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <Link href={`/${locale}/gallery`} className={styles.back}>
        ← GALLERY
      </Link>
      <h1>{title}</h1>
      <p className={styles.meta}>
        <ReviewTag item={item} locale={locale} />
      </p>
      <PhotoGrid
        title={title}
        photos={item.images.map((id) => toPhoto(id, locale))}
        labels={{
          enlarge: t.enlarge,
          close: t.close,
          prev: t.prev,
          next: t.next,
        }}
      />
    </div>
  );
}
