#!/usr/bin/env node
// U-032: drive /status from a Cloud Monitoring uptime check.
//
// Reads monitoring.googleapis.com/uptime_check/check_passed for one check over the last N days,
// computes the share of passed checks (every region, every 5-minute run), and rewrites
// app/status/measured.json, which app/status/page.tsx renders at build time. Nothing on the
// public site reads Cloud Monitoring: the figure reaches the page only through a reviewed commit.
//
//   TOKEN=$(gcloud auth print-access-token) node scripts/status-from-uptime.mjs \
//     --project <project> --check-id <uptime check id> --host <host> [--days 30] [--write]
//
// Without --write it prints the JSON and changes nothing.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const OUT = new URL("../app/status/measured.json", import.meta.url);

export function formatDay(d) {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Share of passed checks, as the page shows it: four decimals, floored so it never rounds up. */
export function formatUptime(passed, total) {
  if (!Number.isInteger(passed) || !Number.isInteger(total) || total <= 0 || passed < 0 || passed > total) {
    throw new Error(`no usable check results (passed=${passed}, total=${total})`);
  }
  const pct = Math.floor((passed / total) * 100 * 10000) / 10000;
  return `${pct.toFixed(4)}%`;
}

/** Counts passed / total points across every time series of a check_passed response. */
export function countPoints(timeSeries) {
  let passed = 0;
  let total = 0;
  for (const ts of timeSeries ?? []) {
    for (const p of ts.points ?? []) {
      total += 1;
      if (p.value?.boolValue === true) passed += 1;
    }
  }
  return { passed, total };
}

export function measured({ passed, total, start, end, host, project, checkId }) {
  return {
    uptime: formatUptime(passed, total),
    windowStart: formatDay(start),
    windowEnd: formatDay(end),
    monitor: `Google Cloud uptime check against ${host} every 5 minutes from several regions, SSL validated`,
    source: { kind: "cloud-monitoring-uptime-check", project, checkId, checksCounted: total },
  };
}

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
}

async function main() {
  const project = arg("project");
  const checkId = arg("check-id");
  const host = arg("host");
  const days = Number(arg("days", "30"));
  const token = process.env.TOKEN;
  if (!project || !checkId || !host || !token) {
    throw new Error("usage: TOKEN=... status-from-uptime.mjs --project P --check-id C --host H [--days N] [--write]");
  }
  const end = new Date();
  const start = new Date(end.getTime() - days * 86400000);
  const q = new URLSearchParams({
    filter: `metric.type="monitoring.googleapis.com/uptime_check/check_passed" AND metric.label.check_id="${checkId}"`,
    "interval.startTime": start.toISOString(),
    "interval.endTime": end.toISOString(),
    view: "FULL",
  });
  let timeSeries = [];
  let pageToken = "";
  do {
    if (pageToken) q.set("pageToken", pageToken);
    const r = await fetch(`https://monitoring.googleapis.com/v3/projects/${project}/timeSeries?${q}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!r.ok) throw new Error(`Cloud Monitoring answered ${r.status}`);
    const body = await r.json();
    timeSeries = timeSeries.concat(body.timeSeries ?? []);
    pageToken = body.nextPageToken ?? "";
  } while (pageToken);
  const out = measured({ ...countPoints(timeSeries), start, end, host, project, checkId });
  const text = `${JSON.stringify(out, null, 2)}\n`;
  if (process.argv.includes("--write")) writeFileSync(OUT, text);
  process.stdout.write(text);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    process.stderr.write(`${e.message}\n`);
    process.exit(1);
  });
}
