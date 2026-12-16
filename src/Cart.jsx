
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, clearCart, removeFromCart } from "./CartSlice";
import "./Cart.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import QRCode from "react-qr-code";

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

  // Clear Cart Function
  const handleClearCart = () => {
    dispatch(clearCart());
    toast.success("Cart Cleared Successfully!");
  };

  return (
    <div className="cart-page">

      <ToastContainer position="top-right" autoClose={3000} />

      <h1>🛒 Your Shopping Cart</h1>

      <h3>Total Items: {totalItems}</h3>

      {/* Clear Cart Button */}
      {cartItems.length > 0 && (
        <button onClick={handleClearCart}>
          Clear Cart
        </button>
      )}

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

                    <button
                      onClick={() => {
                        dispatch(removeFromCart(item));
                        toast.error(
                          `Product ${item.name} removed from cart successfully!`
                        );
                      }}
                    >
                      Remove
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
            <h4>Scan UPI QR to Pay ₹{totalPrice.toFixed(2)}</h4>
		<QRCode value={`upi://pay?pa=8309940761@axi&pn=arni&am=${totalPrice.toFixed(2)}&cu=INR`} />
		<p>UPI ID: arni@upi</p>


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
