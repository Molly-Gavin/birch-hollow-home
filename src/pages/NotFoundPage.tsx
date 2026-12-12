import { Link } from "react-router";

function NotFoundPage() {
  return (
    <>
      <title>Page not found | Birch Hollow Home</title>
      <h1>Page not found</h1>
      <p>
        <Link to="/">Go to the shop</Link>
      </p>
    </>
  );
}

export default NotFoundPage;