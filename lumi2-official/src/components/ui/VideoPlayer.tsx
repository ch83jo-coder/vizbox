"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "./PhotoGrid";
import styles from "./ui.module.css";

type Props = {
  videoId: string;
  title: string;
  poster: Photo | null;
  labels: { play: string; playNote: string };
};

/** 再生ボタンを押すまで YouTube を読み込まず、押したらその場で再生する */
export function VideoPlayer({ videoId, title, poster, labels }: Props) {
  const [playing, setPlaying] = useState(false);
  if (playing)
    return (
      <iframe
        className={styles.player}
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        // 押したボタンが消えるので、フォーカスをプレーヤーへ移す
        ref={(el) => el?.focus()}
      />
    );
  return (
    <div>
      <button
        type="button"
        className={styles.movie}
        aria-label={`${labels.play}: ${title}`}
        onClick={() => setPlaying(true)}
      >
        {poster ? (
          <Image
            src={poster.path}
            width={poster.width}
            height={poster.height}
            alt=""
            sizes="(min-width: 1280px) 1280px, 100vw"
          />
        ) : (
          <TwoLights />
        )}
        <span className={styles.playIcon}>
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <path fill="currentColor" d="M9 5l14 9-14 9z" />
          </svg>
        </span>
      </button>
      <p className={styles.playNote}>{labels.playNote}</p>
    </div>
  );
}

/** ポスター未承認のあいだの図柄: 三日月と太陽が重なる二つの光 */
function TwoLights() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <circle cx="640" cy="450" r="300" fill="#91b6f2" opacity=".16" />
      <circle cx="960" cy="450" r="300" fill="#ffacb7" opacity=".16" />
      <circle
        cx="640"
        cy="450"
        r="300"
        fill="none"
        stroke="#91b6f2"
        strokeWidth="3"
      />
      <circle
        cx="960"
        cy="450"
        r="300"
        fill="none"
        stroke="#ffacb7"
        strokeWidth="3"
      />
    </svg>
  );
}
