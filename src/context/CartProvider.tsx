import { useState, type ReactNode } from "react";
import { CartContext } from "./CartContext";
import type { CartItem } from "../types";

// ReactNode means "anything React can display"
type CartProviderProps = {
  children: ReactNode;
};

function CartProvider({ children }: CartProviderProps) {
  // The cart starts empty. <CartItem[]> means "a list of CartItems".
  const [items, setItems] = useState<CartItem[]>([]);

  function addToCart(productId: string) {
    // "current" is the cart as it is right now.
    // We build a new list instead of changing the old one,
    // because React only redraws when it gets a new list.
    setItems((current) => {
      const existing = current.find((item) => item.productId === productId);

      // Already in the cart: add one to its quantity
      if (existing) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      // Not in the cart yet: add it with a quantity of 1
      return [...current, { productId, quantity: 1 }];
    });
  }

  function updateQuantity(productId: string, quantity: number) {
    setItems((current) =>
      current.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    );
  }

  function removeFromCart(productId: string) {
    // filter keeps every item except the one being removed
    setItems((current) =>
      current.filter((item) => item.productId !== productId),
    );
  }

  // Total number of things in the cart (two mugs count as 2)
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    // Everything inside this can use the cart
    <CartContext
      value={{ items, itemCount, addToCart, updateQuantity, removeFromCart }}
    >
      {children}
    </CartContext>
  );
}

export default CartProvider;