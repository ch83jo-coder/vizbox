import type { MetadataRoute } from "next";
import { INDEXABLE, SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // プレビューの noindex は各ページの meta で伝える。ここで拒否すると meta が読まれない
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: INDEXABLE ? `${SITE_URL}/sitemap.xml` : undefined,
  };
}
