// U-175: /changelog carries parry's release notes, newest first, in public words only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const page = readFileSync(new URL("../app/changelog/page.tsx", import.meta.url), "utf8");
const dates = [...page.matchAll(/date: "([^"]+)"/g)].map((m) => m[1]);

test("entries run newest first", () => {
  const times = dates.map((d) => Date.parse(d.replace(/\s*\(.*\)$/, "")));
  assert.ok(times.length >= 1 && times.every((t) => !Number.isNaN(t)), dates.join(" | "));
  for (let i = 1; i < times.length; i++) assert.ok(times[i - 1] >= times[i], `${dates[i - 1]} before ${dates[i]}`);
});

test("the newest entry is release 0.1.0 and Last Updated is not older than it", () => {
  assert.match(dates[0], /\(release 0\.1\.0\)$/);
  const updated = page.match(/label="Last Updated" value="([^"]+)"/)[1];
  assert.ok(Date.parse(updated) >= Date.parse(dates[0].replace(/\s*\(.*\)$/, "")), updated);
});

test("no internal ticket, item or PR ids reach the public page", () => {
  assert.doesNotMatch(page, /SCRUM-\d+|\bU-\d{3}\b|\bPR #\d+|#\d{2,}\b/);
});
