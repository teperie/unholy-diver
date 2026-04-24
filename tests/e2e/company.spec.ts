import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Company template — homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("page loads with correct title", async ({ page }) => {
    await expect(page).toHaveTitle(/우리 회사/);
  });

  test("hero section renders with heading", async ({ page }) => {
    const hero = page.locator("#hero");
    await expect(hero).toBeVisible();
    await expect(hero.locator("h1")).toContainText("함께 성장하는 기업");
  });

  test("features section renders with items", async ({ page }) => {
    const features = page.locator("#features");
    await expect(features).toBeVisible();
    const items = features.locator("h3");
    await expect(items).toHaveCount(3);
  });

  test("cta section renders", async ({ page }) => {
    const cta = page.locator("#cta");
    await expect(cta).toBeVisible();
    await expect(cta.locator("h2")).toContainText("지금 바로 시작하세요");
  });

  test("contact section renders with form", async ({ page }) => {
    const contact = page.locator("#contact");
    await expect(contact).toBeVisible();
    await expect(page.locator("#contact-form")).toBeVisible();
    await expect(page.locator("#field-name")).toBeVisible();
    await expect(page.locator("#field-email")).toBeVisible();
    await expect(page.locator("#field-message")).toBeVisible();
  });

  test("navigation renders with correct links", async ({ page }) => {
    const nav = page.locator('nav[aria-label="주 메뉴"]');
    await expect(nav).toBeVisible();
    await expect(nav.locator('a[href="#features"]')).toBeVisible();
    await expect(nav.locator('a[href="#contact"]')).toBeVisible();
  });

  test("faq section is hidden (disabled in config)", async ({ page }) => {
    await expect(page.locator("#faq")).not.toBeAttached();
  });
});

test.describe("Company template — blog", () => {
  test("blog index lists posts", async ({ page }) => {
    await page.goto("/blog");
    await expect(page.getByRole("heading", { level: 1, name: "블로그" })).toBeVisible();
    await expect(page.locator("a[href^='/blog/']").first()).toBeVisible();
  });

  test("blog post renders correctly", async ({ page }) => {
    await page.goto("/blog");
    await page.locator("a[href^='/blog/']").first().click();
    await expect(page.locator("article")).toBeVisible();
    await expect(page.locator("article h1")).toBeVisible();
  });
});

test.describe("Company template — accessibility", () => {
  test("homepage has no critical axe violations", async ({ page }) => {
    await page.goto("/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    const critical = results.violations.filter((v) => v.impact === "critical");
    expect(
      critical,
      `Critical a11y violations: ${critical.map((v) => `${v.id}: ${v.description}`).join(", ")}`
    ).toHaveLength(0);
  });

  test("blog index has no critical axe violations", async ({ page }) => {
    await page.goto("/blog");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    const critical = results.violations.filter((v) => v.impact === "critical");
    expect(
      critical,
      `Critical a11y violations: ${critical.map((v) => `${v.id}: ${v.description}`).join(", ")}`
    ).toHaveLength(0);
  });
});
