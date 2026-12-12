import { useContext } from "react";
import { CartContext } from "./CartContext";

// Any component can call useCart() to read or change the cart.
export function useCart() {
  const cart = useContext(CartContext);

  // If a component outside CartProvider tries to use the cart,
  // this gives a clear error instead of a confusing crash
  if (!cart) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return cart;
}