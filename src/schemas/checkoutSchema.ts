import { z } from "zod";

// A "schema" is a set of rules for what valid form data looks like.
// Each message is what the shopper sees when that rule fails,
// so each one says how to fix the problem, not just that something is wrong.
export const checkoutSchema = z.object({
  // trim() removes extra spaces, so "   " doesn't count as a name
  fullName: z.string().trim().min(1, "Enter your full name"),

  email: z.email("Enter an email address, like name@example.com"),

  address: z.string().trim().min(1, "Enter your street address"),

  city: z.string().trim().min(1, "Enter your city"),

  // regex is a text pattern. This one means "exactly 2 letters".
  state: z
    .string()
    .trim()
    .regex(/^[A-Za-z]{2}$/, "Enter the 2 letter state code, like VT"),

  // "exactly 5 digits"
  zip: z
    .string()
    .trim()
    .regex(/^\d{5}$/, "Enter a 5 digit ZIP code"),

  // "exactly 16 digits". This is a demo, so it only checks the pattern.
  cardNumber: z
    .string()
    .regex(/^\d{16}$/, "Enter the 16 digit card number, numbers only"),

  // "two digit month from 01 to 12, a slash, then two digits"
  expiry: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Enter the expiration date as MM/YY, like 08/29"),

  // "3 or 4 digits"
  cvc: z
    .string()
    .regex(/^\d{3,4}$/, "Enter the 3 or 4 digit security code"),
});

// z.infer builds a TypeScript type from the rules above.
// If you add a field to the schema, this type updates by itself.
export type CheckoutFormValues = z.infer<typeof checkoutSchema>;