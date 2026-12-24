import { z } from "zod";
import galleriesJson from "@/content/galleries.json";
import imagesJson from "@/content/images.json";
import linksJson from "@/content/links.json";
import membersJson from "@/content/members.json";
import moviesJson from "@/content/movies.json";
import newsJson from "@/content/news.json";
import releasesJson from "@/content/releases.json";
import type { Locale } from "@/lib/i18n";
import {
  gallerySchema,
  type ImageAsset,
  imageSchema,
  linksSchema,
  memberSchema,
  movieSchema,
  newsSchema,
  type Release,
  releaseSchema,
} from "./schema";
import {
  isPublished,
  isVisible,
  type Publishable,
  resolveStage,
} from "./visibility";

/**
 * コンテンツアダプター。画面側はこのファイルの関数だけを使うので、
 * CMS や DB へ移すときはここを差し替える。
 */
export const STAGE = resolveStage(process.env.SITE_STAGE);

const images = new Map(
  z
    .array(imageSchema)
    .parse(imagesJson)
    .map((i) => [i.id, i]),
);
const members = z.array(memberSchema).parse(membersJson);
const news = z.array(newsSchema).parse(newsJson);
const releases = z.array(releaseSchema).parse(releasesJson);
const movies = z.array(movieSchema).parse(moviesJson);
const galleries = z.array(gallerySchema).parse(galleriesJson);
const links = linksSchema.parse(linksJson);

function visible<T extends Publishable>(items: T[]): T[] {
  const now = new Date();
  return items
    .filter((i) => isVisible(i, STAGE, now))
    .sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""));
}

export const awaitingApproval = (item: Publishable) =>
  !isPublished(item, new Date());

/** 本番ビルドで権利確認が済んでいない画像を使おうとしたら、ビルドを止める */
export function getImage(id: string): ImageAsset {
  const image = images.get(id);
  if (!image) throw new Error(`images.json に "${id}" がありません`);
  if (
    STAGE === "production" &&
    (image.rights_status !== "cleared" || !image.approved_at)
  )
    throw new Error(
      `画像 "${id}" は権利確認・承認が未完了のため公開できません (src/content/images.json)`,
    );
  return image;
}

export const altOf = (image: ImageAsset, locale: Locale) =>
  image[`alt_${locale}`];

export const getMembers = () => members.filter((m) => m.status === "published");
export const getNews = () => visible(news);
export const getReleases = () => visible(releases);
export const getMovies = () => visible(movies);
/** 動画の正式な題名(MV / PV など)は movies.json を正とする */
export const videoTitleOf = (r: Release, locale: Locale) =>
  getMovies().find((m) => m.video_id === r.video_id)?.localized_title[locale] ??
  `LUMI:2「${r.localized_title[locale]}」`;
export const getGalleries = () => visible(galleries);
export const getOfficialLinks = () =>
  Object.entries(links).flatMap(([name, url]) => (url ? [{ name, url }] : []));
