import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { LOCALE_COOKIE } from "../src/config/constants";

test.describe("smoke", () => {
  test("home page renders", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page.locator("main")).toBeVisible();
  });

  test("login page renders", async ({ page }) => {
    const response = await page.goto("/login");
    expect(response?.status()).toBe(200);
  });

  test("protected route without a session redirects to /login", async ({ page }) => {
    await page.goto("/teacher");
    await expect(page).toHaveURL(/\/login\?next=%2Fteacher/);
  });

  test("home page has no serious accessibility violations", async ({ page }) => {
    await page.goto("/");
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious, JSON.stringify(serious.map((v) => v.id))).toEqual([]);
  });
});

test.describe("public pages", () => {
  for (const path of [
    "/about",
    "/contact",
    "/news",
    "/news/new-website",
    "/programs/wetat",
    "/register?group=wetat&program=faith",
  ]) {
    test(`${path} renders without serious accessibility violations`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa"])
        .analyze();
      const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious, JSON.stringify(serious.map((v) => v.id))).toEqual([]);
    });
  }

  test("about page shows every section in Amharic and English", async ({ page }) => {
    const sections = {
      am: ["ታሪካችን እና የጉዞ ሂደት", "ተልዕኮ እና ራዕይ", "ፍኖተ ሎዛ ሰንበት ትምህርት ቤት"],
      en: ["Our history and journey", "Mission and vision", "Fenote Loza Sunday School"],
    };
    await page.goto("/about");
    await expect(page.locator("main h2")).toHaveText(sections.am);
    await page.context().addCookies([{ name: LOCALE_COOKIE, value: "en", url: page.url() }]);
    await page.reload();
    await expect(page.locator("main h2")).toHaveText(sections.en);
  });

  test("unknown programme groups and news are 404", async ({ page }) => {
    for (const path of ["/programs/nope", "/news/nope"]) {
      expect((await page.goto(path))?.status(), path).toBe(404);
    }
  });

  test("registration menu opens, closes on Escape and leads to the programmes", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) await page.locator("[aria-controls=public-mobile-menu]").click();
    const nav = page.getByRole("navigation");
    const toggle = nav.getByRole("button", { name: "ምዝገባ" });
    const youth = nav.getByRole("link", { name: "የወጣቶች መመዝገቢያ" });
    await toggle.click();
    await expect(youth).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(youth).toBeHidden();
    await toggle.click();
    await youth.click();
    await expect(page).toHaveURL(/\/programs\/wetat$/);
    await expect(nav.getByRole("link", { name: "ዜና" })).toBeVisible({ visible: !isMobile });
  });
});
