import { describe, expect, it } from "vitest";
import { isVisible, resolveStage } from "./visibility";

const now = new Date("2027-01-10T00:00:00Z");
const base = {
  status: "published",
  published_at: "2027-01-01T00:00:00Z",
  rights_status: "cleared" as const,
};

describe("isVisible", () => {
  it("公開済み・権利確認済みは本番に出る", () => {
    expect(isVisible(base, "production", now)).toBe(true);
  });
  it.each([
    ["審査中", { ...base, status: "review" }],
    ["権利未確認", { ...base, rights_status: "pending" as const }],
    ["公開日なし", { ...base, published_at: null }],
    ["未来日", { ...base, published_at: "2027-02-01T00:00:00Z" }],
  ])("%s は本番に出ない", (_, item) => {
    expect(isVisible(item, "production", now)).toBe(false);
  });
  it("審査中はプレビューだけに出る", () => {
    expect(isVisible({ ...base, status: "review" }, "preview", now)).toBe(true);
  });
  it.each(["draft", "archived"])("%s はプレビューにも出ない", (status) => {
    expect(isVisible({ ...base, status }, "preview", now)).toBe(false);
  });
});

it("指定がなければプレビュー扱い", () => {
  expect(resolveStage(undefined)).toBe("preview");
  expect(resolveStage("prod")).toBe("preview");
  expect(resolveStage("production")).toBe("production");
});
