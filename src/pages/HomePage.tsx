import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import bannerImage from "../assets/banner.jpg";

function HomePage() {
  return (
    <>
      <title>Shop all | Birch Hollow Home</title>

      <section className="banner">
        {/* alt="" marks the photo as decoration, so screen readers skip it.
            The words on top of it already say what matters. */}
        <img src={bannerImage} alt="" className="banner-image" />

        <div className="banner-text">
          <p className="banner-title">Warm goods for Vermont homes</p>
          <p className="banner-subtitle">
            Blankets, mugs, and candles for the long winter.
          </p>
        </div>
      </section>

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