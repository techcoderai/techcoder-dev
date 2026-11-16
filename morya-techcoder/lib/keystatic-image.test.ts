import { test } from "node:test";
import assert from "node:assert/strict";
import { uniqueImageFilename } from "./keystatic-image.ts";

test("body image uploads with the same original filename get distinct paths", () => {
  const first = uniqueImageFilename("image.png");
  const second = uniqueImageFilename("image.png");

  assert.notEqual(first, second);
  assert.ok(first.endsWith("-image.png"));
  assert.ok(second.endsWith("-image.png"));
});
