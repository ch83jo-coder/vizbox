"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "./PhotoGrid";
import styles from "./ui.module.css";

type Props = {
  videoId: string;
  title: string;
  poster: Photo | null;
  review: string | null;
  labels: { play: string; playNote: string; close: string };
};

/** iframe は再生ボタンを押すまで読み込まない */
export function VideoCard({ videoId, title, poster, review, labels }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        className={styles.movie}
        aria-label={`${labels.play}: ${title}`}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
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
      <div className={styles.movieMeta}>
        <h3>{title}</h3>
        {review && <span className={styles.review}>{review}</span>}
        <p>{labels.playNote}</p>
      </div>
      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label={title}
        onClose={() => setOpen(false)}
      >
        <div className={styles.stageTop}>
          <span>{title}</span>
          <button
            type="button"
            className={styles.icon}
            aria-label={labels.close}
            onClick={() => dialog.current?.close()}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke="currentColor" d="M4 4l16 16M20 4L4 20" />
            </svg>
          </button>
        </div>
        {open && (
          <div className={styles.player}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?playsinline=1&rel=0`}
              title={title}
              allow="encrypted-media; fullscreen; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        )}
      </dialog>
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
      <circle cx="640" cy="450" r="300" fill="none" stroke="#91b6f2" />
      <circle cx="960" cy="450" r="300" fill="none" stroke="#ffacb7" />
    </svg>
  );
}
