// test runs a test; expect checks that something is true
import { test, expect } from "@playwright/test";

// describe groups related tests under one name in the report
test.describe("Home page", () => {
  test("shows the heading and all six products", async ({ page }) => {
    // "/" uses the baseURL from playwright.config.ts: localhost:5173
    await page.goto("/");

    // The browser tab title
    await expect(page).toHaveTitle("Shop all | Birch Hollow Home");

    // level: 1 means an <h1>. Finding headings by role is how screen readers find them.
    await expect(
      page.getByRole("heading", { level: 1, name: "Shop all" }),
    ).toBeVisible();

    // Each product is one list item in the grid
    await expect(page.locator(".product-grid > li")).toHaveCount(6);
  });

  test("filters products by category", async ({ page }) => {
    await page.goto("/");

    // The footer also has a "Candles" link. Playwright stops with an error
    // if a search matches more than one thing (called "strict mode"),
    // so we look only inside the filter menu, using its aria-label.
    const filters = page.getByRole("navigation", {
      name: "Product categories",
    });
    const candlesLink = filters.getByRole("link", { name: "Candles" });

    await candlesLink.click();

    // The address, heading, product count, and result text should all update.
    // /\?category=candles/ is a pattern meaning "the address contains ?category=candles"
    await expect(page).toHaveURL(/\?category=candles/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Candles" }),
    ).toBeVisible();
    await expect(page.locator(".product-grid > li")).toHaveCount(2);
    await expect(page.getByText("Showing 2 products")).toBeVisible();

    // The selected filter tells screen readers it's the current one
    await expect(candlesLink).toHaveAttribute("aria-current", "page");
  });

  test("shows sold out items with a disabled button", async ({ page }) => {
    await page.goto("/");

    // filter({ hasText }) narrows the six cards down to the one we want
    const card = page
      .getByRole("article")
      .filter({ hasText: "Maple Cutting Board" });

    await expect(card.getByRole("button", { name: "Sold out" })).toBeDisabled();
  });

  test("opens a product page from its card", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("link", { name: "Stoneware Mug" }).click();

    // The $ at the end means the address must end right there
    await expect(page).toHaveURL(/\/products\/stoneware-mug$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Stoneware Mug" }),
    ).toBeVisible();
    await expect(page.getByText("$24.00")).toBeVisible();
  });

  test("shows a not found page for unknown addresses", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");

    await expect(
      page.getByRole("heading", { level: 1, name: "Page not found" }),
    ).toBeVisible();
  });
});