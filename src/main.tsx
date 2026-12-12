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
    {/* BrowserRouter watches the web address */}
    <BrowserRouter>
      {/* CartProvider wraps the whole app, so every page shares one cart */}
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
);