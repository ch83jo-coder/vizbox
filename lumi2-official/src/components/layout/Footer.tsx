import Link from "next/link";
import { getOfficialLinks } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";
import styles from "./layout.module.css";

const LINK_LABELS: Record<string, string> = {
  youtube: "YouTube",
  youtube_shorts: "YouTube Shorts",
  x: "X",
  instagram: "Instagram",
  tiktok: "TikTok",
  spotify: "Spotify",
  apple_music: "Apple Music",
};

/** お問い合わせ・プライバシー・規約は内容が確定してから追加する */
export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerIn}>
        <ul>
          <li>
            <Link href={`/${locale}/about`}>{MESSAGES[locale].about}</Link>
          </li>
          {getOfficialLinks().map(({ name, url }) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {LINK_LABELS[name] ?? name}
              </a>
            </li>
          ))}
        </ul>
        <small>© LUMI:2 / SoloEngine</small>
      </div>
    </footer>
  );
}
