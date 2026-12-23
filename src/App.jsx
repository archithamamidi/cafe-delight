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
import Register from "./Register";
import Login from "./Login";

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

  let user = JSON.parse(localStorage.getItem("loggedInUser"));


  let logoutLogics = () =>{
     // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Refresh page
    window.location.reload();
  }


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

            <Link to="/register">Register</Link>

            {user ? (
              <>
                <span>Welcome {user.email.substring(0,user.email.indexOf('@'))}</span>
		           <button onClick={logoutLogics}>Logout</button>
               </>
            ): (
            <Link to="/login">Login</Link>)}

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

          <Route path="/register" element={<Register />} />

          <Route path="/register" element={<Register />} />

          <Route path="/login" element={<Login />} />


        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;