import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import {
  CARESHIFT_EMAIL_DELETION_DAYS,
  CARESHIFT_POLICY_VERSION,
  CARESHIFT_PRIVACY_DATE,
  DELETE_ACCOUNT_LOSES,
  NOT_A_COVERED_ENTITY,
  PRIVACY_DATA_TYPES,
  PRIVACY_NEVER_SELLS,
  SIGN_UP_CONSENT,
  TERMS_PAGE,
  TERMS_SECTIONS,
  WEB_STORE_ACCOUNT,
  WEB_STORE_NAME,
} from "../lib/careshift";

const sha256 = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");
const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// Pinned from the CareShift app at policy version 2026-12-08. The consent hash
// is the one the app's migration seeds in policy_versions (the server refuses
// any other); the Terms hash is JSON.stringify(SECTIONS) of app/settings/terms.tsx
// with its iOS store wording. A new app policy version means updating both.
const APP_SIGN_UP_CONSENT_SHA256 = "a8b7c01242a0fbb0c803580b6533f7cc62d7fbb50222c21695baff012919f5aa";
const APP_TERMS_SECTIONS_SHA256 = "3364fa58ee58fa204c8d3a0c62386304dac4bcfa867f61bed841e69ae5786c07";

// The only sentences that may mention HIPAA (the app's src/legal/approvedHipaaSentences.ts).
const APPROVED_HIPAA_SENTENCES = [
  "CareShift is not a medical service and is not covered by HIPAA",
  "Not covered by HIPAA. Not a medical device.",
  "CareShift is not a HIPAA covered entity or business associate, and information you put in the app is not protected health information under HIPAA.",
  "We don't sign Business Associate Agreements.",
  "Health care providers, health plans and their business associates must not use CareShift to create, receive, keep or send protected health information under HIPAA.",
];

const PAGES = ["privacy", "terms", "support", "delete-account", "confirmed"].map((p) => `app/careshift/${p}/page.tsx`);

test("the web policy is the app's version 2026-12-08", () => {
  assert.equal(CARESHIFT_POLICY_VERSION, "2026-12-08");
  assert.match(read("app/careshift/terms/page.tsx"), /version=\{CARESHIFT_POLICY_VERSION\}/, "Terms header shows the version");
  assert.match(
    read("app/careshift/privacy/page.tsx"),
    /\(version \{CARESHIFT_POLICY_VERSION\}\):[\s\S]*\{SIGN_UP_CONSENT\}/,
    "the privacy policy quotes the sign-up consent with its version",
  );
});

test("the privacy policy is effective 2026-12-11 and email deletion takes at most 30 days on both pages", () => {
  assert.equal(CARESHIFT_PRIVACY_DATE, "December 11, 2026");
  assert.equal(CARESHIFT_EMAIL_DELETION_DAYS, 30);
  for (const page of ["app/careshift/privacy/page.tsx", "app/careshift/delete-account/page.tsx"]) {
    const src = read(page);
    assert.match(src, /effectiveDate=\{CARESHIFT_PRIVACY_DATE\}/, page);
    assert.match(src, /within\{" "\}\s*\{CARESHIFT_EMAIL_DELETION_DAYS\} days/, page);
  }
});

test("the privacy policy uses the app's own sentences and never claims HIPAA compliance", () => {
  const src = read("app/careshift/privacy/page.tsx");
  for (const title of ["Your Account", "Your Consents", "This Device"]) assert.match(src, new RegExp(`stored\\("${title}"\\)`));
  assert.match(src, /\{PRIVACY_NEVER_SELLS\}/);
  assert.match(src, /\{NOT_A_COVERED_ENTITY\}/);
  assert.ok(APPROVED_HIPAA_SENTENCES.includes(NOT_A_COVERED_ENTITY));
  assert.match(src, /DELETE_ACCOUNT_LOSES\.map/);
  assert.doesNotMatch(src, /HIPAA[\s-]*(compliant|compliance|secure|certified|approved|ready|protected)/i);
});

test("CareShift pages show no app banner", () => {
  assert.match(read("app/careshift/layout.tsx"), /"apple-itunes-app": \[\]/);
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
  assert.equal(PRIVACY_NEVER_SELLS, "CareShift never sells your information and never uses it for advertising.");
  assert.deepEqual([...DELETE_ACCOUNT_LOSES], [
    "your account and your profile",
    "the consents you gave in CareShift",
    "photos and files you uploaded",
  ]);
});

test("no CareShift page mentions HIPAA outside the approved not-covered sentences", () => {
  for (const file of [...PAGES, "app/careshift/layout.tsx", "lib/careshift.ts", "components/careshift/RelatedLinks.tsx"]) {
    let rest = read(file);
    for (const sentence of APPROVED_HIPAA_SENTENCES) rest = rest.split(sentence).join("");
    assert.doesNotMatch(rest, /HIPAA/i, file);
  }
});

test("the confirmed page is noindex, out of the sitemap, and never reads the URL it was opened with", () => {
  const src = read("app/careshift/confirmed/page.tsx");
  assert.match(src, /robots:\s*\{\s*index:\s*false,\s*follow:\s*false/);
  assert.match(src, /href=\{CARESHIFT_APP_URL\}/);
  assert.doesNotMatch(src, /searchParams|useSearchParams|params|location|hash|"use client"|<script/i);
  assert.doesNotMatch(read("app/sitemap.ts"), /careshift\/confirmed/);
  for (const p of ["privacy", "terms", "support", "delete-account"]) {
    assert.match(read("app/sitemap.ts"), new RegExp(`"/careshift/${p}"`));
  }
});
