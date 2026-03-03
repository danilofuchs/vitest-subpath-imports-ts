import { expect, test } from "vitest";
import { work } from "./index.js";

test("should work", () => {
  expect(work()).toBe(3);
});
