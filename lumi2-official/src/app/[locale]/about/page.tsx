import Image from "next/image";
import { toPhoto } from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import type { Locale } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return pageMetadata(locale, "/about", MESSAGES[locale].about);
}

export default async function About({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = MESSAGES[locale];
  const photo = toPhoto("duo-studio", locale);
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <div className={styles.about}>
        <Image
          src={photo.path}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          sizes="(min-width: 768px) 50vw, 100vw"
          loading="eager"
        />
        <div>
          <h1>{t.about}</h1>
          <p className={styles.lead}>{t.aboutLead}</p>
          <p>{t.aboutBody}</p>
          <h2>{t.aboutAiTitle}</h2>
          <p>{t.aboutAi}</p>
        </div>
      </div>
    </div>
  );
}
