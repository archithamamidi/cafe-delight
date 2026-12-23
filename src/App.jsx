
import React, { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate
} from "react-router-dom";

import "./App.css";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./NonVeg";
import Desserts from "./Desserts";
import Cart from "./Cart";

import { useSelector } from "react-redux";
import Register from "./Register";
import Login from "./Login";

function AppContent() {

  const navigate = useNavigate();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem("loggedInUser"))
  );

  const logoutLogics = () => {

    localStorage.removeItem("loggedInUser");

    setUser(null);

    navigate("/login");
  };

  return (
    <div className="app">

      <nav className="navbar">

        <h2>☕ Cafe Delight</h2>

        <div className="nav-links">

          <Link to="/home">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/desserts">Desserts</Link>
          <Link to="/register">Register</Link>

          {user ? (
            <>
              <span>
                Welcome {user.email.split("@")[0]}
              </span>

              <button onClick={logoutLogics}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}

          <Link to="/cart" className="cart-link">
            🛒 Cart ({totalItems})
          </Link>

        </div>
      </nav>

      <Routes>

        <Route
          path="/"
          element={<Navigate to="/home" replace />}
        />

        <Route path="/home" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<Nonveg />} />
        <Route path="/desserts" element={<Desserts />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/register" element={<Register />} />
        <Route
  path="/login"
  element={
    <Login
      onLogin={(loggedInUser) => setUser(loggedInUser)}
    />
  }
/>

      </Routes>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
