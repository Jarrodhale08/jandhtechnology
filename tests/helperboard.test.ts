import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import {
  HELPERBOARD_EMAIL_DELETION_DAYS,
  HELPERBOARD_POLICY_VERSION,
  HELPERBOARD_PRIVACY_DATE,
  DELETE_ACCOUNT_LOSES,
  NOT_A_COVERED_ENTITY,
  PRIVACY_DATA_TYPES,
  PRIVACY_NEVER_SELLS,
  SIGN_UP_CONSENT,
  TERMS_PAGE,
  TERMS_SECTIONS,
  WEB_STORE_ACCOUNT,
  WEB_STORE_NAME,
} from "../lib/helperboard";

const sha256 = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");
const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// Pinned from the HelperBoard app at policy version 2026-12-08. The consent hash
// is the one the app's migration seeds in policy_versions (the server refuses
// any other); the Terms hash is JSON.stringify(SECTIONS) of app/settings/terms.tsx
// with its iOS store wording and the product name CareShift renamed HelperBoard
// (sections 11 and 12; no term changed). A new app policy version means updating both.
const APP_SIGN_UP_CONSENT_SHA256 = "a8b7c01242a0fbb0c803580b6533f7cc62d7fbb50222c21695baff012919f5aa";
const APP_TERMS_SECTIONS_SHA256 = "1e7f59b2a169c0b25b76e8c938aad1d8118143c4171b0e4131e41222d847c23b";

// The only sentences that may mention HIPAA (the app's src/legal/approvedHipaaSentences.ts).
const APPROVED_HIPAA_SENTENCES = [
  "HelperBoard is not a medical service and is not covered by HIPAA",
  "Not covered by HIPAA. Not a medical device.",
  "HelperBoard is not a HIPAA covered entity or business associate, and information you put in the app is not protected health information under HIPAA.",
  "We don't sign Business Associate Agreements.",
  "Health care providers, health plans and their business associates must not use HelperBoard to create, receive, keep or send protected health information under HIPAA.",
];

const PAGES = ["privacy", "terms", "support", "delete-account", "confirmed"].map((p) => `app/helperboard/${p}/page.tsx`);

test("the web policy is the app's version 2026-12-08", () => {
  assert.equal(HELPERBOARD_POLICY_VERSION, "2026-12-08");
  assert.match(read("app/helperboard/terms/page.tsx"), /version=\{HELPERBOARD_POLICY_VERSION\}/, "Terms header shows the version");
  assert.match(
    read("app/helperboard/privacy/page.tsx"),
    /\(version \{HELPERBOARD_POLICY_VERSION\}\):[\s\S]*\{SIGN_UP_CONSENT\}/,
    "the privacy policy quotes the sign-up consent with its version",
  );
});

test("the privacy policy is effective 2026-12-11 and email deletion takes at most 30 days on both pages", () => {
  assert.equal(HELPERBOARD_PRIVACY_DATE, "December 11, 2026");
  assert.equal(HELPERBOARD_EMAIL_DELETION_DAYS, 30);
  for (const page of ["app/helperboard/privacy/page.tsx", "app/helperboard/delete-account/page.tsx"]) {
    const src = read(page);
    assert.match(src, /effectiveDate=\{HELPERBOARD_PRIVACY_DATE\}/, page);
    assert.match(src, /within\{" "\}\s*\{HELPERBOARD_EMAIL_DELETION_DAYS\} days/, page);
  }
});

test("the privacy policy uses the app's own sentences and never claims HIPAA compliance", () => {
  const src = read("app/helperboard/privacy/page.tsx");
  for (const title of ["Your Account", "Your Consents", "This Device"]) assert.match(src, new RegExp(`stored\\("${title}"\\)`));
  assert.match(src, /\{PRIVACY_NEVER_SELLS\}/);
  assert.match(src, /\{NOT_A_COVERED_ENTITY\}/);
  assert.ok(APPROVED_HIPAA_SENTENCES.includes(NOT_A_COVERED_ENTITY));
  assert.match(src, /DELETE_ACCOUNT_LOSES\.map/);
  assert.doesNotMatch(src, /HIPAA[\s-]*(compliant|compliance|secure|certified|approved|ready|protected)/i);
});

test("HelperBoard pages show no app banner", () => {
  assert.match(read("app/helperboard/layout.tsx"), /"apple-itunes-app": \[\]/);
});

test("the sign-up consent is the exact text whose hash the app's server accepts", () => {
  assert.equal(sha256(SIGN_UP_CONSENT), APP_SIGN_UP_CONSENT_SHA256);
});

test("the Terms sections are the app's, word for word, apart from naming both stores", () => {
  const asApp = TERMS_SECTIONS.map((s) => ({
    title: s.title,
    paragraphs: s.paragraphs.map((p) => ({
      ...p,
      text: p.text.replace(WEB_STORE_NAME, "the Apple App Store").replace(WEB_STORE_ACCOUNT, "Apple ID"),
    })),
  }));
  assert.equal(sha256(JSON.stringify(asApp)), APP_TERMS_SECTIONS_SHA256);
  assert.equal(TERMS_SECTIONS.length, 12);
  assert.equal(TERMS_PAGE.contactTitle, "13. Contact Information");
});

test("the privacy and delete-account lists match what the app stores and deletes", () => {
  assert.deepEqual(
    PRIVACY_DATA_TYPES.map((d) => d.title),
    ["Your Account", "Your Consents", "This Device"],
  );
  assert.equal(PRIVACY_NEVER_SELLS, "HelperBoard never sells your information and never uses it for advertising.");
  assert.deepEqual([...DELETE_ACCOUNT_LOSES], [
    "your account and your profile",
    "the consents you gave in HelperBoard",
    "photos and files you uploaded",
  ]);
});

test("no HelperBoard page mentions HIPAA outside the approved not-covered sentences", () => {
  for (const file of [...PAGES, "app/helperboard/layout.tsx", "lib/helperboard.ts", "components/helperboard/RelatedLinks.tsx"]) {
    let rest = read(file);
    for (const sentence of APPROVED_HIPAA_SENTENCES) rest = rest.split(sentence).join("");
    assert.doesNotMatch(rest, /HIPAA/i, file);
  }
});

test("the confirmed page is noindex, out of the sitemap, and never reads the URL it was opened with", () => {
  const src = read("app/helperboard/confirmed/page.tsx");
  assert.match(src, /robots:\s*\{\s*index:\s*false,\s*follow:\s*false/);
  assert.match(src, /href=\{HELPERBOARD_APP_URL\}/);
  assert.doesNotMatch(src, /searchParams|useSearchParams|params|location|hash|"use client"|<script/i);
  assert.doesNotMatch(read("app/sitemap.ts"), /helperboard\/confirmed/);
  for (const p of ["privacy", "terms", "support", "delete-account"]) {
    assert.match(read("app/sitemap.ts"), new RegExp(`"/helperboard/${p}"`));
  }
  assert.doesNotMatch(read("app/sitemap.ts"), /careshift/i);
});

test("the old CareShift URLs redirect permanently to the HelperBoard pages", () => {
  assert.match(
    read("next.config.ts"),
    /\{ source: "\/careshift\/:path\*", destination: "\/helperboard\/:path\*", permanent: true \}/,
  );
});
