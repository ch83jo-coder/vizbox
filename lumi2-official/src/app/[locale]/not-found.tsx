"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import styles from "@/components/sections/sections.module.css";
import ui from "@/components/ui/ui.module.css";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";

export default function NotFound() {
  const { locale: raw } = useParams<{ locale?: string }>();
  const locale = raw && isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = MESSAGES[locale];
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <title>404 | LUMI:2</title>
      <h1>{t.notFound}</h1>
      <p className={styles.bio}>{t.notFoundBody}</p>
      <Link href={`/${locale}`} className={ui.button}>
        {t.home}
      </Link>
    </div>
  );
}
