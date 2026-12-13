import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  checkoutSchema,
  type CheckoutFormValues,
} from "../schemas/checkoutSchema";
import FormField from "../components/FormField";
import { useCart } from "../context/useCart";
import { products } from "../data/products";
import { formatPrice } from "../utils/formatPrice";

// What we show after a successful order
type Confirmation = {
  orderNumber: string;
  email: string;
};

// Makes a demo order number from the current time.
// It lives outside the component because it gives a different result
// every time, and React components should stay predictable.
function createOrderNumber(): string {
  return `BH${Date.now().toString().slice(-6)}`;
}

function CheckoutPage() {
  const { items, clearCart } = useCart();

  // null means "no order placed yet"
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  // A ref points at one element on the page, so code can focus it.
  // <HTMLHeadingElement> tells TypeScript it will point at a heading.
  const confirmationHeading = useRef<HTMLHeadingElement>(null);

  // useForm tracks every box on the form.
  // zodResolver tells it to check the boxes using our Zod rules.
  // When someone submits with mistakes, it also moves focus
  // to the first box with an error.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
  });

  // After the order is placed, move focus to the thank you heading,
  // so screen reader users hear that the order went through
  useEffect(() => {
    if (confirmation) {
      confirmationHeading.current?.focus();
    }
  }, [confirmation]);

  // Add up price x quantity for everything in the cart
  const total = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? sum + product.priceInCents * item.quantity : sum;
  }, 0);

  // Runs only when every field passes the rules.
  // A real store would send the order to a payment company here.
  // This demo never sends card details anywhere.
  function onSubmit(values: CheckoutFormValues) {
    setConfirmation({ orderNumber: createOrderNumber(), email: values.email });
    clearCart();
  }

  // ---------- After a successful order ----------
  if (confirmation) {
    return (
      <section className="confirmation">
        <title>Order confirmed | Birch Hollow Home</title>
        {/* tabIndex={-1} lets code focus the heading without adding it to the Tab order */}
        <h1 ref={confirmationHeading} tabIndex={-1}>
          Thank you for your order
        </h1>
        <p>
          Your order number is <strong>{confirmation.orderNumber}</strong>.
        </p>
        <p>
          In a real store, a confirmation email would go to{" "}
          {confirmation.email}. This is a demo, so nothing was sent or charged.
        </p>
        <p>
          <Link to="/">Back to the shop</Link>
        </p>
      </section>
    );
  }

  // ---------- Empty cart ----------
  if (items.length === 0) {
    return (
      <>
        <title>Checkout | Birch Hollow Home</title>
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
        <p>
          <Link to="/">Keep shopping</Link>
        </p>
      </>
    );
  }

  // ---------- The form ----------
  return (
    <>
      <title>Checkout | Birch Hollow Home</title>
      <h1>Checkout</h1>

      <p className="demo-notice">
        This is a demo store. No real orders are placed, and nothing you type
        is sent anywhere. Use the test card number 4242424242424242.
      </p>

      {/* noValidate turns off the browser's own popups,
          which disappear quickly and are hard for many people to read.
          Our error messages stay on the page instead. */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="checkout-form"
      >
        <p>All fields are required.</p>

        {/* fieldset and legend group related boxes.
            Screen readers say "Contact" before each box in this group. */}
        <fieldset>
          <legend>Contact</legend>

          {/* autoComplete lets browsers fill in saved info,
              and it's a WCAG requirement (1.3.5) for personal details */}
          <FormField
            id="fullName"
            label="Full name"
            autoComplete="name"
            registration={register("fullName")}
            error={errors.fullName?.message}
          />

          <FormField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            registration={register("email")}
            error={errors.email?.message}
          />
        </fieldset>

        <fieldset>
          <legend>Shipping address</legend>

          <FormField
            id="address"
            label="Street address"
            autoComplete="street-address"
            registration={register("address")}
            error={errors.address?.message}
          />

          <FormField
            id="city"
            label="City"
            autoComplete="address-level2"
            registration={register("city")}
            error={errors.city?.message}
          />

          <FormField
            id="state"
            label="State"
            hint="2 letters, like VT"
            autoComplete="address-level1"
            maxLength={2}
            registration={register("state")}
            error={errors.state?.message}
          />

          {/* inputMode="numeric" shows a number keypad on phones */}
          <FormField
            id="zip"
            label="ZIP code"
            autoComplete="postal-code"
            inputMode="numeric"
            maxLength={5}
            registration={register("zip")}
            error={errors.zip?.message}
          />
        </fieldset>

        <fieldset>
          <legend>Payment (demo only)</legend>

          {/* autoComplete="off" on card boxes stops the browser
              from offering a real saved card on a demo site */}
          <FormField
            id="cardNumber"
            label="Card number"
            hint="16 digits, no spaces"
            autoComplete="off"
            inputMode="numeric"
            maxLength={16}
            registration={register("cardNumber")}
            error={errors.cardNumber?.message}
          />

          <FormField
            id="expiry"
            label="Expiration date"
            hint="MM/YY, like 08/29"
            autoComplete="off"
            maxLength={5}
            registration={register("expiry")}
            error={errors.expiry?.message}
          />

          <FormField
            id="cvc"
            label="Security code"
            hint="3 or 4 digits on the back of the card"
            autoComplete="off"
            inputMode="numeric"
            maxLength={4}
            registration={register("cvc")}
            error={errors.cvc?.message}
          />
        </fieldset>

        <p className="checkout-total">Order total: {formatPrice(total)}</p>

        <button type="submit" className="button">
          Place order
        </button>
      </form>
    </>
  );
}

export default CheckoutPage;