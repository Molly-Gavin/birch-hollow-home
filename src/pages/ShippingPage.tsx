import { Link } from "react-router";

// A type for one shipping choice
type ShippingOption = {
  name: string;
  time: string;
  cost: string;
};

// Shipping choices live in a list, like the store hours,
// so they're easy to change without touching the table code
const shippingOptions: ShippingOption[] = [
  { name: "Standard", time: "5 to 7 business days", cost: "$6, free on orders over $75" },
  { name: "Express", time: "2 to 3 business days", cost: "$15" },
  { name: "Local pickup in Stowe", time: "Ready in 1 business day", cost: "Free" },
];

function ShippingPage() {
  return (
    <article className="info-page">
      <title>Shipping and returns | Birch Hollow Home</title>
      <h1>Shipping and returns</h1>

      <p className="demo-notice">
        This is a demo store. No orders ship, and these policies are examples.
      </p>

      <h2>Shipping</h2>

      <p>We ship to all 50 states. Orders placed before noon ship the same day.</p>

      {/* Same accessible table pattern as the store hours:
          a caption, column headings, and a heading cell for each row */}
      <table className="hours-table">
        <caption>Shipping options</caption>
        <thead>
          <tr>
            <th scope="col">Option</th>
            <th scope="col">Delivery time</th>
            <th scope="col">Cost</th>
          </tr>
        </thead>
        <tbody>
          {shippingOptions.map((option) => (
            <tr key={option.name}>
              <th scope="row">{option.name}</th>
              <td>{option.time}</td>
              <td>{option.cost}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Returns</h2>

      {/* An ordered list (<ol>) because the steps happen in order.
          Screen readers announce "list, 4 items" and number each step. */}
      <p>You can return unused items within 30 days. Here's how:</p>

      <ol>
        <li>Email us with your order number.</li>
        <li>We'll send a free return label.</li>
        <li>Pack the item in its original packaging if you still have it.</li>
        <li>Drop it off. We'll refund you within 5 business days of receiving it.</li>
      </ol>

      <p>Candles that have been lit can't be returned.</p>

      <h2>Damaged or wrong items</h2>

      <p>
        If something arrives broken or isn't what you ordered,{" "}
        <Link to="/contact">contact us</Link> within 7 days and we'll replace it
        at no cost.
      </p>
    </article>
  );
}

export default ShippingPage;