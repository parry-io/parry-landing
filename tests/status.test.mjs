// U-032: /status shows the figure in app/status/measured.json, which scripts/status-from-uptime.mjs
// computes from a Cloud Monitoring uptime check; the page never hard-codes it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { countPoints, formatUptime, measured } from "../scripts/status-from-uptime.mjs";

const page = readFileSync(new URL("../app/status/page.tsx", import.meta.url), "utf8");
const data = JSON.parse(readFileSync(new URL("../app/status/measured.json", import.meta.url), "utf8"));

test("the page reads measured.json and hard-codes no figure", () => {
  assert.match(page, /import measured from "\.\/measured\.json"/);
  assert.doesNotMatch(page, /uptime: "\d/);
  for (const k of ["uptime", "windowStart", "windowEnd", "monitor"]) assert.equal(typeof data[k], "string", k);
  assert.match(data.uptime, /^\d{2,3}\.\d{4}%$/);
  assert.ok(data.source && typeof data.source.kind === "string", "measured.json names its data source");
});

test("uptime is the share of passed checks, floored, never rounded up", () => {
  assert.equal(formatUptime(9999, 10000), "99.9900%");
  assert.equal(formatUptime(99999999, 100000000), "99.9999%");
  assert.equal(formatUptime(2, 3), "66.6666%");
  assert.throws(() => formatUptime(0, 0));
  assert.throws(() => formatUptime(5, 4));
});

test("every point of every region's series is counted", () => {
  const ts = [
    { points: [{ value: { boolValue: true } }, { value: { boolValue: false } }] },
    { points: [{ value: { boolValue: true } }] },
  ];
  assert.deepEqual(countPoints(ts), { passed: 2, total: 3 });
  assert.deepEqual(countPoints(undefined), { passed: 0, total: 0 });
});

test("the generated file names the exact check it was computed from", () => {
  const out = measured({
    passed: 8639, total: 8640, start: new Date("2026-11-17T00:00:00Z"), end: new Date("2026-12-17T00:00:00Z"),
    host: "app.example.test", project: "p", checkId: "c-1",
  });
  assert.equal(out.uptime, "99.9884%");
  assert.equal(out.windowStart, "17 November 2026");
  assert.deepEqual(out.source, { kind: "cloud-monitoring-uptime-check", project: "p", checkId: "c-1", checksCounted: 8640 });
});
