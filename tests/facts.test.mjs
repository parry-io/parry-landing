// U-053: the site and its fact file agree (facts/site-facts.json). Every fact must be stated on
// each page listed for it, and no page may state what the fact rules out. Text is compared with
// JSX tags removed and whitespace collapsed, so line wrapping in the source does not matter.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ROOT = new URL("../", import.meta.url);
const { facts } = JSON.parse(readFileSync(new URL("facts/site-facts.json", ROOT), "utf8"));

const flat = (path) =>
  readFileSync(new URL(path, ROOT), "utf8")
    .replace(/&rsquo;/g, "’")
    .replace(/\{" "\}/g, " ")
    .replace(/\s+/g, " ");

const text = (path) => {
  const raw = flat(path);
  // Keep the raw form too: some facts are attributes (Meta) or config, not prose.
  return raw + " \u0000 " + raw.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
};

test("the fact file is well formed", () => {
  assert.ok(facts.length > 0);
  const ids = new Set();
  for (const f of facts) {
    assert.ok(f.id && f.value && f.pages, JSON.stringify(f));
    assert.ok(!ids.has(f.id), `duplicate fact ${f.id}`);
    ids.add(f.id);
  }
});

for (const f of facts) {
  test(`fact ${f.id}: stated where promised`, () => {
    for (const [page, phrases] of Object.entries(f.pages)) {
      const t = text(page);
      for (const p of phrases) assert.ok(t.includes(p), `${page} no longer says "${p}" (${f.id}: ${f.value})`);
    }
  });
  if (f.never) {
    test(`fact ${f.id}: nothing contradicts it`, () => {
      for (const [page, phrases] of Object.entries(f.never)) {
        const t = text(page);
        for (const p of phrases) assert.ok(!t.includes(p), `${page} says "${p}", which contradicts ${f.id}: ${f.value}`);
      }
    });
  }
}
