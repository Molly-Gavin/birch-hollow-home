import { Link } from "react-router";
import NewsletterForm from "./NewsletterForm";

// A type for one footer link: the words shown, and where it goes
type FooterLink = {
  label: string;
  to: string;
};

// A type for one column: a heading and its list of links
type FooterSection = {
  heading: string;
  links: FooterLink[];
};

// All the footer links live in one list.
// To add or change a link later, you only edit this list, not the page layout.
const footerSections: FooterSection[] = [
  {
    heading: "Shop",
    links: [
      { label: "All products", to: "/" },
      { label: "Blankets", to: "/?category=blankets" },
      { label: "Kitchen", to: "/?category=kitchen" },
      { label: "Candles", to: "/?category=candles" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Contact and hours", to: "/contact" },
      { label: "Shipping and returns", to: "/shipping" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "Our story", to: "/about" },
      { label: "Accessibility", to: "/accessibility" },
    ],
  },
];

// Worked out once, outside the component, so the footer stays predictable
const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-columns">
        {footerSections.map((section) => (
          // Each column is its own <nav> with a name,
          // so screen reader users can jump straight to "Help" or "Shop"
          <nav
            key={section.heading}
            aria-label={section.heading}
            className="footer-column"
          >
            <h2 className="footer-heading">{section.heading}</h2>
            <ul>
              {section.links.map((link) => (
                <li key={link.label}>
                                    {/* state is a note that travels with the link.
                      It tells the focus hook to jump to the top,
                      even when only the filter changes. */}
                  <Link to={link.to} state={{ moveFocus: true }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* The signup form is a section, not a nav, since it isn't a list of links */}
        <section
          className="footer-column"
          aria-labelledby="newsletter-heading"
        >
          <h2 id="newsletter-heading" className="footer-heading">
            Stay in touch
          </h2>
          <NewsletterForm />
        </section>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} Birch Hollow Home. A demo store, not a real business.
        </p>
        <p>
          Built by Molly Gavin.{" "}
          {/* A regular <a>, not Link, because GitHub is a different website */}
          <a href="https://github.com/Molly-Gavin/birch-hollow-home">
            View the code on GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;