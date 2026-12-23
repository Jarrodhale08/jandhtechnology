import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AppPageView } from "../components/apps/AppPage";
import { appStoreLink, appStoreUrl, getApp, sameAsUrls } from "../lib/apps";
import { metadata } from "../app/dear-kiddo/page";

const STORE = "https://apps.apple.com/app/id6850465858";

function renderLive(): string {
  const app = getApp("dear-kiddo");
  const was = app.iosStatus;
  app.iosStatus = "live";
  try {
    return renderToStaticMarkup(createElement(AppPageView, { slug: "dear-kiddo" }));
  } finally {
    app.iosStatus = was;
  }
}

const storeHrefs = (html: string) =>
  [...html.matchAll(/href="([^"]*apps\.apple\.com\/app\/id6850465858[^"]*)"/g)].map((m) => m[1].replaceAll("&amp;", "&"));

test("/dear-kiddo sets the Smart App Banner on that route", () => {
  assert.deepEqual(metadata.other, { "apple-itunes-app": "app-id=6850465858" });
  assert.equal(metadata.itunes, undefined);
});

test("while Dear Kiddo is coming soon, the page has no App Store links", () => {
  assert.deepEqual(storeHrefs(renderToStaticMarkup(createElement(AppPageView, { slug: "dear-kiddo" }))), []);
});

test("once live, every App Store link on /dear-kiddo carries a distinct campaign token per placement", () => {
  const hrefs = storeHrefs(renderLive());
  assert.deepEqual(hrefs.sort(), [
    `${STORE}?ct=jh-site-dear-kiddo-faq&mt=8`,
    `${STORE}?ct=jh-site-dear-kiddo-footer&mt=8`,
    `${STORE}?ct=jh-site-dear-kiddo-hero&mt=8`,
  ]);
  for (const h of hrefs) assert.ok(new URL(h).searchParams.get("ct"), h);
});

test("campaign tokens go only on links people click, never on the canonical listing URL", () => {
  const live = { ...getApp("dear-kiddo"), iosStatus: "live" as const };
  assert.equal(appStoreUrl(live), STORE);
  assert.deepEqual(sameAsUrls(live), [STORE]);
  assert.equal(appStoreLink(live, "apps-index"), `${STORE}?ct=jh-site-dear-kiddo-apps-index&mt=8`);
  const plain = getApp("repairradar");
  assert.equal(appStoreLink(plain, "hero"), appStoreUrl(plain));
});
