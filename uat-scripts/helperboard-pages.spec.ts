import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const SITE = "https://www.jandhtechnology.com";
const SHOTS = "uat-artifacts/helperboard-pages";
const EMAIL = "jarrod@jandhtechnology.com";
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa", "best-practice"];
const VIEWPORTS = [
  { name: "375", width: 375, height: 812 },
  { name: "1440", width: 1440, height: 900 },
];
const LEGAL = [
  { path: "/helperboard/privacy", slug: "privacy", title: "Privacy Policy | HelperBoard | J&H Technology", h1: "HelperBoard Privacy Policy" },
  { path: "/helperboard/terms", slug: "terms", title: "Terms of Service | HelperBoard | J&H Technology", h1: "HelperBoard Terms of Service" },
  { path: "/helperboard/support", slug: "support", title: "Support | HelperBoard | J&H Technology", h1: "HelperBoard Support" },
  {
    path: "/helperboard/delete-account",
    slug: "delete-account",
    title: "Delete your account and data | HelperBoard | J&H Technology",
    h1: "Delete your HelperBoard account and data",
  },
  {
    path: "/helperboard/health-privacy",
    slug: "health-privacy",
    title: "Consumer Health Data Privacy Policy | HelperBoard | J&H Technology",
    h1: "HelperBoard Consumer Health Data Privacy Policy",
  },
];
const CONFIRMED = { path: "/helperboard/confirmed", slug: "confirmed", title: "Email confirmed | HelperBoard | J&H Technology", h1: "Your email is confirmed" };
const ALL = [...LEGAL, CONFIRMED];

if (process.env.VERCEL_OIDC_TOKEN && !BASE.startsWith("http://localhost")) {
  test.use({ extraHTTPHeaders: { "x-vercel-trusted-oidc-idp-token": process.env.VERCEL_OIDC_TOKEN } });
}

test.describe("helperboard pages", () => {
  for (const p of LEGAL) {
    test(`${p.slug} renders content, metadata, and related links`, async ({ page }) => {
      const res = await page.goto(`${BASE}${p.path}`);
      expect(res?.status()).toBe(200);
      await expect(page).toHaveTitle(p.title);
      await expect(page.locator("h1")).toHaveText(p.h1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE}${p.path}`);
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
      const main = page.getByRole("main");
      await expect(main.getByRole("link", { name: EMAIL }).first()).toHaveAttribute("href", new RegExp(`^mailto:${EMAIL}`));
      const nav = page.getByRole("navigation", { name: "HelperBoard pages" });
      await expect(nav.locator('[aria-current="page"]')).toHaveAttribute("href", p.path);
      await expect(nav.getByRole("link")).toHaveCount(5);
    });
  }

  for (const p of ALL) {
    for (const vp of VIEWPORTS) {
      test(`${p.slug} has no serious or critical axe violations and no overflow at ${vp.name}px`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(`${BASE}${p.path}`);
        await expect(page.locator("h1")).toHaveText(p.h1);
        const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
        const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
        expect(blocking.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow).toBeLessThanOrEqual(0);
        await page.screenshot({ path: `${SHOTS}/${p.slug}-${vp.name}.png`, fullPage: true });
      });
    }
  }

  test("terms show the app's policy version 2026-12-08", async ({ page }) => {
    await page.goto(`${BASE}/helperboard/terms`);
    const header = page.getByRole("main").locator("header");
    await expect(header).toContainText("Version: 2026-12-08");
    await expect(header).toContainText("Effective Date: December 8, 2026");
    await expect(page.getByRole("heading", { level: 2, name: /^13\.\s*Contact Information$/ })).toBeVisible();
    await expect(page.getByRole("main")).toContainText(
      "Payments are processed through the Apple App Store or the Google Play Store.",
    );
  });

  test("privacy is the full policy, effective December 11, 2026, quoting the 2026-12-08 consent", async ({ page }) => {
    await page.goto(`${BASE}/helperboard/privacy`);
    const main = page.getByRole("main");
    await expect(main.locator("header")).toContainText("Effective Date: December 11, 2026");
    const sections = [
      "Summary",
      "What we collect",
      "Crash reports",
      "Service providers",
      "What we don't do",
      "Health information",
      "Deleting your data",
      "Children",
      "Changes",
      "Contact",
    ];
    for (const [i, name] of sections.entries()) {
      await expect(main.getByRole("heading", { level: 2, name: new RegExp(`^${i + 1}\\.\\s*${name}$`) })).toBeVisible();
    }
    await expect(main).toContainText("(version 2026-12-08)");
    await expect(main).toContainText("I agree to the Terms of Service and Privacy Policy, and I'm 18 or older.");
    await expect(main).toContainText("HelperBoard never sells your information and never uses it for advertising.");
    await expect(main).toContainText("We complete the request within 30 days");
    await expect(main).toContainText("welcome@jandhtechnology.com");
    await expect(main).not.toContainText(/HIPAA[\s-]*(compliant|compliance|certified|secure)/i);
  });

  test("no HelperBoard page shows an app banner", async ({ page }) => {
    for (const p of ALL) {
      await page.goto(`${BASE}${p.path}`);
      await expect(page.locator('meta[name="apple-itunes-app"]')).toHaveCount(0);
    }
    await page.goto(`${BASE}/coffee-tasting/privacy`);
    await expect(page.locator('meta[name="apple-itunes-app"]')).toHaveCount(1);
  });

  test("delete-account gives the in-app steps, what is deleted, and the email route", async ({ page }) => {
    await page.goto(`${BASE}/helperboard/delete-account`);
    const main = page.getByRole("main");
    await expect(main).toContainText("J & H Technology LLC");
    await expect(main).toContainText("Open HelperBoard and go to the You tab.");
    await expect(main).toContainText("Type DELETE to confirm, then tap Delete Account.");
    for (const item of ["your account and your profile", "the consents you gave in HelperBoard", "photos and files you uploaded"]) {
      await expect(main.getByRole("listitem").filter({ hasText: item })).toHaveCount(1);
    }
    await expect(main.getByRole("link", { name: EMAIL })).toHaveAttribute(
      "href",
      `mailto:${EMAIL}?subject=HelperBoard%20account%20deletion%20request`,
    );
    await expect(main).toContainText("complete the request within 30 days");
    await expect(main.locator("header")).toContainText("Effective Date: December 11, 2026");
  });

  test("the five pages link to each other", async ({ page }) => {
    await page.goto(`${BASE}/support`);
    await page.getByRole("main").getByRole("link", { name: "HelperBoard support", exact: true }).click();
    await expect(page).toHaveURL(/\/helperboard\/support$/);
    const nav = () => page.getByRole("navigation", { name: "HelperBoard pages" });
    for (const [label, path, h1] of [
      ["Delete Account", "/helperboard/delete-account", LEGAL[3].h1],
      ["Privacy Policy", "/helperboard/privacy", LEGAL[0].h1],
      ["Consumer Health Data Privacy Policy", "/helperboard/health-privacy", LEGAL[4].h1],
      ["Terms of Service", "/helperboard/terms", LEGAL[1].h1],
      ["Support", "/helperboard/support", LEGAL[2].h1],
    ]) {
      await nav().getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.locator("h1")).toHaveText(h1);
    }
    await page.goto(`${BASE}/helperboard/terms`);
    await page.getByRole("main").getByRole("link", { name: "our Privacy Policy" }).click();
    await expect(page).toHaveURL(/\/helperboard\/privacy$/);
    await page.goto(`${BASE}${CONFIRMED.path}`);
    await nav().getByRole("link", { name: "Terms of Service" }).click();
    await expect(page).toHaveURL(/\/helperboard\/terms$/);
  });

  test("confirmed opens the app, is noindex, and never shows or sends the link it was opened with", async ({ page }) => {
    const secret = "canary-token-0000";
    const sent: string[] = [];
    page.on("request", (r) => {
      if (r.url().includes(secret) || (r.headers().referer ?? "").includes(secret)) sent.push(r.url());
    });
    const res = await page.goto(`${BASE}${CONFIRMED.path}?code=${secret}&type=signup#access_token=${secret}&refresh_token=${secret}`);
    expect(res?.status()).toBe(200);
    expect(res?.headers()["referrer-policy"]).toBe("no-referrer");
    await expect(page).toHaveTitle(CONFIRMED.title);
    await expect(page.locator("h1")).toHaveText(CONFIRMED.h1);
    await expect(page.getByRole("main")).toContainText("Open HelperBoard and sign in.");
    await expect(page.getByRole("link", { name: "Open HelperBoard" })).toHaveAttribute("href", "careshift://");
    await expect(page.getByRole("main")).toContainText("open HelperBoard on your phone and sign in there");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
    await expect(page.locator('meta[name="referrer"]')).toHaveAttribute("content", "no-referrer");
    expect(await page.content()).not.toContain(secret);
    await page.getByRole("navigation", { name: "HelperBoard pages" }).getByRole("link", { name: "Support" }).click();
    await expect(page).toHaveURL(/\/helperboard\/support$/);
    expect(sent.filter((u) => !u.startsWith(`${BASE}${CONFIRMED.path}?`))).toEqual([]);
  });

  test("every old /careshift URL permanently redirects to its /helperboard page", async ({ request }) => {
    for (const p of ALL) {
      const old = p.path.replace("/helperboard/", "/careshift/");
      const res = await request.get(`${BASE}${old}?a=1&b=two`, { maxRedirects: 0 });
      expect(res.status(), old).toBe(308);
      expect(res.headers().location, old).toBe(`${p.path}?a=1&b=two`);
    }
  });

  test("the old confirmation link lands on /helperboard/confirmed with its query and hash intact", async ({ page }) => {
    const res = await page.goto(`${BASE}/careshift/confirmed?code=abc&type=signup#access_token=xyz`);
    expect(res?.status()).toBe(200);
    expect(page.url()).toBe(`${BASE}/helperboard/confirmed?code=abc&type=signup#access_token=xyz`);
    await expect(page.locator("h1")).toHaveText(CONFIRMED.h1);
    await expect(page.getByRole("link", { name: "Open HelperBoard" })).toHaveAttribute("href", "careshift://");
    expect(await page.content()).not.toContain("xyz");
  });

  test("sitemap lists the four public pages and not the confirmation page", async ({ request }) => {
    const xml = await (await request.get(`${BASE}/sitemap.xml`)).text();
    for (const p of LEGAL) expect(xml).toContain(`<loc>${SITE}${p.path}</loc>`);
    expect(xml).not.toContain("/helperboard/confirmed");
  });
});
