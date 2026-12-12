// A "type" describes the shape of some data.
// Every product in the store must have exactly these fields.
// "export" lets other files import and use this type.
export type Product = {
  id: string; // unique id; later it becomes part of the web address
  name: string;
  description: string;
  priceInCents: number; // stored in cents so the math stays exact (computers handle 0.1 + 0.2 badly)
  category: "Blankets" | "Kitchen" | "Candles"; // only these three words are allowed
  inStock: boolean; // true or false
};