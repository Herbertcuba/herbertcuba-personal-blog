import assert from "node:assert/strict";
import test from "node:test";

import { contentType } from "../scripts/blob-content-types.mjs";

test("downloadable white papers keep their DOCX and Markdown content types", () => {
  assert.equal(
    contentType("white-paper.docx"),
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  );
  assert.equal(contentType("white-paper.md"), "text/markdown; charset=utf-8");
  assert.equal(contentType("WHITE-PAPER.DOCX"), contentType("white-paper.docx"));
});

test("previously supported asset types and the fallback are unchanged", () => {
  assert.equal(contentType("book.pdf"), "application/pdf");
  assert.equal(contentType("hero.webp"), "image/webp");
  assert.equal(contentType("hero.jpg"), "image/jpeg");
  assert.equal(contentType("hero.jpeg"), "image/jpeg");
  assert.equal(contentType("logo.svg"), "image/svg+xml");
  assert.equal(contentType("data.bin"), "application/octet-stream");
});
