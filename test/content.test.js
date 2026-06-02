import assert from "node:assert/strict";
import test from "node:test";
import { tools } from "../lib/tools.js";
import { posts } from "../lib/blog.js";
import { docsPages } from "../lib/docs.js";

test("tools registry is fully shaped", () => {
  for (const tool of tools) {
    assert.ok(tool.slug);
    assert.ok(tool.name);
    assert.ok(tool.title);
    assert.ok(tool.metaDescription);
    assert.ok(tool.sections.length > 0);
    assert.ok(tool.faqs.length > 0);
    assert.ok(tool.cta?.href);
  }
});

test("blog registry contains publishable content", () => {
  for (const post of posts) {
    assert.ok(post.slug);
    assert.ok(post.title);
    assert.ok(post.description);
    assert.ok(post.sections.length > 0);
  }
});

test("docs registry contains ordered pages", () => {
  const orders = docsPages.map((page) => page.order);
  assert.deepEqual([...orders].sort((a, b) => a - b), orders);
});
