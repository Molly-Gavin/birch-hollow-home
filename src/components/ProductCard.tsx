import { Link } from "react-router";
import type { Product } from "../types";
import { formatPrice } from "../utils/formatPrice";
import AddToCartButton from "./AddToCartButton";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      {/* loading="lazy" waits to download photos until they're near the screen,
          so the page opens faster */}
      <img
        src={product.image}
        alt={product.imageAlt}
        className="product-image"
        loading="lazy"
      />

      <p className="product-category">{product.category}</p>

      <h2 className="product-name">
        <Link to={`/products/${product.id}`}>{product.name}</Link>
      </h2>

      <p className="product-description">{product.description}</p>
      <p className="product-price">{formatPrice(product.priceInCents)}</p>

      <AddToCartButton product={product} />
    </article>
  );
}

export default ProductCard;