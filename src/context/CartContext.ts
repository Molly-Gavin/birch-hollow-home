import { createContext } from "react";
import type { CartItem } from "../types";

// Everything the cart offers to the rest of the site.
// "(productId: string) => void" describes a function that
// takes a product id and doesn't return anything.
export type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  addToCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
};

// Context lets any component reach the cart without passing it down by hand.
// The <...> tells createContext what type it holds.
// It starts as null, and CartProvider fills it in.
export const CartContext = createContext<CartContextValue | null>(null);