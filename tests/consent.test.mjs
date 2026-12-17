// SITE-13: no sale or ad sharing, and analytics only after consent (/privacy, home cookie notice).
// Runs the home page's real analytics script (public/home.html) in a fake browser and watches
// what it loads, stores and sends before and after the visitor's choice. The IDs in
// window.PARRY_ANALYTICS are filled with fake values here, so the guard also holds the day
// someone turns GA4, GTM, PostHog or Clarity on.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import vm from "node:vm";

const ROOT = new URL("../", import.meta.url);
const HOME = readFileSync(new URL("public/home.html", ROOT), "utf8");

function analyticsScript() {
  const start = HOME.indexOf("window.PARRY_ANALYTICS = {");
  const end = HOME.indexOf("})(window.PARRY_ANALYTICS);", start);
  assert.ok(start > 0 && end > start, "analytics block not found in public/home.html");
  const src = HOME.slice(start, end + "})(window.PARRY_ANALYTICS);".length);
  // Turn every tracker on, so the test exercises each loader.
  return src.replace(
    /window\.PARRY_ANALYTICS = \{[^}]*\};/,
    "window.PARRY_ANALYTICS = { ga4: 'G-TEST', gtm: 'GTM-TEST', posthogKey: 'phc_test', posthogHost: 'https://eu.i.posthog.com', clarity: 'clr-test', firstParty: '/api/e' };",
  );
}

function fakeBrowser(stored = {}) {
  const net = []; // every script src added and every beacon/fetch sent
  const writes = []; // every storage write
  const store = (name, init) => {
    const m = new Map(Object.entries(init));
    return {
      getItem: (k) => (m.has(k) ? m.get(k) : null),
      setItem: (k, v) => { writes.push(`${name}.${k}`); m.set(k, String(v)); },
      removeItem: (k) => m.delete(k),
    };
  };
  const el = () => {
    const e = { set src(v) { net.push(`script:${v}`); }, parentNode: null, async: false };
    e.parentNode = { insertBefore: (n) => n };
    return e;
  };
  const document = {
    createElement: () => el(),
    getElementsByTagName: () => [el()],
    head: { appendChild: () => {} },
    referrer: "",
  };
  const window = {
    location: { pathname: "/", search: "" },
    localStorage: store("localStorage", stored),
    sessionStorage: store("sessionStorage", {}),
    navigator: {
      language: "en",
      sendBeacon: (url) => { net.push(`beacon:${url}`); return true; },
    },
    document,
    innerWidth: 1280,
    innerHeight: 800,
    crypto: { randomUUID: () => "00000000-0000-0000-0000-000000000000" },
    fetch: (url) => { net.push(`fetch:${url}`); return Promise.resolve(); },
    console: { log: () => {} },
    Blob: class { constructor(parts) { this.parts = parts; } },
    URLSearchParams,
    Date,
    String,
    Math,
    Object,
    Array,
    JSON,
  };
  window.window = window;
  const ctx = vm.createContext(window);
  vm.runInContext(analyticsScript(), ctx);
  return { ctx, net, writes };
}

test("before a choice: nothing loads, nothing is sent, nothing is stored", () => {
  const { ctx, net, writes } = fakeBrowser();
  ctx.track("cta_click", { where: "hero" });
  assert.deepEqual(net, []);
  assert.deepEqual(writes, []);
});

test("decline: nothing loads or is sent, and queued events are dropped", () => {
  const { ctx, net, writes } = fakeBrowser();
  ctx.track("cta_click", {});
  ctx.parryConsent("essential");
  ctx.track("cta_click", {});
  assert.deepEqual(net, []);
  assert.deepEqual(writes, ["localStorage.parry_consent"]); // only the choice itself
});

test("a remembered decline stays declined on the next visit", () => {
  const { ctx, net, writes } = fakeBrowser({ parry_consent: "essential" });
  ctx.track("cta_click", {});
  assert.deepEqual(net, []);
  assert.deepEqual(writes, []);
});

test("accept: trackers load and the queued events are sent", () => {
  const { ctx, net } = fakeBrowser();
  ctx.track("cta_click", {});
  assert.deepEqual(net, []);
  ctx.parryConsent("all");
  assert.ok(net.some((n) => n.startsWith("beacon:/api/e")), net.join(", "));
  const scriptHosts = net
    .filter((n) => n.startsWith("script:"))
    .map((n) => new URL(n.slice("script:".length)).hostname);
  const GTM_HOST = "www.googletagmanager.com";
  assert.ok(scriptHosts.some((h) => h === GTM_HOST), net.join(", "));
});

test("advertising consent is never granted, whatever the visitor picks", () => {
  const { ctx } = fakeBrowser();
  ctx.parryConsent("all");
  const consentCalls = ctx.dataLayer
    .map((args) => Array.from(args))
    .filter((a) => a[0] === "consent");
  assert.ok(consentCalls.length >= 2);
  for (const [, , settings] of consentCalls) {
    for (const key of ["ad_storage", "ad_user_data", "ad_personalization"]) {
      assert.notEqual(settings[key], "granted", `${key} granted`);
    }
  }
  const def = consentCalls.find((a) => a[1] === "default")[2];
  for (const key of ["analytics_storage", "ad_storage", "ad_user_data", "ad_personalization"]) {
    assert.equal(def[key], "denied", key);
  }
});

// No advertising or data-broker tag anywhere in what the site serves.
const AD_TAGS = [
  /connect\.facebook\.net|fbq\(/i,
  /doubleclick\.net|googleadservices\.com|googlesyndication\.com/i,
  /snap\.licdn\.com|linkedin\.com\/px/i,
  /analytics\.tiktok\.com|ttq\./i,
  /static\.ads-twitter\.com|twq\(/i,
  /bat\.bing\.com/i,
  /criteo|taboola|outbrain/i,
];

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = new URL(name, dir);
    if (statSync(p).isDirectory()) return files(new URL(`${name}/`, dir));
    return /\.(html|tsx?|jsx?|mjs|txt|json)$/.test(name) ? [p] : [];
  });
}

test("no advertising tags in the served site", () => {
  for (const dir of ["public/", "app/", "components/"]) {
    for (const f of files(new URL(dir, ROOT))) {
      const text = readFileSync(f, "utf8");
      for (const re of AD_TAGS) {
        assert.doesNotMatch(text, re, `${f.pathname} matches ${re}`);
      }
    }
  }
});
