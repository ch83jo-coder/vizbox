import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { toPhoto } from "@/components/sections";
import styles from "@/components/sections/sections.module.css";
import { MemberSymbol } from "@/components/ui/MemberSymbol";
import { getMembers } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { MESSAGES } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; member: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  getMembers().map((i) => ({ member: i.id }));

async function load(params: Props["params"]) {
  const { locale, member } = await params;
  const item = getMembers().find((i) => i.id === member);
  if (!item) notFound();
  return { locale, item };
}

export async function generateMetadata({ params }: Props) {
  const { locale, item } = await load(params);
  return pageMetadata(
    locale,
    `/profile/${item.id}`,
    item.name,
    item.localized_bio[locale],
  );
}

export default async function Page({ params }: Props) {
  const { locale, item } = await load(params);
  const t = MESSAGES[locale];
  const photo = toPhoto(item.image, locale);
  return (
    <div className={`${styles.wrap} ${styles.page}`}>
      <Link href={`/${locale}/profile`} className={styles.back}>
        ← PROFILE
      </Link>
      <div
        className={`${styles.profile} ${styles.memberTone}`}
        data-id={item.id}
      >
        <Image
          src={photo.path}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          sizes="(min-width: 768px) 50vw, 100vw"
          loading="eager"
          fetchPriority="high"
        />
        <div>
          <MemberSymbol symbol={item.symbol} className={styles.symbol} />
          <h1>{item.name}</h1>
          {item.localized_name[locale].toUpperCase() !== item.name && (
            <p className={styles.localName}>{item.localized_name[locale]}</p>
          )}
          <p className={styles.bio}>{item.localized_bio[locale]}</p>
          <dl className={styles.facts}>
            <div>
              <dt>{t.symbol}</dt>
              <dd>{t.symbols[item.symbol]}</dd>
            </div>
            <div>
              <dt>{t.color}</dt>
              <dd>{t.colors[item.id]}</dd>
            </div>
            {item.roles.length > 0 && (
              <div>
                <dt>{t.role}</dt>
                <dd>{item.roles.join(" / ")}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}
