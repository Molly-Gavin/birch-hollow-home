import { Link, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ShippingPage from "./pages/ShippingPage";
import AccessibilityPage from "./pages/AccessibilityPage";
import NotFoundPage from "./pages/NotFoundPage";
import Footer from "./components/Footer";
import { useCart } from "./context/useCart";
import { useFocusOnPageChange } from "./hooks/useFocusOnPageChange";

function App() {
  // The header shows how many things are in the cart
  const { itemCount } = useCart();

  // Moves focus to the new heading after each page change
  useFocusOnPageChange();

  return (
    <>
      <header className="site-header">
        <Link to="/" className="site-name">
          Birch Hollow Home
        </Link>

        <Link to="/cart" className="cart-link">
          Cart ({itemCount})
        </Link>

        {/* aria-live makes screen readers announce changes to this text */}
        <p className="visually-hidden" aria-live="polite">
          {itemCount} {itemCount === 1 ? "item" : "items"} in cart
        </p>
      </header>

      <main className="page">
        <Routes>
          {/* Shopping pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:productId" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />

          {/* NEW: information pages linked from the footer */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/shipping" element={<ShippingPage />} />
          <Route path="/accessibility" element={<AccessibilityPage />} />

          {/* "*" matches any address not listed above, so it must stay last */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* The footer shows on every page */}
      <Footer />
    </>
  );
}

export default App;
