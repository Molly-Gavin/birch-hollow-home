import { Link } from "react-router";
import type { Product } from "../types";
import { formatPrice } from "../utils/formatPrice";
import AddToCartButton from "./AddToCartButton";

// Props are the inputs a component receives.
// This type says ProductCard must be given exactly one product.
type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <p className="product-category">{product.category}</p>

      <h2 className="product-name">
        {/* Backticks build text with a value inside it:
            this makes "/products/stoneware-mug" for the mug */}
        <Link to={`/products/${product.id}`}>{product.name}</Link>
      </h2>

      <p className="product-description">{product.description}</p>
      <p className="product-price">{formatPrice(product.priceInCents)}</p>

      {/* The shared button handles both "Add to cart" and "Sold out" */}
      <AddToCartButton product={product} />
    </article>
  );
}

export default ProductCard;