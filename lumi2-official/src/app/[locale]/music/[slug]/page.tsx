import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { toPhoto } from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import ui from "@/components/ui/ui.module.css";
import { getReleases } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  getReleases().map((i) => ({ slug: i.slug }));

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  const item = getReleases().find((i) => i.slug === slug);
  if (!item) notFound();
  return { locale, item };
}

export async function generateMetadata({ params }: Props) {
  const { locale, item } = await load(params);
  return pageMetadata(
    locale,
    `/music/${item.slug}`,
    item.localized_title[locale],
  );
}

export default async function Page({ params }: Props) {
  const { locale, item } = await load(params);
  const t = MESSAGES[locale];
  const cover = toPhoto(item.cover, locale);
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <Link href={`/${locale}/music`} className={styles.back}>
        ← MUSIC
      </Link>
      <div className={styles.profile}>
        <Image
          src={cover.path}
          width={cover.width}
          height={cover.height}
          alt={cover.alt}
          sizes="(min-width: 768px) 50vw, 100vw"
          loading="eager"
        />
        <div>
          <h1>{item.localized_title[locale]}</h1>
          <p className={styles.meta}>
            {item.release_date.replaceAll("-", ".")}
          </p>
          <h2>{t.tracks}</h2>
          <ol>
            {item.tracks.map((track) => (
              <li key={track}>{track}</li>
            ))}
          </ol>
          <div className={styles.ctas}>
            {item.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className={ui.button}
                aria-label={`${t.listen}: ${l.label}`}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
