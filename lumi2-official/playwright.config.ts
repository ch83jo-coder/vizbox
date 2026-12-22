import { defineConfig, devices } from "@playwright/test";

const PORT = 3210;
const VIEWPORTS = [
  { name: "360", width: 360, height: 780, mobile: true },
  { name: "390", width: 390, height: 844, mobile: true },
  { name: "768", width: 768, height: 1024, mobile: true },
  { name: "1440", width: 1440, height: 900, mobile: false },
];

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: "ja-JP",
    // 用意済みの Chromium を使う環境では PW_CHROMIUM にパスを入れる
    launchOptions: { executablePath: process.env.PW_CHROMIUM },
  },
  webServer: {
    command: `yarn build && yarn start -p ${PORT}`,
    url: `http://localhost:${PORT}/ja`,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
  projects: VIEWPORTS.map(({ name, width, height, mobile }) => ({
    name,
    use: {
      ...devices["Desktop Chrome"],
      viewport: { width, height },
      isMobile: mobile,
      hasTouch: mobile,
    },
  })),
});
