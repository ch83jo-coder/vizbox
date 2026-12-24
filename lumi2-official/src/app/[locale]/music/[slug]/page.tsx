import Link from "next/link";
import { notFound } from "next/navigation";
import { ReleaseVisual } from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import { JsonLd } from "@/components/ui/JsonLd";
import ui from "@/components/ui/ui.module.css";
import { getReleases, videoTitleOf } from "@/lib/content";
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
  return pageMetadata({
    locale,
    path: `/music/${item.slug}`,
    title: item.lyrics.length
      ? `${item.localized_title[locale]} ${MESSAGES[locale].songTitleSuffix} | LUMI:2`
      : `${videoTitleOf(item, locale)} | ${MESSAGES[locale].officialSite}`,
    description: item.localized_description[locale],
    image: item.og_image,
  });
}

const SINGERS = { rin: "RIN", yua: "YUA", both: "RIN × YUA" };

export default async function Page({ params }: Props) {
  const { locale, item } = await load(params);
  const t = MESSAGES[locale];
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <JsonLd locale={locale} build={(b) => b.release(item)} />
      <Link href={`/${locale}/music`} className={styles.back}>
        ← MUSIC
      </Link>
      <div className={styles.songDetail}>
        <div>
          <h1 className={styles.songTitle} lang="ja">
            {item.localized_title[locale]}
          </h1>
          {item.release_date && (
            <p className={styles.meta}>
              {item.release_date.replaceAll("-", ".")}
            </p>
          )}
          <p>{item.localized_description[locale]}</p>
        </div>
        <ReleaseVisual release={item} locale={locale} />
        {item.links.length > 0 && (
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
        )}
        {item.tracks.length > 0 && (
          <section>
            <h2>{t.tracks}</h2>
            <ol>
              {item.tracks.map((track) => (
                <li key={track}>{track}</li>
              ))}
            </ol>
          </section>
        )}
        {item.lyrics.length > 0 && (
          <section>
            <h2>{t.lyrics}</h2>
            <div className={styles.lyrics}>
              {item.lyrics.map(({ section, singer, text }) => (
                <div key={text} data-singer={singer}>
                  <h3>
                    {singer ? `${section} · ${SINGERS[singer]}` : section}
                  </h3>
                  <p lang="ja">{text}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
