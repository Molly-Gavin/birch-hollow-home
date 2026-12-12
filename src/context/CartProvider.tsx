import { useEffect, useState, type ReactNode } from "react";
import { CartContext } from "./CartContext";
import type { CartItem } from "../types";

// The name the cart is saved under in the browser's storage
const STORAGE_KEY = "birch-hollow-cart";

// Reads the saved cart when the site loads.
// Returns an empty cart if nothing is saved or the saved data is broken.
function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return [];
    }

    // "unknown" means TypeScript won't let us use this
    // until we've checked what it actually is
    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return [];
    }

    // "item is CartItem" is a type guard: only items that pass
    // these checks are kept, and TypeScript then trusts they're CartItems
    return parsed.filter(
      (item): item is CartItem =>
        typeof item?.productId === "string" &&
        typeof item?.quantity === "number" &&
        item.quantity >= 1,
    );
  } catch {
    // Broken data or storage turned off: start with an empty cart
    return [];
  }
}

// ReactNode means "anything React can display"
type CartProviderProps = {
  children: ReactNode;
};

function CartProvider({ children }: CartProviderProps) {
  // Passing loadCart (without parentheses) means React runs it
  // only once, when the site first loads
  const [items, setItems] = useState<CartItem[]>(loadCart);

  // useEffect runs after the cart changes.
  // [items] means "run this again whenever items changes".
  useEffect(() => {
    try {
      // Storage only holds text, so JSON.stringify turns the list into text
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be full or blocked in private browsing.
      // The cart still works; it just won't survive a refresh.
    }
  }, [items]);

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