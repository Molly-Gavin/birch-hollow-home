import { Link, useSearchParams } from "react-router";
import { products } from "../data/products";
import type { Product } from "../types";
import ProductCard from "../components/ProductCard";
import bannerImage from "../assets/banner.jpg";

// Product["category"] reuses the type from types.ts,
// so only the three real categories are allowed in this list
const categories: Product["category"][] = ["Blankets", "Kitchen", "Candles"];

function HomePage() {
  // Reads the part of the address after the "?"
  // For /?category=candles, this gives "candles"
  const [searchParams] = useSearchParams();
  const requested = searchParams.get("category");

  // Only accept a real category. Anything else (a typo, or nothing) shows everything.
  // "?? null" means "if nothing was found, use null".
  const activeCategory =
    categories.find((category) => category.toLowerCase() === requested) ?? null;

  // Show only the matching products, or all of them
  const visibleProducts = activeCategory
    ? products.filter((product) => product.category === activeCategory)
    : products;

  const heading = activeCategory ?? "Shop all";

  return (
    <>
      <title>{`${heading} | Birch Hollow Home`}</title>

      <section className="banner">
        {/* alt="" marks the photo as decoration, so screen readers skip it */}
        <img src={bannerImage} alt="" className="banner-image" />

        <div className="banner-text">
          <p className="banner-title">Warm goods for Vermont homes</p>
          <p className="banner-subtitle">
            Blankets, mugs, and candles for the long winter.
          </p>
        </div>
      </section>

      <h1>{heading}</h1>

      {/* aria-label names this menu for screen readers,
          since the page also has menus in the footer */}
      <nav aria-label="Product categories" className="category-nav">
        <ul>
          <li>
            {/* aria-current="page" tells screen readers which filter is on.
                The CSS also uses it to fill in the active button. */}
            <Link to="/" aria-current={activeCategory === null ? "page" : undefined}>
              All
            </Link>
          </li>

          {categories.map((category) => (
            <li key={category}>
              <Link
                to={`/?category=${category.toLowerCase()}`}
                aria-current={activeCategory === category ? "page" : undefined}
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* role="status" makes screen readers announce the new count
          when someone changes the filter */}
      <p className="result-count" role="status">
        Showing {visibleProducts.length}{" "}
        {visibleProducts.length === 1 ? "product" : "products"}
      </p>

      <ul className="product-grid">
        {visibleProducts.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default HomePage;