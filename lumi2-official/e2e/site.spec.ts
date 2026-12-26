import { expect, type Page, test } from "@playwright/test";

const PATHS = [
  "",
  "/news",
  "/news/futatsu-no-hoshi-mv",
  "/news/youtube-channel-open",
  "/profile",
  "/profile/rin",
  "/profile/yua",
  "/music",
  "/news/futatsu-no-hoshi-apple-music",
  "/music/futatsu-no-hoshi",
  "/music/tsuki-to-coffee",
  "/music/tsuki-to-taiyo-no-christmas",
  "/news/tsuki-to-taiyo-no-christmas",
  "/movie",
  "/gallery",
  "/gallery/duo",
  "/gallery/solo",
  "/about",
];
const isDrawer = (page: Page) => (page.viewportSize()?.width ?? 0) < 900;

for (const locale of ["ja", "ko", "en"]) {
  test(`${locale}: 全ページが横にはみ出さず表示される`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const path of PATHS) {
      const response = await page.goto(`/${locale}${path}`);
      expect(response?.status(), path).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      const { scroll, client, cut } = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
        cut: [...document.querySelectorAll("h1,h2,h3,p,a,button,dd")]
          .filter((e) => e.scrollWidth > e.clientWidth + 1 && e.clientWidth)
          .map((e) => e.outerHTML.slice(0, 80)),
      }));
      expect(scroll, path).toBeLessThanOrEqual(client);
      expect(cut, path).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test("ルートは /ja へ、未知のパスは 404", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/ja$/);
  for (const path of ["/ko/none", "/ko/gallery/none", "/fr", "/ja/story"])
    expect((await page.goto(path))?.status(), path).toBe(404);
  await page.goto("/ko/none");
  await expect(page.locator("h1")).toHaveText("페이지를 찾을 수 없습니다");
});

test("メニューで移動し、言語を替えても同じページに留まる", async ({ page }) => {
  await page.goto("/ja");
  const drawer = page.locator("header dialog");
  const open = async () => {
    if (isDrawer(page))
      await page.getByRole("button", { name: /メニューを開く/ }).click();
  };
  await open();
  await page.getByRole("link", { name: "PROFILE", exact: true }).click();
  await expect(page).toHaveURL(/\/ja\/profile$/);
  await expect(drawer).toBeHidden();
  await open();
  await expect(
    page.getByRole("link", { name: "PROFILE", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await page.getByRole("link", { name: /^KR/ }).click();
  await expect(page).toHaveURL(/\/ko\/profile$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ko");
});

test("ドロワーは Esc で閉じてフォーカスが戻る", async ({ page }) => {
  test.skip(!isDrawer(page), "ドロワーのない幅");
  await page.goto("/en");
  const button = page.getByRole("button", { name: "Open menu" });
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("header dialog")).toBeVisible();
  for (let i = 0; i < 12; i++) await page.keyboard.press("Tab");
  expect(
    await page.evaluate(
      () =>
        document.activeElement === document.body ||
        !!document.activeElement?.closest("dialog"),
    ),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(page.locator("header dialog")).toBeHidden();
  await expect(button).toBeFocused();
});

test("ライトボックスをキーボードで操作できる", async ({ page }) => {
  await page.goto("/en/gallery/solo");
  const thumbs = page.getByRole("button", { name: /^Enlarge/ });
  const first = thumbs.first();
  const total = await thumbs.count();
  expect(total).toBeGreaterThan(2);
  await first.focus();
  await page.keyboard.press("Enter");
  const box = page.getByRole("dialog", { name: "Solo" });
  await expect(box.getByText(`1 / ${total}`, { exact: true })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(box.getByText(`2 / ${total}`, { exact: true })).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(
    box.getByText(`${total} / ${total}`, { exact: true }),
  ).toBeVisible();
  await expect(box.locator("img")).toBeInViewport({ ratio: 0.99 });
  await page.keyboard.press("Escape");
  await expect(box).toBeHidden();
  await expect(first).toBeFocused();
});

for (const [path, videoId] of [
  ["/movie", "U1UzBdK0qF0"],
  ["/music", "U1UzBdK0qF0"],
  ["/music/futatsu-no-hoshi", "oknPCZPb7bE"],
  ["/music/tsuki-to-coffee", "a015ePbS_Kw"],
])
  test(`${path}: YouTube は再生を押すまで読み込まない`, async ({ page }) => {
    await page.route(/youtube/, (route) => route.fulfill({ body: "player" }));
    await page.goto(`/en${path}`);
    await expect(page.locator("iframe")).toHaveCount(0);
    await page
      .getByRole("button", { name: /^Play video/ })
      .first()
      .click();
    await expect(page.locator("iframe")).toHaveAttribute(
      "src",
      new RegExp(`youtube-nocookie\\.com/embed/${videoId}`),
    );
    await expect(page.locator("iframe")).toBeFocused();
  });

test("プレビューは noindex と明示表示がある", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  await expect(page.getByText(/^Preview version/)).toBeVisible();
});

test("ファビコンを取得できる", async ({ page, request }) => {
  expect((await request.get("/favicon.ico")).headers()["content-type"]).toMatch(
    /^image\/(x-icon|vnd\.microsoft\.icon)/,
  );
  await page.goto("/ja");
  const icons = await page
    .locator('link[rel="icon"], link[rel="apple-touch-icon"]')
    .evaluateAll((links) => links.map((l) => (l as HTMLLinkElement).href));
  expect(icons.length).toBeGreaterThanOrEqual(3);
  for (const url of icons) {
    const res = await request.get(url);
    expect(res.status(), url).toBe(200);
    expect(res.headers()["content-type"], url).toMatch(/^image\//);
  }
});

test("ニュースは新しい順、歌詞とリンクが表示される", async ({ page }) => {
  await page.goto("/ko/news");
  const rows = page.locator("main li");
  const dates = (await rows.allTextContents()).map(
    (text) => text.match(/\d{4}\.\d{2}\.\d{2}/)?.[0] ?? "",
  );
  expect(dates.length).toBeGreaterThan(1);
  expect(dates).not.toContain("");
  expect(dates).toEqual([...dates].sort().reverse());
  await page.getByRole("button", { name: "MUSIC", exact: true }).click();
  await expect(rows.filter({ hasNotText: "MUSIC" })).toHaveCount(0);
  await expect(rows.first()).toBeVisible();
  expect(await rows.count()).toBeLessThan(dates.length);

  await page.goto("/ja/music/futatsu-no-hoshi");
  await expect(page.getByText("Can you hear me?")).toBeVisible();
  await expect(page.getByText("Never gonna stop!")).toBeVisible();
  await expect(page.getByText("2026.12.24")).toBeVisible();
  await expect(
    page.getByRole("main").getByRole("link", { name: /^Apple Music/ }),
  ).toHaveAttribute("href", /music\.apple\.com\/jp\/album\/.*6851992355$/);

  await page.goto("/ko/movie");
  await expect(page.getByRole("link", { name: "Shorts 모음" })).toHaveAttribute(
    "href",
    "https://www.youtube.com/playlist?list=PLRQxNyYmzV80",
  );
  await expect(page.getByText("© LUMI:2 / SoloEngine")).toBeVisible();
});
