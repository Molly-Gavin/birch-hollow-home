import { z } from "zod";

// The signup form only has one rule: the email must look like an email
export const newsletterSchema = z.object({
  email: z.email("Enter an email address, like name@example.com"),
});

// Builds the TypeScript type from the rule above
export type NewsletterFormValues = z.infer<typeof newsletterSchema>;