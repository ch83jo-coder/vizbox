"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Logo } from "@/components/ui/Logo";
import {
  LOCALE_LABELS,
  LOCALE_NAMES,
  LOCALES,
  type Locale,
  swapLocale,
} from "@/lib/i18n";
import styles from "./layout.module.css";

const NAV = [
  ["NEWS", "news"],
  ["PROFILE", "profile"],
  ["MUSIC", "music"],
  ["MOVIE", "movie"],
  ["GALLERY", "gallery"],
] as const;

type Props = {
  locale: Locale;
  labels: {
    openMenu: string;
    close: string;
    language: string;
    mainNav: string;
  };
};

export function Header({ locale, labels }: Props) {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();

  const nav = (
    <nav aria-label={labels.mainNav}>
      {NAV.map(([label, key]) => {
        const href = `/${locale}/${key}`;
        const current =
          pathname === href
            ? "page"
            : pathname.startsWith(`${href}/`)
              ? "true"
              : undefined;
        return (
          <Link key={key} href={href} aria-current={current} onClick={close}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
  const langs = (
    <nav aria-label={labels.language} className={styles.langs}>
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={swapLocale(pathname, l)}
          hrefLang={l}
          lang={l}
          aria-label={`${LOCALE_LABELS[l]} ${LOCALE_NAMES[l]}`}
          aria-current={l === locale ? "true" : undefined}
          onClick={close}
        >
          <span className={styles.langShort}>{LOCALE_LABELS[l]}</span>
          <span className={styles.langFull}>{LOCALE_NAMES[l]}</span>
        </Link>
      ))}
    </nav>
  );
  const logo = (
    <Link href={`/${locale}`} className={styles.logo} onClick={close}>
      <Logo />
    </Link>
  );

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        {logo}
        <div className={styles.nav}>{nav}</div>
        <div className={styles.desktopLangs}>{langs}</div>
        <button
          type="button"
          className={styles.menu}
          aria-label={labels.openMenu}
          aria-haspopup="dialog"
          onClick={() => drawer.current?.showModal()}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke="currentColor" d="M1 6h22M1 12h22M1 18h22" />
          </svg>
        </button>
      </div>
      <dialog
        ref={drawer}
        className={styles.drawer}
        aria-label={labels.mainNav}
      >
        <div className={styles.bar}>
          {logo}
          <button
            type="button"
            className={styles.menu}
            aria-label={labels.close}
            onClick={close}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke="currentColor" d="M4 4l16 16M20 4L4 20" />
            </svg>
          </button>
        </div>
        {nav}
        {langs}
      </dialog>
    </header>
  );
}
