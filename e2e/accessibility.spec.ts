import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// The WCAG rule sets to check: levels A and AA, versions 2.0, 2.1, and 2.2.
// Level AA is the standard the accessibility statement promises.
const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// Runs axe on whatever page is showing and fails the test if it finds problems.
// If something fails, the report lists each problem's rule name and the element.
async function expectNoViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
  expect(results.violations).toEqual([]);
}

// Every simple page to scan, with a name for the test report.
// Adding a new page later means adding one line here.
const pagesToScan = [
  { name: "home", path: "/" },
  { name: "filtered home", path: "/?category=candles" },
  { name: "product", path: "/products/stoneware-mug" },
  { name: "empty cart", path: "/cart" },
  { name: "empty checkout", path: "/checkout" },
  { name: "our story", path: "/about" },
  { name: "contact and hours", path: "/contact" },
  { name: "shipping and returns", path: "/shipping" },
  { name: "accessibility statement", path: "/accessibility" },
  { name: "not found", path: "/no-such-page" },
];

test.describe("Accessibility scan", () => {
  // A loop that creates one test per page in the list above
  for (const { name, path } of pagesToScan) {
    test(`${name} page has no WCAG violations`, async ({ page }) => {
      await page.goto(path);

      // Wait until React has drawn the page, so axe scans the real content
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      await expectNoViolations(page);
    });
  }

  // Some pages only show certain things after you do something,
  // so these tests set up that situation first, then scan.

  test("cart with items has no WCAG violations", async ({ page }) => {
    await page.goto("/products/stoneware-mug");
    await page.getByRole("button", { name: "Add to cart" }).click();
    await page.goto("/cart");
    await expect(page.getByRole("spinbutton", { name: "Quantity" })).toBeVisible();

    await expectNoViolations(page);
  });

  test("checkout form with errors showing has no WCAG violations", async ({
    page,
  }) => {
    await page.goto("/products/stoneware-mug");
    await page.getByRole("button", { name: "Add to cart" }).click();
    await page.goto("/checkout");

    // Submit empty, so every error message is on the page when axe checks it
    const form = page.locator("form.checkout-form");
    await form.getByRole("button", { name: "Place order" }).click();
    await expect(form.getByText("Enter your full name")).toBeVisible();

    await expectNoViolations(page);
  });
});