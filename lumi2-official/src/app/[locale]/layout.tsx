import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Inter,
  Noto_Sans_JP,
  Noto_Sans_KR,
} from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import styles from "@/components/layout/layout.module.css";
import { STAGE } from "@/lib/content";
import { isLocale, LOCALES } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";
import { SITE_URL } from "@/lib/seo";
import "../globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-display",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jp = Noto_Sans_JP({ preload: false, variable: "--font-cjk" });
const kr = Noto_Sans_KR({ preload: false, variable: "--font-cjk" });

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  // Search Console と Naver Search Advisor の確認コードは環境変数で渡す
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.NAVER_SITE_VERIFICATION
      ? { "naver-site-verification": process.env.NAVER_SITE_VERIFICATION }
      : undefined,
  },
};
export const viewport: Viewport = { themeColor: "#090D1C" };
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = MESSAGES[locale];
  const cjk = locale === "ko" ? kr : jp;
  return (
    <html
      lang={locale}
      className={`${display.variable} ${inter.variable} ${cjk.variable}`}
    >
      <body>
        <a href="#main" className={styles.skip}>
          {t.skip}
        </a>
        {STAGE === "preview" && <p className={styles.preview}>{t.preview}</p>}
        <Header
          locale={locale}
          labels={{
            openMenu: t.openMenu,
            close: t.close,
            language: t.language,
            mainNav: t.mainNav,
          }}
        />
        <main id="main">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
