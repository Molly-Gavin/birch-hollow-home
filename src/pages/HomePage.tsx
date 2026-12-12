import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function HomePage() {
  return (
    <>
      {/* React 19 moves this <title> into the browser tab for us.
          A unique title on every page helps screen reader users (WCAG 2.4.2). */}
      <title>Shop all | Birch Hollow Home</title>

      <h1>Shop all</h1>

      <ul className="product-grid">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default HomePage;