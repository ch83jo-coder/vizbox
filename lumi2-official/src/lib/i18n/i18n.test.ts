import { expect, it } from "vitest";
import { swapLocale } from "./index";

it("パスを保って言語だけ替える", () => {
  expect(swapLocale("/ja/profile/rin", "ko")).toBe("/ko/profile/rin");
  expect(swapLocale("/en", "ja")).toBe("/ja");
  expect(swapLocale("/", "en")).toBe("/en");
});
