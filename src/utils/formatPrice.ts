// Turns cents into a dollar string, for example 2400 becomes "$24.00".
// Kept in its own file so any part of the site can reuse it.
export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}