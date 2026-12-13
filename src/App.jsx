import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";

import "./App.css";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./NonVeg";
import Desserts from "./Desserts";
import Cart from "./Cart";

import { useSelector } from "react-redux";

function App() {

  // Get cart items from Redux
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Calculate total quantity of all food items
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>

      <div className="app">

        {/* Navigation Bar */}

        <nav className="navbar">

          <h2>☕ Cafe Delight</h2>

          <div className="nav-links">

            <Link to="/home">Home</Link>

            <Link to="/veg">Veg</Link>

            <Link to="/nonveg">Non-Veg</Link>

            <Link to="/desserts">Desserts</Link>

            <Link to="/cart" className="cart-link">
              🛒 Cart ({totalItems})
            </Link>

          </div>

        </nav>

        {/* Website Pages */}

        <Routes>

          <Route path="/" element={<Navigate to="/home" replace />} />

          <Route path="/home" element={<Home />} />

          <Route path="/veg" element={<Veg />} />

          <Route path="/nonveg" element={<Nonveg />} />

          <Route path="/desserts" element={<Desserts />} />

          <Route path="/cart" element={<Cart />} />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;