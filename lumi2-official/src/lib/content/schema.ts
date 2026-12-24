import { z } from "zod";

const localized = z.object({
  ja: z.string().min(1),
  ko: z.string().min(1),
  en: z.string().min(1),
});
const slug = z.string().regex(/^[a-z0-9-]+$/);
const status = z.enum(["draft", "review", "approved", "published", "archived"]);
const rights = z.enum(["pending", "cleared"]);
const dateTime = z.iso.datetime({ offset: true }).nullable();
const youtubeId = z.string().regex(/^[\w-]{11}$/);
const httpsUrl = z.url({ protocol: /^https$/ });

export const imageSchema = z.object({
  id: slug,
  path: z.string().startsWith("/images/"),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt_ja: z.string().min(1),
  alt_ko: z.string().min(1),
  alt_en: z.string().min(1),
  generation_source: z.string().min(1),
  rights_status: rights,
  approved_at: dateTime,
});

export const memberSchema = z.object({
  id: z.enum(["rin", "yua"]),
  name: z.string(),
  localized_name: localized,
  localized_bio: localized,
  /** 承認済みの役割だけを書く。候補は roles_proposal に置き、画面には出さない */
  roles: z.array(z.string()),
  roles_proposal: z.array(z.string()),
  image: slug,
  og_image: slug,
  symbol: z.enum(["crescent_moon", "sun"]),
  status,
});

export const NEWS_CATEGORIES = [
  "NEWS",
  "MUSIC",
  "MOVIE",
  "GALLERY",
  "EVENT",
] as const;

export const newsSchema = z.object({
  id: z.string(),
  slug,
  category: z.enum(NEWS_CATEGORIES),
  localized_title: localized,
  localized_body: localized,
  image: slug.nullable(),
  og_image: slug.nullable(),
  link: httpsUrl.nullable(),
  published_at: dateTime,
  status,
});

export const releaseSchema = z.object({
  id: z.string(),
  slug,
  localized_title: localized,
  localized_description: localized,
  cover: slug.nullable(),
  og_image: slug.nullable(),
  video_id: youtubeId.nullable(),
  tracks: z.array(z.string()),
  /** 原文のまま。改行はそのまま表示する */
  lyrics: z.array(
    z.object({
      section: z.string(),
      singer: z.enum(["rin", "yua", "both"]).optional(),
      text: z.string().min(1),
    }),
  ),
  links: z.array(z.object({ label: z.string(), url: httpsUrl })),
  release_date: z.iso.date().nullable(),
  published_at: dateTime,
  rights_status: rights,
  status,
});

export const movieSchema = z.object({
  id: z.string(),
  slug,
  localized_title: localized,
  poster: slug.nullable(),
  provider: z.literal("youtube"),
  video_id: youtubeId,
  duration: z.string().nullable(),
  published_at: dateTime,
  rights_status: rights,
  status,
});

export const gallerySchema = z.object({
  id: z.string(),
  slug,
  localized_title: localized,
  cover: slug,
  images: z.array(slug).min(1),
  published_at: dateTime,
  rights_status: rights,
  status,
});

export const linksSchema = z.record(z.string(), httpsUrl.nullable());

export type ImageAsset = z.infer<typeof imageSchema>;
export type Member = z.infer<typeof memberSchema>;
export type News = z.infer<typeof newsSchema>;
export type Release = z.infer<typeof releaseSchema>;
export type Movie = z.infer<typeof movieSchema>;
export type Gallery = z.infer<typeof gallerySchema>;
