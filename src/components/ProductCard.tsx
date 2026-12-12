import type { Product } from "../types";
import { formatPrice } from "../utils/formatPrice";

// Props are the inputs a component receives.
// This type says ProductCard must be given exactly one product.
type ProductCardProps = {
  product: Product;
};

// { product } pulls the product out of the props
function ProductCard({ product }: ProductCardProps) {
  return (
    // <article> tells screen readers this is one complete item
    <article className="product-card">
      <p className="product-category">{product.category}</p>
      <h2 className="product-name">{product.name}</h2>
      <p className="product-description">{product.description}</p>
      <p className="product-price">{formatPrice(product.priceInCents)}</p>

      {/* condition ? A : B means "if true show A, otherwise show B".
          A disabled button can't be clicked, and screen readers announce it as unavailable. */}
      {product.inStock ? (
        <button type="button" className="button">
          Add to cart
        </button>
      ) : (
        <button type="button" className="button" disabled>
          Sold out
        </button>
      )}
    </article>
  );
}

export default ProductCard;