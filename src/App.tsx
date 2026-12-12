import { Link, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useCart } from "./context/useCart";

function App() {
  // The header shows how many things are in the cart
  const { itemCount } = useCart();

  return (
    <>
      <header className="site-header">
        <Link to="/" className="site-name">
          Birch Hollow Home
        </Link>

        <Link to="/cart" className="cart-link">
          Cart ({itemCount})
        </Link>

        {/* aria-live makes screen readers announce changes to this text,
            so blind users hear when something is added. It's hidden on screen
            because sighted users already see the count change. */}
        <p className="visually-hidden" aria-live="polite">
          {itemCount} {itemCount === 1 ? "item" : "items"} in cart
        </p>
      </header>

      <main className="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:productId" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;