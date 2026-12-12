import type { Product } from "../types";
import { useCart } from "../context/useCart";

type AddToCartButtonProps = {
  product: Product;
};

function AddToCartButton({ product }: AddToCartButtonProps) {
  // Pull just the addToCart action out of the cart
  const { addToCart } = useCart();

  // Sold out items get a disabled button that can't be clicked
  if (!product.inStock) {
    return (
      <button type="button" className="button" disabled>
        Sold out
      </button>
    );
  }

  return (
    <button
      type="button"
      className="button"
      onClick={() => addToCart(product.id)}
    >
      Add to cart
    </button>
  );
}

export default AddToCartButton;