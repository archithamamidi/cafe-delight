import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "./CartSlice";
import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <h1>🛒 Your Shopping Cart</h1>

      <h3>Total Items: {totalItems}</h3>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Add your favourite food items to your cart.</p>
        </div>

      ) : (

        <>
          <div className="cart-container">

            {cartItems.map((item) => (

              <div className="cart-card" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-image"
                />

                <div className="cart-details">

                  <h2>{item.name}</h2>

                  <p>Price: ₹{item.price}</p>

                  <div className="cart-quantity">

                    <button
                      onClick={() => dispatch(removeFromCart(item))}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => dispatch(addToCart(item))}
                    >
                      +
                    </button>

                  </div>

                  <h3>
                    Subtotal: ₹{item.price * item.quantity}
                  </h3>

                </div>

              </div>

            ))}

          </div>

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <p>Total Items: {totalItems}</p>

            <h2>Total Amount: ₹{totalPrice}</h2>

            <button className="checkout-btn">
              Proceed to Checkout
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;