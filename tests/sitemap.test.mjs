import assert from "node:assert/strict";
import test from "node:test";
import { generateSitemaps } from "../scripts/sitemap-generator.mjs";

const sampleTools = [
  { id: "tool-one", category: "writing" },
  { id: "tool-two", category: "video" },
];

test("sitemaps include the routed static, category, and tool pages exactly once", () => {
  const files = generateSitemaps(sampleTools);
  const index = files.get("sitemap-index.xml");
  const main = files.get("sitemap.xml");

  assert.match(main, /https:\/\/toolsml\.com\/categories/);
  assert.doesNotMatch(main, /\/favorites|\/compare|\/updates|\/tag\//);
  assert.match(index, /sitemap-writing\.xml/);
  assert.match(index, /sitemap-video\.xml/);
  assert.equal((index.match(/sitemap-video\.xml/g) || []).length, 1);
  assert.match(files.get("sitemap-writing.xml"), /\/category\/writing/);
  assert.match(files.get("sitemap-writing.xml"), /\/tool\/tool-one/);
  assert.match(files.get("sitemap-video.xml"), /\/tool\/tool-two/);
});

test("sitemap output omits unsupported modification dates and safely encodes paths", () => {
  const files = generateSitemaps([{ id: "tool & one", category: "design & art" }]);
  const categorySitemap = files.get("sitemap-design%20%26%20art.xml");

  assert.match(categorySitemap, /design%20%26%20art/);
  assert.match(categorySitemap, /tool%20%26%20one/);
  assert.doesNotMatch(categorySitemap, /<lastmod>|2026-/);
  assert.doesNotMatch(files.get("sitemap-index.xml"), /<lastmod>/);
});

test("invalid or duplicate sitemap routes fail explicitly", () => {
  assert.throws(() => generateSitemaps([{ id: "", category: "writing" }]), /non-empty id and category/);
  assert.throws(
    () => generateSitemaps([{ id: "same", category: "writing" }, { id: "same", category: "writing" }]),
    /duplicate tool ids/,
  );
});
