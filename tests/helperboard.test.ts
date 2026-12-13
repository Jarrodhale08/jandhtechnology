import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import {
  HELPERBOARD_EMAIL_DELETION_DAYS,
  HELPERBOARD_HEALTH_PRIVACY_DATE,
  HELPERBOARD_HEALTH_REQUEST_DAYS,
  NO_BUSINESS_ASSOCIATE_AGREEMENTS,
  HELPERBOARD_POLICY_VERSION,
  HELPERBOARD_PRIVACY_DATE,
  HELPERBOARD_TERMS_DATE,
  DELETE_ACCOUNT_LOSES,
  HELD_PHOTO_EXCEPTION,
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

// Pinned from the HelperBoard app at C1 policy version 2026-12-12 (anyone 13 or
// older, in any role). The consent hash is
// the one the app's migration 20261212000050 seeds in policy_versions (the
// server refuses any other); the Terms hash is JSON.stringify(SECTIONS) of
// app/settings/terms.tsx with its iOS store wording. A new app policy version
// means updating both. The Terms hash is from elder-care PR #46 (Plan 9, section
// 13 "Payments in the App", December 13, 2026); the consent is unchanged.
const APP_SIGN_UP_CONSENT_SHA256 = "58a8cc2b996180ccd64163501b8588ba71367d46a1cbcb78f07445a3506089b3";
const APP_TERMS_SECTIONS_SHA256 = "2086fa0a17237629a1a9c3fdc4b2f7d7fc006da45d07ed8bec75b58700af4efa";

// The only sentences that may mention HIPAA (the app's src/legal/approvedHipaaSentences.ts).
const APPROVED_HIPAA_SENTENCES = [
  "HelperBoard is not a medical service and is not covered by HIPAA",
  "Not covered by HIPAA. Not a medical device.",
  "HelperBoard is not a HIPAA covered entity or business associate, and information you put in the app is not protected health information under HIPAA.",
  "We don't sign Business Associate Agreements.",
  "Health care providers, health plans and their business associates must not use HelperBoard to create, receive, keep or send protected health information under HIPAA.",
];

const HEALTH = "app/helperboard/health-privacy/page.tsx";
const PAGES = ["privacy", "health-privacy", "terms", "support", "delete-account", "confirmed"].map((p) => `app/helperboard/${p}/page.tsx`);

test("the web policy is the app's version 2026-12-12", () => {
  assert.equal(HELPERBOARD_POLICY_VERSION, "2026-12-12");
  assert.match(read("app/helperboard/terms/page.tsx"), /version=\{HELPERBOARD_POLICY_VERSION\}/, "Terms header shows the version");
  assert.match(
    read("app/helperboard/privacy/page.tsx"),
    /\(version \{HELPERBOARD_POLICY_VERSION\}\):[\s\S]*\{SIGN_UP_CONSENT\}/,
    "the privacy policy quotes the sign-up consent with its version",
  );
});

test("the privacy policy is effective 2026-12-12 and email deletion takes at most 30 days on both pages", () => {
  assert.equal(HELPERBOARD_PRIVACY_DATE, "December 12, 2026");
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
      text: p.text.replace(WEB_STORE_NAME, "the Apple App Store")
        .replace(WEB_STORE_ACCOUNT, "Apple ID"),
    })),
  }));
  assert.equal(sha256(JSON.stringify(asApp)), APP_TERMS_SECTIONS_SHA256);
  assert.equal(TERMS_SECTIONS.length, 13);
  assert.equal(TERMS_PAGE.contactTitle, "14. Contact Information");
});

// Needs the lawyer review before HelperBoard's first public release.
test("the Terms say Stripe processes card payments, the fees, and that disputes go through Stripe", () => {
  const payments = TERMS_SECTIONS.find((s) => s.title === "13. Payments in the App");
  assert.ok(payments, "section 13 exists");
  const text = payments.paragraphs.map((p) => p.text).join("\n");
  assert.match(text, /Card payments are processed by Stripe, Inc\. \("Stripe"\), not by HelperBoard\./);
  assert.match(text, /J & H Technology LLC is not a party to it, and is not a payment processor, employer or agency\./);
  assert.match(text, /HelperBoard keeps 0\.75%, and Stripe's actual processing fees for that payment are also taken\. Both come out of the caregiver's share/);
  assert.match(text, /When a payment is refunded, HelperBoard gives back its 0\.75% on the refunded amount and the rest comes back from the caregiver's share of that payment; Stripe doesn't return its processing fee on a refund, so that stays with the caregiver\./);
  assert.doesNotMatch(text, /2\.9% \+ 30¢/, "no fixed Stripe rate in the Terms");
  assert.match(text, /Refunds and disputes \(chargebacks\) are handled through Stripe under its rules\./);
  assert.match(text, /A lost dispute is treated like a full refund of the disputed amount: HelperBoard gives back its 0\.75% on it, the rest comes back from the caregiver's share, and Stripe's processing fee and dispute fee are the caregiver's\./);
  assert.match(text, /recovered from the caregiver's future Stripe payouts once HelperBoard turns that on; until then HelperBoard records it/);
  assert.match(text, /Paying outside the app is possible at any time except while a card payment for that invoice is in progress/);
  assert.doesNotMatch(text, /always possible/);
  assert.match(text, /if it charges less, the difference goes back to the caregiver/);
  assert.equal(HELPERBOARD_TERMS_DATE, "December 13, 2026");
  assert.match(read("app/helperboard/terms/page.tsx"), /lastUpdated=\{HELPERBOARD_TERMS_DATE\}/);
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
    // The health policy's section heading, named by the owner's spec for that page.
    if (file === HEALTH) rest = rest.replace('<LegalSection id="hipaa" number="11" title="HIPAA">', "");
    assert.doesNotMatch(rest, /HIPAA/i, file);
  }
});

test("the confirmed page is noindex, out of the sitemap, and never reads the URL it was opened with", () => {
  const src = read("app/helperboard/confirmed/page.tsx");
  assert.match(src, /robots:\s*\{\s*index:\s*false,\s*follow:\s*false/);
  assert.match(src, /href=\{HELPERBOARD_APP_URL\}/);
  assert.doesNotMatch(src, /searchParams|useSearchParams|params|location|hash|"use client"|<script/i);
  assert.doesNotMatch(read("app/sitemap.ts"), /helperboard\/confirmed/);
  for (const p of ["privacy", "health-privacy", "terms", "support", "delete-account"]) {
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

test("HelperBoard is for anyone 13 or older, in any role (owner decision 2026-12-12)", () => {
  assert.equal(
    SIGN_UP_CONSENT,
    "I agree to the Terms of Service and Privacy Policy, and I'm 13 or older.",
  );
  const privacy = read("app/helperboard/privacy/page.tsx").replace(/\s+/g, " ");
  assert.match(privacy, /title="Children"/);
  assert.match(privacy, /Nobody under 13 may use HelperBoard/);
  assert.match(privacy, /If we learn that a child under 13 has signed up, we delete their account/);
  assert.match(privacy, /Nobody&rsquo;s information is ever sold or used for advertising/);
  assert.match(privacy, /\{NOT_A_COVERED_ENTITY\}/);
  const age = TERMS_SECTIONS.find((s) => s.title.startsWith("12."));
  const text = age?.paragraphs.map((p) => p.text).join(" ") ?? "";
  assert.match(text, /You must be 13 or older to use HelperBoard, in any role/);
});

test("no HelperBoard page says 18 or older, under 18, or asks for a parent or guardian", () => {
  const adultsOnly = /\b18\s+(years\s+(of\s+age\s+)?)?(or|and)\s+(older|over|up)\b|\b18\s*\+|at least 18|over 18|adults?\s+(only|18)|for adults|under\s+18|\bguardians?\b/i;
  for (const file of [...PAGES, "app/helperboard/layout.tsx", "lib/helperboard.ts", "components/helperboard/RelatedLinks.tsx"]) {
    assert.doesNotMatch(read(file), adultsOnly, file);
  }
});

test("the consumer health data policy is effective 2026-12-12 with the owner's twelve sections", () => {
  const src = read(HEALTH);
  assert.equal(HELPERBOARD_HEALTH_PRIVACY_DATE, "December 12, 2026");
  assert.match(src, /effectiveDate=\{HELPERBOARD_HEALTH_PRIVACY_DATE\}/);
  const headings = [...src.matchAll(/<LegalSection id="[^"]+" number="(\d+)" title="([^"]+)">/g)].map((m) => `${m[1]}. ${m[2]}`);
  assert.deepEqual(headings, [
    "1. Who this covers",
    "2. The health information we collect",
    "3. Where it comes from",
    "4. Why we use it",
    "5. Who can see it",
    "6. Who we share it with",
    "7. Consent",
    "8. Withdrawing consent",
    "9. Your rights",
    "10. Deletion and backups",
    "11. HIPAA",
    "12. Contact",
  ]);
  assert.equal(HELPERBOARD_HEALTH_REQUEST_DAYS, 45);
  assert.match(src, /within\{" "\}\s*\{HELPERBOARD_HEALTH_REQUEST_DAYS\} days/);
  assert.match(src, /href="\/helperboard\/privacy"/);
  assert.match(src, /href="\/helperboard\/terms"/);
});

test("the health policy uses only the approved HIPAA sentences and never claims to be medical", () => {
  const src = read(HEALTH);
  assert.match(src, /\{NOT_A_COVERED_ENTITY\} \{NO_BUSINESS_ASSOCIATE_AGREEMENTS\}/);
  assert.ok(APPROVED_HIPAA_SENTENCES.includes(NO_BUSINESS_ASSOCIATE_AGREEMENTS));
  assert.doesNotMatch(src, /HIPAA[\s-]*(compliant|compliance|secure|certified|approved|ready|protected)/i);
  const flat = src.replace(/\s+/g, " ");
  assert.match(flat, /HelperBoard is not a medical device and doesn&rsquo;t give medical advice\. In an emergency, call 911\./);
  assert.equal(flat.match(/medical device/g)?.length, 1);
  assert.doesNotMatch(flat, /\b(patients?|clients?|parents?|guardians?)\b/i);
  assert.doesNotMatch(flat, /\b(1[0-24-9]|[2-9]\d)\s+or\s+(older|younger|over|under)\b|under\s+\d+/i);
  for (const s of flat.match(/[^.]*\b(sold|sell|ads|advertising)\b[^.]*\./gi) ?? []) {
    assert.match(s, /\b(never|no)\b/i, s);
  }
});

test("every HelperBoard page links to the consumer health data policy", () => {
  assert.match(read("components/helperboard/RelatedLinks.tsx"), /href: "\/helperboard\/health-privacy", label: "Consumer Health Data Privacy Policy"/);
});

test("every page that says uploaded photos are deleted names the held-photo exception", () => {
  assert.equal(
    HELD_PHOTO_EXCEPTION,
    "The one exception is a photo that matched a known illegal image when it was checked: the law requires us to keep it, out of everyone's view, as evidence for the period the law sets, and then it is deleted.",
  );
  for (const page of ["privacy", "delete-account", "health-privacy"]) {
    assert.match(read(`app/helperboard/${page}/page.tsx`), /\{HELD_PHOTO_EXCEPTION\}/, page);
  }
});

test("the privacy policy says HelperBoard can hold health information and links the health policy", () => {
  const privacy = read("app/helperboard/privacy/page.tsx").replace(/\s+/g, " ");
  assert.match(privacy, /HelperBoard can hold health information when a care circle uses it/);
  assert.match(privacy, /href="\/helperboard\/health-privacy"/);
  assert.doesNotMatch(privacy, /does not ask for health information/);
});
