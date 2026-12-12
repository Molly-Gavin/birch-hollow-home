// A "type" describes the shape of some data.
// Every product in the store must have exactly these fields.
export type Product = {
  id: string; // unique id; also part of the web address and the photo name
  name: string;
  description: string;
  priceInCents: number; // stored in cents so the math stays exact
  category: "Blankets" | "Kitchen" | "Candles"; // only these three words are allowed
  inStock: boolean;
  image: string; // the photo's file location (Vite fills this in)
  imageAlt: string; // describes the photo for screen reader users
};

// One line in the cart: which product, and how many.
// We store only the id, then look up the full product when needed,
// so the cart never holds an outdated price or name.
export type CartItem = {
  productId: string;
  quantity: number;
};