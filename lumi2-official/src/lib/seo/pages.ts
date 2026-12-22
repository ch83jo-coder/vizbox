import type { Locale } from "@/lib/i18n";

type Entry = { title: string; description: string };
export type PageKey =
  | "home"
  | "news"
  | "profile"
  | "music"
  | "movie"
  | "gallery"
  | "about";

/** 検索結果に出るタイトルと説明。画面の見出しとは別に、言語ごとに書く */
export const PAGE_SEO: Record<Locale, Record<PageKey, Entry>> = {
  ja: {
    home: {
      title: "LUMI:2(ルミツー)公式サイト | AIバーチャルデュオ RIN・YUA",
      description:
        "AIバーチャルデュオ LUMI:2(ルミツー)の公式サイト。デビュー曲「二つの星」のMVと歌詞、RIN・YUAのプロフィール、ビジュアル、最新ニュースを掲載。",
    },
    news: {
      title: "ニュース | LUMI:2(ルミツー)公式サイト",
      description:
        "LUMI:2(ルミツー)の最新ニュース。MV公開やYouTube公式チャンネルなど、公式のお知らせを掲載しています。",
    },
    profile: {
      title: "プロフィール RIN・YUA | LUMI:2(ルミツー)公式サイト",
      description:
        "月のRIN(リン)と太陽のYUA(ユア)。AIバーチャルデュオ LUMI:2(ルミツー)のメンバープロフィール。",
    },
    music: {
      title: "音楽 | LUMI:2(ルミツー)公式サイト",
      description:
        "LUMI:2(ルミツー)の楽曲一覧。デビュー曲「二つの星」のMVと歌詞をご覧いただけます。",
    },
    movie: {
      title: "動画・MV | LUMI:2(ルミツー)公式サイト",
      description:
        "LUMI:2(ルミツー)のミュージックビデオ、YouTube公式チャンネル、Shorts集へのリンク。",
    },
    gallery: {
      title: "ギャラリー | LUMI:2(ルミツー)公式サイト",
      description:
        "LUMI:2(ルミツー)の公式ビジュアル。RINとYUAのデュオ、ソロ写真を掲載しています。",
    },
    about: {
      title: "LUMI:2(ルミツー)とは | 公式サイト",
      description:
        "LUMI:2(ルミツー)は、RINとYUAによるオリジナルのAIバーチャルデュオ。グループの紹介とAIによる制作について。",
    },
  },
  ko: {
    home: {
      title: "LUMI:2 공식 사이트 | AI 버추얼 듀오 RIN·YUA",
      description:
        "AI 버추얼 듀오 LUMI:2 공식 사이트. 데뷔곡 「二つの星」 MV와 가사, RIN·YUA 프로필, 비주얼, 최신 소식을 만나보세요.",
    },
    news: {
      title: "뉴스 | LUMI:2 공식 사이트",
      description:
        "LUMI:2의 최신 소식. MV 공개, YouTube 공식 채널 등 공식 공지를 전합니다.",
    },
    profile: {
      title: "프로필 RIN·YUA | LUMI:2 공식 사이트",
      description:
        "달의 RIN(린)과 태양의 YUA(유아). AI 버추얼 듀오 LUMI:2의 멤버 프로필입니다.",
    },
    music: {
      title: "음악 | LUMI:2 공식 사이트",
      description:
        "LUMI:2의 음악. 데뷔곡 「二つの星」의 MV와 가사를 볼 수 있습니다.",
    },
    movie: {
      title: "영상·MV | LUMI:2 공식 사이트",
      description:
        "LUMI:2의 뮤직비디오와 YouTube 공식 채널, Shorts 모음 링크입니다.",
    },
    gallery: {
      title: "갤러리 | LUMI:2 공식 사이트",
      description:
        "LUMI:2의 공식 비주얼. RIN과 YUA의 듀오, 솔로 사진을 모았습니다.",
    },
    about: {
      title: "LUMI:2 소개 | 공식 사이트",
      description:
        "LUMI:2는 RIN과 YUA로 이루어진 오리지널 AI 버추얼 듀오입니다. 그룹 소개와 AI 제작 안내.",
    },
  },
  en: {
    home: {
      title: "LUMI:2 Official Website | AI Virtual Duo RIN & YUA",
      description:
        "The official website of LUMI:2, the AI virtual duo RIN and YUA. Watch the “二つの星” (Futatsu no Hoshi) music video, read the lyrics, and find profiles, visuals and news.",
    },
    news: {
      title: "News | LUMI:2 Official Website",
      description:
        "Official news from LUMI:2, including music video releases and channel updates.",
    },
    profile: {
      title: "Profile: RIN & YUA | LUMI:2 Official Website",
      description:
        "RIN, the moon, and YUA, the sun. Meet the members of the AI virtual duo LUMI:2.",
    },
    music: {
      title: "Music | LUMI:2 Official Website",
      description:
        "Songs by LUMI:2. Watch the music video and read the lyrics for their debut song “二つの星” (Futatsu no Hoshi).",
    },
    movie: {
      title: "Videos | LUMI:2 Official Website",
      description:
        "LUMI:2 music videos, with links to the official YouTube channel and Shorts playlist.",
    },
    gallery: {
      title: "Gallery | LUMI:2 Official Website",
      description:
        "Official LUMI:2 visuals: duo and solo photos of RIN and YUA.",
    },
    about: {
      title: "About LUMI:2 | Official Website",
      description:
        "LUMI:2 is an original AI virtual duo, RIN and YUA. About the group and how AI is used to create it.",
    },
  },
};
