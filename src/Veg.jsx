import React, { useState } from "react";
import "./Veg.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "./CartSlice";

import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";


function Veg() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [message, setMessage] = useState("");

  const vegItems = [
    {
      id: 1,
      name: "Veg Burger",
      price: 99,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
      description: "Fresh vegetable burger with cheese and vegetables."
    },
    {
      id: 2,
      name: "Veg Pizza",
      price: 199,
      image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
      description: "Delicious pizza topped with fresh vegetables and cheese."
    },
    {
      id: 3,
      name: "French Fries",
      price: 79,
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
      description: "Crispy and golden fried potato fingers."
    },
    {
      id: 4,
      name: "Veg Sandwich",
      price: 89,
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
      description: "Fresh sandwich filled with vegetables and cheese."
    },
    {
      id: 5,
      name: "Paneer Roll",
      price: 129,
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
      description: "Delicious paneer roll with spicy vegetable filling."
    },
    {
      id: 6,
      name: "Veg Biryani",
      price: 149,
      image: "https://teresasrecipes.com/images/b800d021-f2c6-4ff9-a1c0-c12aa4e13bd1.jpg",
      description: "Aromatic vegetable biryani with traditional spices."
    }
  ];

  const handleAdd = (item) => {
    dispatch(addToCart(item));
  };

  const handleRemove = (item) => {
    dispatch(removeFromCart(item));
  };

  return (
    <div className="veg-page">
      <ToastContainer position="top-right" autoClose={2000} />
      <h1>Vegetarian Menu</h1>

      <p className="veg-subtitle">
        Enjoy our delicious vegetarian food!
      </p>

      {message && (
        <div className="success-message">
          {message}
        </div>
      )}

      <div className="veg-food-container">
        {vegItems.map((item) => {
          const cartItem = cartItems.find(
            (cartItem) => cartItem.id === item.id
          );

          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div className="veg-food-card" key={item.id}>
              <div className="veg-image-container">
                <img
                  src={item.image}
                  alt={item.name}
                  className="veg-food-image"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add("image-error");
                  }}
                />
              </div>

              <h2>{item.name}</h2>

              <p className="veg-description">
                {item.description}
              </p>

              <h3>₹{item.price}</h3>

              {quantity > 0 ? (
                <div className="veg-quantity-control">
                  <button onClick={() => handleRemove(item)}>
                    -
                  </button>

                  <span>{quantity}</span>

                  <button onClick={() => handleAdd(item)}>
                    +
                  </button>
                </div>
              ) : (
                <button
                  className="veg-add-button"
                  onClick={() => {handleAdd(item); toast.success(`Product ${item.name} added to cart successfully!`);}}
                >
                  Add to Cart
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Veg;