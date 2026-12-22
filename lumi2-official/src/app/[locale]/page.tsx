import Image, { getImageProps } from "next/image";
import Link from "next/link";
import {
  Empty,
  MemberDuoCards,
  MovieGrid,
  newsRows,
  ReleaseGrid,
  Section,
  toPhoto,
} from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import { Logo } from "@/components/ui/Logo";
import { NewsRows } from "@/components/ui/NewsList";
import ui from "@/components/ui/ui.module.css";
import { getGalleries } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";
import { pageMetadata, SITE_URL } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return pageMetadata(locale, "");
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = MESSAGES[locale];
  const more = (key: string) => ({
    href: `/${locale}/${key}`,
    label: t.viewAll,
  });
  const news = newsRows(locale).slice(0, 3);
  const photos = getGalleries()
    .flatMap((g) => g.images.map((id) => ({ id, slug: g.slug })))
    // 一枚目の duo-dusk はヒーローと同じ写真なので除く
    .filter(({ id }) => id !== "duo-dusk")
    .slice(0, 3);
  return (
    <>
      {SITE_URL && (
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: 固定値のみの構造化データ
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "LUMI:2",
              url: `${SITE_URL}/${locale}`,
              inLanguage: locale,
            }),
          }}
        />
      )}
      <section className={styles.hero}>
        <HeroPicture locale={locale} />
        <div className={`${styles.wrap} ${styles.heroText}`}>
          <p className={styles.eyebrow}>OFFICIAL WEBSITE</p>
          <h1 className={styles.wordmark}>
            <Logo />
          </h1>
          <p className={styles.tagline}>{t.tagline}</p>
          <div className={styles.ctas}>
            <Link href={`/${locale}/profile`} className={ui.button}>
              {t.meetDuo}
            </Link>
            <Link
              href={`/${locale}/gallery`}
              className={ui.button}
              data-tone="yua"
            >
              {t.gallery}
            </Link>
          </div>
        </div>
      </section>
      <Section id="news" title="LATEST NEWS" more={more("news")}>
        {news.length ? <NewsRows rows={news} /> : <Empty>{t.newsEmpty}</Empty>}
      </Section>
      <Section id="members" title="MEET LUMI:2" more={more("profile")}>
        <MemberDuoCards locale={locale} heading="h3" />
      </Section>
      <Section id="music" title="MUSIC" more={more("music")}>
        <ReleaseGrid locale={locale} limit={1} />
      </Section>
      <Section id="gallery" title="GALLERY" more={more("gallery")}>
        {photos.length ? (
          <div className={styles.mosaic}>
            {photos.map(({ id, slug }) => {
              const p = toPhoto(id, locale);
              return (
                <Link key={id} href={`/${locale}/gallery/${slug}`}>
                  <Image
                    src={p.path}
                    width={p.width}
                    height={p.height}
                    alt={p.alt}
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </Link>
              );
            })}
          </div>
        ) : (
          <Empty>{t.galleryEmpty}</Empty>
        )}
      </Section>
      <Section id="movie" title="MOVIE" more={more("movie")}>
        <MovieGrid locale={locale} limit={1} />
      </Section>
    </>
  );
}

/** 画面の形に合わせて 16:9 と 4:5 の別画像を出し分ける */
function HeroPicture({ locale }: { locale: Locale }) {
  const props = (id: string) => {
    const { path, ...photo } = toPhoto(id, locale);
    return getImageProps({
      src: path,
      width: photo.width,
      height: photo.height,
      alt: photo.alt,
      sizes: "100vw",
      loading: "eager",
      fetchPriority: "high",
    }).props;
  };
  const desktop = props("hero-duo-desktop");
  const mobile = props("hero-duo-mobile");
  return (
    <picture>
      <source
        media="(min-width: 768px)"
        srcSet={desktop.srcSet}
        sizes="100vw"
        width={desktop.width}
        height={desktop.height}
      />
      {/* biome-ignore lint/performance/noImgElement: getImageProps で最適化済み */}
      <img {...mobile} alt={mobile.alt} />
    </picture>
  );
}
