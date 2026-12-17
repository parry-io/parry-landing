// U-033: HSTS preload eligibility of parry-io.com, checked in the source the deploy serves.
// hstspreload.org needs, on the apex: HTTPS, a permanent redirect, and on that HTTPS response
// `max-age >= 31536000; includeSubDomains; preload`. Live check: `curl -sI https://parry-io.com`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const config = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");

test("HSTS header is preload-grade and applies to every path", () => {
  const m = config.match(/"Strict-Transport-Security",\s*value:\s*"([^"]+)"/);
  assert.ok(m, "HSTS header missing from next.config.ts");
  const value = m[1];
  const maxAge = Number(value.match(/max-age=(\d+)/)?.[1] ?? 0);
  assert.ok(maxAge >= 31536000, `max-age ${maxAge} below one year`);
  assert.match(value, /includeSubDomains/);
  assert.match(value, /preload/);
  assert.match(config, /source:\s*"\/\(\.\*\)",\s*\n\s*headers:\s*securityHeaders/);
});

test("the apex redirects permanently to www inside the app", () => {
  const block = config.match(/redirects:\s*async\s*\(\)\s*=>\s*\[([\s\S]*?)\n\s*\],/);
  assert.ok(block, "no redirects() in next.config.ts");
  assert.match(block[1], /type:\s*"host",\s*value:\s*"parry-io\.com"/);
  assert.match(block[1], /destination:\s*"https:\/\/www\.parry-io\.com\/:path\*"/);
  assert.match(block[1], /permanent:\s*true/);
});

test("the legacy Firebase config carries the same header", () => {
  const fb = readFileSync(new URL("../firebase.json", import.meta.url), "utf8");
  assert.match(fb, /max-age=63072000; includeSubDomains; preload/);
});
