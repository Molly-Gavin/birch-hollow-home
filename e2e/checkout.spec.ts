import { test, expect, type Page, type Locator } from "@playwright/test";

// Puts one mug in the cart from its product page, then goes to checkout
async function startCheckout(page: Page) {
  await page.goto("/products/stoneware-mug");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.goto("/checkout");
}

// The footer's newsletter form also has an "Email" box,
// so every search stays inside the checkout form to avoid matching both.
// "Locator" is Playwright's type for "a way to find something on the page".
function getCheckoutForm(page: Page): Locator {
  return page.locator("form.checkout-form");
}

test.describe("Checkout", () => {
  test("shows a message when the cart is empty", async ({ page }) => {
    await page.goto("/checkout");

    await expect(page.getByText("Your cart is empty.")).toBeVisible();
  });

  test("shows an error for every field when submitted empty", async ({
    page,
  }) => {
    await startCheckout(page);
    const form = getCheckoutForm(page);

    await form.getByRole("button", { name: "Place order" }).click();

    // Every rule from checkoutSchema.ts should show its message
    await expect(form.getByText("Enter your full name")).toBeVisible();
    await expect(form.getByText("Enter an email address")).toBeVisible();
    await expect(form.getByText("Enter your street address")).toBeVisible();
    await expect(form.getByText("Enter your city")).toBeVisible();
    await expect(form.getByText("Enter the 2 letter state code")).toBeVisible();
    await expect(form.getByText("Enter a 5 digit ZIP code")).toBeVisible();
    await expect(form.getByText("Enter the 16 digit card number")).toBeVisible();
    await expect(form.getByText("Enter the expiration date")).toBeVisible();
    await expect(form.getByText("Enter the 3 or 4 digit security code")).toBeVisible();

    // React Hook Form should move the cursor to the first problem
    await expect(form.getByLabel("Full name")).toBeFocused();
  });

  test("connects each error message to its field", async ({ page }) => {
    await startCheckout(page);
    const form = getCheckoutForm(page);

    // A ZIP code that's too short
    const zip = form.getByLabel("ZIP code");
    await zip.fill("123");
    await form.getByRole("button", { name: "Place order" }).click();

    // aria-invalid makes screen readers say "invalid"
    await expect(zip).toHaveAttribute("aria-invalid", "true");

    // The accessible description is what a screen reader reads after the label.
    // This only passes if aria-describedby links the error to the box.
    await expect(zip).toHaveAccessibleDescription("Enter a 5 digit ZIP code");
  });

  test("places an order with valid details", async ({ page }) => {
    await startCheckout(page);
    const form = getCheckoutForm(page);

    // The same test data you typed by hand earlier
    await form.getByLabel("Full name").fill("Test Shopper");
    await form.getByLabel("Email").fill("test@example.com");
    await form.getByLabel("Street address").fill("1 Main Street");
    await form.getByLabel("City").fill("Burlington");
    await form.getByLabel("State").fill("VT");
    await form.getByLabel("ZIP code").fill("05401");
    await form.getByLabel("Card number").fill("4242424242424242");
    await form.getByLabel("Expiration date").fill("08/29");
    await form.getByLabel("Security code").fill("123");

    await form.getByRole("button", { name: "Place order" }).click();

    // The thank you heading should appear and receive focus,
    // so screen reader users hear that the order went through
    const heading = page.getByRole("heading", {
      level: 1,
      name: "Thank you for your order",
    });
    await expect(heading).toBeVisible();
    await expect(heading).toBeFocused();

    await expect(page.getByText("Your order number is")).toBeVisible();

    // The cart should be empty after ordering
    await expect(page.getByRole("link", { name: "Cart (0)" })).toBeVisible();
  });
});