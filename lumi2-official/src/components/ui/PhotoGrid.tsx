"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./ui.module.css";

export type Photo = {
  id: string;
  path: string;
  width: number;
  height: number;
  alt: string;
};

type Props = {
  photos: Photo[];
  title: string;
  labels: { enlarge: string; close: string; prev: string; next: string };
};

export function PhotoGrid({ photos, title, labels }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? null : photos[index];
  const move = (step: number) =>
    setIndex((i) =>
      i === null ? i : (i + step + photos.length) % photos.length,
    );

  return (
    <>
      <ul className={styles.photos}>
        {photos.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              className={styles.photo}
              aria-label={`${labels.enlarge}: ${p.alt}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <Image
                src={p.path}
                width={p.width}
                height={p.height}
                alt=""
                sizes="(min-width: 768px) 33vw, 50vw"
              />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label={title}
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onTouchStart={(e) => {
          startX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
        }}
        onTouchEnd={(e) => {
          if (startX.current === null) return;
          const dx = e.changedTouches[0].clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 48) move(dx > 0 ? -1 : 1);
        }}
      >
        {photo && index !== null && (
          <div className={styles.stage}>
            <div className={styles.stageTop}>
              <span aria-live="polite">
                {index + 1} / {photos.length}
              </span>
              <button
                type="button"
                className={styles.icon}
                aria-label={labels.close}
                onClick={() => dialog.current?.close()}
              >
                <Icon d="M4 4l16 16M20 4L4 20" />
              </button>
            </div>
            <figure>
              <Image
                key={photo.id}
                src={photo.path}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                sizes="100vw"
              />
            </figure>
            <div className={styles.stageNav}>
              <button
                type="button"
                className={styles.icon}
                aria-label={labels.prev}
                onClick={() => move(-1)}
              >
                <Icon d="M15 4l-8 8 8 8" />
              </button>
              <button
                type="button"
                className={styles.icon}
                aria-label={labels.next}
                onClick={() => move(1)}
              >
                <Icon d="M9 4l8 8-8 8" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="none" stroke="currentColor" d={d} />
    </svg>
  );
}
