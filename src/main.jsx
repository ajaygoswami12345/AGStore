import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import "../src/assets/css/custom.css";
import "../src/assets/css/styles.css";
import "swiper/css/bundle";

import App from "./App.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";

import { CartProvider } from "./context/CartContext";
import AuthProvider from "./context/AuthProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </ErrorBoundary>
  </StrictMode>
);