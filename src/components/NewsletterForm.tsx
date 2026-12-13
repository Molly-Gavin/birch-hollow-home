import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  newsletterSchema,
  type NewsletterFormValues,
} from "../schemas/newsletterSchema";
import FormField from "./FormField";

function NewsletterForm() {
  // Remembers who just signed up, so we can thank them. null means nobody yet.
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
  });

  // Runs only when the email passes the rule.
  // This is a demo, so nothing is actually sent anywhere.
  function onSubmit(values: NewsletterFormValues) {
    setSubscribedEmail(values.email);
    reset(); // empties the box for the next person
  }

  return (
    <>
      <p className="footer-text">
        Get a short email when new products arrive. Demo only: nothing is sent.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="newsletter-form"
      >
        {/* The id is "newsletterEmail", not "email", because the checkout page
            already has a box with id="email". Every id on a page must be unique,
            or labels and screen readers can connect to the wrong box. */}
        <FormField
          id="newsletterEmail"
          label="Email"
          type="email"
          autoComplete="email"
          registration={register("email")}
          error={errors.email?.message}
        />

        <button type="submit" className="button button-light">
          Subscribe
        </button>
      </form>

      {/* role="status" is always on the page, even when empty.
          Screen readers only announce changes to a status area that
          already exists, so it has to be there before the message appears. */}
      <p role="status" className="newsletter-status">
        {subscribedEmail ? `Thanks! ${subscribedEmail} is on the list.` : ""}
      </p>
    </>
  );
}

export default NewsletterForm;