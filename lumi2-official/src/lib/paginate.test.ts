import { expect, it } from "vitest";
import { paginate } from "./paginate";

it("範囲外のページは端に丸める", () => {
  const items = [1, 2, 3, 4, 5];
  expect(paginate(items, 2, 2)).toEqual({
    pages: 3,
    current: 2,
    items: [3, 4],
  });
  expect(paginate(items, 9, 2).items).toEqual([5]);
  expect(paginate([], 1, 2)).toEqual({ pages: 1, current: 1, items: [] });
});
