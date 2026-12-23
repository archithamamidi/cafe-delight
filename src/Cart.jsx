import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, clearCart, removeFromCart } from "./CartSlice";
import "./Cart.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import QRCode from "react-qr-code";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";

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
   const tax = totalPrice * 0.14; // 14% tax
const platformFee = totalPrice * 0.3;

  // Clear Cart Function
  const handleClearCart = () => {
    dispatch(clearCart());
    toast.success("Cart Cleared Successfully!");
  };

const [customerEmail, setCustomerEmail] = useState("");
const templateParams = {
    order_id: "ORDER123",
    orders: cartItems.map((item) => ({
      name: item.name,
      price: (item.price * item.quantity).toFixed(2),
      units: item.quantity,
    })),
    cost: {
      shipping: platformFee,
      tax: tax,
      total: totalPrice.toFixed(2),
    },
    email: customerEmail,
  };

 let handleCheckout = () => {
  emailjs
    .send(
      "service_5bgaqeb",
      "template_224c1qk",
      templateParams,
      "USqWAuKTx0Nbrwq2T"
    )
    .then((response) => {
      console.log("Email sent successfully:", response);

      // Balloon animation
      const colors = [
        "#ff4d6d",
        "#ffd166",
        "#06d6a0",
        "#4cc9f0",
        "#c77dff",
        "#ff85a1",
      ];

      const balloons = [];

      for (let i = 0; i < 25; i++) {
        const balloon = document.createElement("div");

        balloon.innerHTML = "🎈";
        balloon.style.position = "fixed";
        balloon.style.left = Math.random() * 100 + "vw";
        balloon.style.bottom = "-60px";
        balloon.style.fontSize = "35px";
        balloon.style.zIndex = "99999";
        balloon.style.pointerEvents = "none";
        balloon.style.transition = `transform ${3 + Math.random() * 2}s linear, opacity 1s`;
        
        document.body.appendChild(balloon);
        balloons.push(balloon);

        setTimeout(() => {
          balloon.style.transform = `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
          balloon.style.opacity = "0";
        }, 100);
      }

      setTimeout(() => {
        balloons.forEach((balloon) => balloon.remove());
      }, 6000);

      // SweetAlert
      Swal.fire({
        icon: "success",
        title: "🎈 Order Placed! 🎈",
        text: "Your order has been placed successfully!",
        showConfirmButton: true,
        timer: 5000,
        timerProgressBar: true,
        confirmButtonText: "Track Order",
        confirmButtonColor: "#2563eb",
        showCancelButton: true,
        cancelButtonText: "Close",
        cancelButtonColor: "#ef4444",
      });
    })
    .catch((error) => {
      console.error("Email sending failed:", error);

      Swal.fire({
        icon: "error",
        title: "Email Failed!",
        text: "Unable to send order confirmation email.",
      });
    });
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
		<QRCode value={`upi://pay?pa=6303234060-2@ybl&pn=simi&am=${totalPrice.toFixed(2)}&cu=INR`} />
		<p>UPI ID: Hashitha@upi</p>

    <div>
        <label> 📧 Enter your Gmail to receive order confirmation </label>
        <input
          type="email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>

      <button onClick={handleCheckout}>✅ Checkout & Send Email</button>
    

            

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;