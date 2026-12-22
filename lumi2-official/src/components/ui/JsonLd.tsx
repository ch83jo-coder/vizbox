import type { Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { builders } from "@/lib/seo/jsonld";

/** 公式ドメインが未設定のときは何も出さない */
export function JsonLd({
  locale,
  build,
}: {
  locale: Locale;
  build: (b: ReturnType<typeof builders>) => object[];
}) {
  if (!SITE_URL) return null;
  const graph = build(builders(SITE_URL, locale));
  if (graph.length === 0) return null;
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON 化して < を退避済み
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
