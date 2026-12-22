import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { MemberSymbol } from "@/components/ui/MemberSymbol";
import type { NewsRow } from "@/components/ui/NewsList";
import type { Photo } from "@/components/ui/PhotoGrid";
import ui from "@/components/ui/ui.module.css";
import { VideoCard } from "@/components/ui/VideoCard";
import {
  altOf,
  awaitingApproval,
  getImage,
  getMembers,
  getMovies,
  getNews,
  getReleases,
} from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";
import styles from "./sections.module.css";

export function toPhoto(id: string, locale: Locale): Photo {
  const image = getImage(id);
  const { path, width, height } = image;
  return { id, path, width, height, alt: altOf(image, locale) };
}

export const formatDate = (iso: string | null) =>
  iso
    ? new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" })
        .format(new Date(iso))
        .replaceAll("-", ".")
    : "";

export function newsRows(locale: Locale): NewsRow[] {
  return getNews().map((n) => ({
    slug: n.slug,
    href: `/${locale}/news/${n.slug}`,
    category: n.category,
    title: n.localized_title[locale],
    date: formatDate(n.published_at),
  }));
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className={ui.empty}>{children}</p>;
}

/** 公開が確定していないコンテンツに付ける印。本番では該当コンテンツ自体が出ない */
export function ReviewTag({
  item,
  locale,
}: {
  item: Parameters<typeof awaitingApproval>[0];
  locale: Locale;
}) {
  return awaitingApproval(item) ? (
    <span className={ui.review}>{MESSAGES[locale].review}</span>
  ) : null;
}

export function Section({
  id,
  title,
  more,
  children,
}: {
  id: string;
  title: string;
  more?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`${styles.wrap} ${styles.section}`}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.head}>
        <h2 id={`${id}-title`}>{title}</h2>
        {more && (
          <Link href={more.href} aria-label={`${title}: ${more.label}`}>
            {more.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export function MemberDuoCards({
  locale,
  heading: Heading,
}: {
  locale: Locale;
  heading: "h2" | "h3";
}) {
  return (
    <div className={styles.members}>
      {getMembers().map((m) => {
        const photo = toPhoto(m.image, locale);
        return (
          <Link
            key={m.id}
            href={`/${locale}/profile/${m.id}`}
            className={styles.member}
            data-id={m.id}
          >
            <Image
              src={photo.path}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className={styles.memberText}>
              <MemberSymbol symbol={m.symbol} className={styles.symbol} />
              <Heading>{m.name}</Heading>
              <p>{m.localized_bio[locale]}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function MovieGrid({
  locale,
  limit,
}: {
  locale: Locale;
  limit?: number;
}) {
  const t = MESSAGES[locale];
  const movies = getMovies().slice(0, limit);
  if (movies.length === 0) return <Empty>{t.movieEmpty}</Empty>;
  return (
    <div className={ui.movies}>
      {movies.map((m) => (
        <VideoCard
          key={m.id}
          videoId={m.video_id}
          title={m.localized_title[locale]}
          poster={m.poster ? toPhoto(m.poster, locale) : null}
          review={awaitingApproval(m) ? t.review : null}
          labels={{ play: t.play, playNote: t.playNote, close: t.close }}
        />
      ))}
    </div>
  );
}

export function ReleaseGrid({
  locale,
  limit,
}: {
  locale: Locale;
  limit?: number;
}) {
  const releases = getReleases().slice(0, limit);
  if (releases.length === 0)
    return <Empty>{MESSAGES[locale].musicEmpty}</Empty>;
  return (
    <div className={styles.collections}>
      {releases.map((r) => {
        const cover = toPhoto(r.cover, locale);
        return (
          <Link
            key={r.id}
            href={`/${locale}/music/${r.slug}`}
            className={styles.collection}
          >
            <Image
              src={cover.path}
              width={cover.width}
              height={cover.height}
              alt={cover.alt}
              sizes="(min-width: 768px) 50vw, 100vw"
              style={{ aspectRatio: 1 }}
            />
            <h2>
              {r.localized_title[locale]}
              <ReviewTag item={r} locale={locale} />
            </h2>
          </Link>
        );
      })}
    </div>
  );
}
