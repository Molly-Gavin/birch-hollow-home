import { Link } from "react-router";

// A type for one row of the hours table
type StoreHours = {
  days: string;
  hours: string;
};

// The hours live in a list, so changing them later
// means editing this list, not the table code
const storeHours: StoreHours[] = [
  { days: "Monday to Friday", hours: "10 am to 6 pm" },
  { days: "Saturday", hours: "9 am to 5 pm" },
  { days: "Sunday", hours: "11 am to 4 pm" },
];

function ContactPage() {
  return (
    <article className="info-page">
      <title>Contact and hours | Birch Hollow Home</title>
      <h1>Contact and hours</h1>

      <p className="demo-notice">
        This is a demo store. The address, phone number, and email are made up,
        so messages won't reach anyone.
      </p>

      <h2>Get in touch</h2>

      {/* <address> is the HTML element meant for contact details.
          Screen readers and search engines recognize it. */}
      <address className="contact-details">
        <p>
          {/* example.com is a domain set aside for examples, so it's safe to use */}
          Email: <a href="mailto:hello@example.com">hello@example.com</a>
        </p>
        <p>
          {/* 555-01xx numbers are reserved for fiction and never belong to anyone.
              "tel:" lets phones dial the number with one tap. */}
          Phone: <a href="tel:+18025550142">(802) 555-0142</a>
        </p>
        <p>
          12 Maple Street
          <br />
          Stowe, Vermont 05672
        </p>
      </address>

      <h2>Store hours</h2>

      {/* A real table, because hours are data with rows and columns.
          The caption names the table, and the th cells tell screen readers
          which column and row each time belongs to. */}
      <table className="hours-table">
        <caption>Birch Hollow Home store hours</caption>
        <thead>
          <tr>
            <th scope="col">Days</th>
            <th scope="col">Hours</th>
          </tr>
        </thead>
        <tbody>
          {storeHours.map((row) => (
            <tr key={row.days}>
              {/* scope="row" means "this cell names the whole row" */}
              <th scope="row">{row.days}</th>
              <td>{row.hours}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>We're closed on major holidays.</p>

      <h2>Questions about an order?</h2>

      <p>
        See <Link to="/shipping">Shipping and returns</Link> for delivery times
        and how to send something back.
      </p>
    </article>
  );
}

export default ContactPage;