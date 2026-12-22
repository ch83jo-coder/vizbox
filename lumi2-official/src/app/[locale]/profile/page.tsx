import { MemberDuoCards } from "@/components/sections";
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
  return pageMetadata(locale, "/profile", "PROFILE");
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = MESSAGES[locale];
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <h1>PROFILE</h1>
      <p className={styles.bio}>{t.aboutLead}</p>
      <MemberDuoCards locale={locale} heading="h2" />
    </div>
  );
}
