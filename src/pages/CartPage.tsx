import { Link } from "react-router";
import { products } from "../data/products";
import { useCart } from "../context/useCart";
import { formatPrice } from "../utils/formatPrice";

function CartPage() {
  const { items, updateQuantity, removeFromCart } = useCart();

  // The cart only stores ids and quantities.
  // Here we pair each cart item with its full product details.
  // flatMap lets us skip any item whose product can't be found.
  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? [{ ...item, product }] : [];
  });

  // Add up price x quantity for every line
  const subtotal = lines.reduce(
    (total, line) => total + line.product.priceInCents * line.quantity,
    0,
  );

  // Empty cart: show a message instead of an empty list
  if (lines.length === 0) {
    return (
      <>
        <title>Cart | Birch Hollow Home</title>
        <h1>Your cart</h1>
        <p>Your cart is empty.</p>
        <p>
          <Link to="/">Keep shopping</Link>
        </p>
      </>
    );
  }

  return (
    <>
      <title>Cart | Birch Hollow Home</title>
      <h1>Your cart</h1>

      <ul className="cart-list">
        {lines.map((line) => (
          <li key={line.productId} className="cart-line">
            <div className="cart-line-info">
              <Link
                to={`/products/${line.productId}`}
                className="cart-line-name"
              >
                {line.product.name}
              </Link>
              <span>{formatPrice(line.product.priceInCents)} each</span>
            </div>

            {/* Wrapping the input in a <label> connects them,
                so screen readers say "Quantity" when the box is focused */}
            <label className="cart-quantity">
              Quantity
              <input
                type="number"
                min={1}
                max={99}
                value={line.quantity}
                onChange={(event) => {
                  // Input boxes always give text, so turn it into a number
                  const value = Number(event.target.value);

                  // Ignore blanks and zero so the item doesn't vanish while typing
                  if (value >= 1) {
                    updateQuantity(line.productId, Math.min(value, 99));
                  }
                }}
              />
            </label>

            <span className="cart-line-total">
              {formatPrice(line.product.priceInCents * line.quantity)}
            </span>

            {/* The hidden text makes screen readers say "Remove Stoneware Mug" */}
            <button
              type="button"
              className="button button-secondary"
              onClick={() => removeFromCart(line.productId)}
            >
              Remove
              <span className="visually-hidden"> {line.product.name}</span>
            </button>
          </li>
        ))}
      </ul>

      <p className="cart-subtotal">Subtotal: {formatPrice(subtotal)}</p>

      {/* NEW: Keep shopping on the left, checkout on the right */}
      <div className="cart-actions">
        <Link to="/">Keep shopping</Link>
        <Link to="/checkout" className="button">
          Go to checkout
        </Link>
      </div>
    </>
  );
}

export default CartPage;