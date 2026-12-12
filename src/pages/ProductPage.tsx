import { Link, useParams } from "react-router";
import { products } from "../data/products";
import { formatPrice } from "../utils/formatPrice";
import AddToCartButton from "../components/AddToCartButton";

function ProductPage() {
  // For /products/stoneware-mug, productId is "stoneware-mug"
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);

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
    <>
      <title>{`${product.name} | Birch Hollow Home`}</title>

      <p>
        <Link to="/">Back to all products</Link>
      </p>

      {/* Two columns on wide screens, one column on phones */}
      <div className="product-layout">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="product-detail-image"
        />

        <article className="product-detail">
          <p className="product-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-price">{formatPrice(product.priceInCents)}</p>
          <p>{product.description}</p>
          <AddToCartButton product={product} />
        </article>
      </div>
    </>
  );
}

export default ProductPage;