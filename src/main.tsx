import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import CartProvider from "./context/CartProvider";
import "./index.css";
import App from "./App.tsx";

// The "!" tells TypeScript "this element definitely exists".
// index.html always has <div id="root">, so it's safe here.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* basename tells the router where the site lives.
        On your Mac, BASE_URL is "/".
        On GitHub Pages, it's "/birch-hollow-home/".
        Vite fills in the right one automatically. */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      {/* CartProvider wraps the whole app, so every page shares one cart */}
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
);