import { Link, useParams } from "react-router";
import { products } from "../data/products";
import { formatPrice } from "../utils/formatPrice";

function ProductPage() {
  // useParams reads the changing part of the address.
  // For /products/stoneware-mug, productId is "stoneware-mug".
  const { productId } = useParams();

  // find() returns the first matching product, or undefined if none match
  const product = products.find((item) => item.id === productId);

  // TypeScript knows product might be undefined,
  // so it won't let us use product.name until we handle that case
  if (!product) {
    return (
      <>
        <title>Product not found | Birch Hollow Home</title>
        <h1>Product not found</h1>
        <p>
          <Link to="/">Back to all products</Link>
        </p>
      </>
    );
  }

  return (
    <article className="product-detail">
      <title>{`${product.name} | Birch Hollow Home`}</title>

      <p>
        <Link to="/">Back to all products</Link>
      </p>

      <p className="product-category">{product.category}</p>
      <h1>{product.name}</h1>
      <p className="product-price">{formatPrice(product.priceInCents)}</p>
      <p>{product.description}</p>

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

export default ProductPage;