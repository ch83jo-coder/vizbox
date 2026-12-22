import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, toPhoto } from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import ui from "@/components/ui/ui.module.css";
import { getNews } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  getNews().map((i) => ({ slug: i.slug }));

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  const item = getNews().find((i) => i.slug === slug);
  if (!item) notFound();
  return { locale, item };
}

export async function generateMetadata({ params }: Props) {
  const { locale, item } = await load(params);
  return pageMetadata(
    locale,
    `/news/${item.slug}`,
    item.localized_title[locale],
    item.localized_body[locale],
  );
}

export default async function Page({ params }: Props) {
  const { locale, item } = await load(params);
  const photo = item.image ? toPhoto(item.image, locale) : null;
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <Link href={`/${locale}/news`} className={styles.back}>
        ← NEWS
      </Link>
      <article className={styles.article}>
        <h1 className={styles.newsTitle}>{item.localized_title[locale]}</h1>
        <p className={styles.meta}>
          {formatDate(item.published_at)} {item.category}
        </p>
        {photo && (
          <Image
            src={photo.path}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            sizes="(min-width: 768px) 720px, 100vw"
            className={styles.newsImage}
          />
        )}
        <p>{item.localized_body[locale]}</p>
        {item.link && (
          <div className={styles.ctas}>
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={ui.button}
            >
              YouTube
            </a>
          </div>
        )}
      </article>
    </div>
  );
}
