import { Link } from "react-router";

function AccessibilityPage() {
  return (
    <article className="info-page">
      <title>Accessibility | Birch Hollow Home</title>
      <h1>Accessibility statement</h1>

      <p>
        Birch Hollow Home is a demo store built to work for everyone, including
        people who use a screen reader, a keyboard, screen magnification, or
        captions.
      </p>

      <h2>Our standard</h2>

      <p>
        This site aims to meet the Web Content Accessibility Guidelines (WCAG)
        2.2 at Level AA. WCAG is the most widely used set of rules for
        accessible websites.
      </p>

      <h2>What we've done</h2>

      <ul>
        <li>Every page has its own title and one main heading.</li>
        <li>
          After you move to a new page, focus goes to that page's heading, so
          screen reader users hear where they are.
        </li>
        <li>Everything works with a keyboard, with a clear yellow outline on the focused item.</li>
        <li>Product photos have text descriptions.</li>
        <li>Screen readers announce when an item is added to the cart.</li>
        <li>
          Form fields have visible labels, and error messages explain how to
          fix the problem.
        </li>
        <li>Text and background colors meet WCAG AA contrast.</li>
        <li>The layout adjusts for phones and for zoomed in screens.</li>
      </ul>

      <h2>Known limits</h2>

      {/* An honest statement lists what hasn't been checked yet.
          Claiming "fully accessible" without proof can mislead people. */}
      <ul>
        <li>The site has not had an independent accessibility audit.</li>
        <li>
          It has been tested with a keyboard and with VoiceOver on a Mac, but
          not yet with every screen reader or device.
        </li>
      </ul>

      <h2>Tell us about a problem</h2>

      <p>
        If something on this site doesn't work for you, please let us know on
        the <Link to="/contact">Contact and hours</Link> page. Tell us the page,
        what you were trying to do, and the device or assistive technology you
        use.
      </p>

      {/* A date shows readers how current the statement is */}
      <p>This statement was last reviewed in December 2026.</p>
    </article>
  );
}

export default AccessibilityPage;