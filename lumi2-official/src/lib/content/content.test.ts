import { existsSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import imagesJson from "@/content/images.json";
import * as content from "./index";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("コンテンツ", () => {
  it("画像ファイルが実在する", () => {
    for (const { path } of imagesJson)
      expect(existsSync(join(process.cwd(), "public", path)), path).toBe(true);
  });
  it("参照している画像 ID がすべて解決できる", () => {
    const ids = [
      ...content.getMembers().map((m) => m.image),
      ...content.getGalleries().flatMap((g) => [g.cover, ...g.images]),
      ...content.getReleases().map((r) => r.cover),
      ...content.getMovies().flatMap((m) => m.poster ?? []),
      ...content.getNews().flatMap((n) => n.image ?? []),
    ];
    for (const id of ids) expect(content.getImage(id).id).toBe(id);
  });
  it("本番では承認前の画像を使うと失敗する", async () => {
    vi.stubEnv("SITE_STAGE", "production");
    vi.resetModules();
    const production = await import("./index");
    for (const { id, rights_status, approved_at } of imagesJson)
      if (rights_status !== "cleared" || !approved_at)
        expect(() => production.getImage(id)).toThrow(id);
  });
});
