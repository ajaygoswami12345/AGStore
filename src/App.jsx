import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import Layout from "./Components/Layout/Layout";
import MobileMenu from "./Components/UI/MobileMenu";
import ProtectedRoute from "./Components/Auth/ProtectedRoute";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Checkout from "./pages/Checkout";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFoundPages from "./pages/NotFoundPage";
import PostSingle from "./pages/PostSingle";
import Account from "./pages/Account";

import "./App.css";

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <Router>
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <Routes>
        <Route
          element={
            <Layout
              onToggleMobileMenu={() =>
                setMobileMenuOpen((prev) => !prev)
              }
            />
          }
        >
          {/* PUBLIC */}

          <Route path="/" element={<Home />} />

          <Route
            path="/Product/categories/:category"
            element={<Shop />}
          />

          <Route path="/shop" element={<Shop />} />

          <Route
            path="/shop/:category"
            element={<Shop />}
          />

          <Route
            path="/product/:id"
            element={<Product />}
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route path="/cart" element={<Cart />} />

          <Route
            path="/blog/:id"
            element={<PostSingle />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          {/* PROTECTED */}

          <Route element={<ProtectedRoute />}>
            <Route
              path="/account"
              element={<Account />}
            />
          </Route>

          {/* 404 */}

          <Route
            path="*"
            element={<NotFoundPages />}
          />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;