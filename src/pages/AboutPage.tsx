import { Link } from "react-router";

// The "Our story" page. It's mostly text, so it's a simple component
// with no state and no props.
function AboutPage() {
  return (
    // <article> marks this as one complete piece of writing
    <article className="info-page">
      <title>Our story | Birch Hollow Home</title>
      <h1>Our story</h1>

      {/* Reuses the yellow demo box from checkout,
          so nobody mistakes this for a real business */}
      <p className="demo-notice">
        Birch Hollow Home is a made up shop for a practice project. The story
        below is fiction.
      </p>

      <p>
        Birch Hollow Home started at a folding table at a Vermont farmers
        market, with a few hand poured candles and a stack of wool throws.
        Neighbors kept coming back, and the table turned into a small shop.
      </p>

      <p>
        We sell a short list of things we use in our own homes during the long
        winter: warm blankets, sturdy mugs, and candles that smell like the
        woods and the sugarhouse.
      </p>

      {/* h2 headings divide the page into sections.
          Screen reader users can jump between them with one key. */}
      <h2>What we care about</h2>

      <ul>
        <li>Products that last for years, not one season</li>
        <li>Clear prices with no surprise fees at checkout</li>
        <li>A store that works for everyone, including people who use a screen reader or a keyboard</li>
      </ul>

      <h2>Visit or get in touch</h2>

      <p>
        Our hours and contact details are on the{" "}
        <Link to="/contact">Contact and hours</Link> page.
      </p>

      <p>
        <Link to="/">Shop all products</Link>
      </p>
    </article>
  );
}

export default AboutPage;
