import { existsSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import imagesJson from "@/content/images.json";
import * as content from "./index";

afterEach(() => {
  vi.doUnmock("@/content/images.json");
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
      ...content.getMembers().flatMap((m) => [m.image, m.og_image]),
      ...content.getGalleries().flatMap((g) => [g.cover, ...g.images]),
      ...content
        .getReleases()
        .flatMap((r) => [r.cover ?? [], r.og_image ?? []].flat()),
      ...content.getMovies().flatMap((m) => m.poster ?? []),
      ...content
        .getNews()
        .flatMap((n) => [n.image ?? [], n.og_image ?? []].flat()),
    ];
    for (const id of ids) expect(content.getImage(id).id).toBe(id);
  });
  it("本番では承認前の画像を使うと失敗する", async () => {
    vi.stubEnv("SITE_STAGE", "production");
    vi.resetModules();
    vi.doMock("@/content/images.json", () => ({
      default: [
        { ...imagesJson[0], id: "pending", rights_status: "pending" },
        { ...imagesJson[0], id: "no-date", approved_at: null },
        {
          ...imagesJson[0],
          id: "ok",
          rights_status: "cleared",
          approved_at: "2027-01-01T00:00:00Z",
        },
      ],
    }));
    const production = await import("./index");
    expect(() => production.getImage("pending")).toThrow("pending");
    expect(() => production.getImage("no-date")).toThrow("no-date");
    expect(production.getImage("ok").id).toBe("ok");
  });
});
