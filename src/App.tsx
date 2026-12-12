import { products } from "./data/products";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    // <> and </> group elements without adding an extra box to the page
    <>
      <header className="site-header">
        <p className="site-name">Birch Hollow Home</p>
      </header>

      <main className="page">
        <h1>Shop all</h1>

        {/* A list lets screen readers announce "list, 6 items" */}
        <ul className="product-grid">
          {products.map((product) => (
            <li key={product.id}>
              {/* Passing the product in as a prop */}
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

export default App;