// "type Page" brings in the TypeScript type for a Playwright page
import { test, expect, type Page } from "@playwright/test";

// A helper that adds one product from the home page grid.
// Writing it once keeps the tests shorter and easier to read.
async function addProduct(page: Page, productName: string) {
  // Find the card for this product, then the button inside that card
  const card = page.getByRole("article").filter({ hasText: productName });
  await card.getByRole("button", { name: "Add to cart" }).click();
}

test.describe("Cart", () => {
  test("adding a product updates the cart count", async ({ page }) => {
    await page.goto("/");

    // The header link's name includes the count
    await expect(page.getByRole("link", { name: "Cart (0)" })).toBeVisible();

    await addProduct(page, "Stoneware Mug");

    await expect(page.getByRole("link", { name: "Cart (1)" })).toBeVisible();
  });

  test("shows each item, its quantity, and the subtotal", async ({ page }) => {
    await page.goto("/");
    await addProduct(page, "Stoneware Mug");
    await addProduct(page, "Stoneware Mug");
    await addProduct(page, "Balsam Fir Candle");

    await page.getByRole("link", { name: "Cart (3)" }).click();
    await expect(page).toHaveURL(/\/cart$/);

    // Checks the focus fix: after a page change,
    // focus should be on the new page's main heading
    const heading = page.getByRole("heading", { level: 1, name: "Your cart" });
    await expect(heading).toBeVisible();
    await expect(heading).toBeFocused();

    // Narrow down to the mug's row in the cart
    const mugLine = page
      .getByRole("listitem")
      .filter({ hasText: "Stoneware Mug" });

    // A number box has the role "spinbutton". Its name comes from its label.
    await expect(
      mugLine.getByRole("spinbutton", { name: "Quantity" }),
    ).toHaveValue("2");

    // exact: true means "only this text, nothing more".
    // Without it, "Subtotal: $48.00" could match too, and the test would stop.
    await expect(mugLine.getByText("$48.00", { exact: true })).toBeVisible();

    // 2 mugs at $24 + 1 candle at $22 = $70
    await expect(page.getByText("Subtotal: $70.00")).toBeVisible();
  });

  test("changing the quantity updates the totals", async ({ page }) => {
    await page.goto("/");
    await addProduct(page, "Stoneware Mug");
    await page.goto("/cart");

    const mugLine = page
      .getByRole("listitem")
      .filter({ hasText: "Stoneware Mug" });

    // fill() replaces whatever is in the box
    await mugLine.getByRole("spinbutton", { name: "Quantity" }).fill("3");

    // 3 mugs at $24 = $72, and the header count follows
    await expect(mugLine.getByText("$72.00", { exact: true })).toBeVisible();
    await expect(page.getByText("Subtotal: $72.00")).toBeVisible();
    await expect(page.getByRole("link", { name: "Cart (3)" })).toBeVisible();
  });

  test("removing the last item shows the empty cart message", async ({
    page,
  }) => {
    await page.goto("/");
    await addProduct(page, "Stoneware Mug");
    await page.goto("/cart");

    // The button's full name comes from the hidden screen reader text
    await page
      .getByRole("button", { name: "Remove Stoneware Mug" })
      .click();

    await expect(page.getByText("Your cart is empty.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Cart (0)" })).toBeVisible();
  });

  test("the cart is still there after a refresh", async ({ page }) => {
    await page.goto("/");
    await addProduct(page, "Sugarhouse Candle");

    // reload() is the same as pressing Command + R
    await page.reload();

    await expect(page.getByRole("link", { name: "Cart (1)" })).toBeVisible();
  });
});