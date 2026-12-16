import React, { useState } from "react";
import "./NonVeg.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "./CartSlice";
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";


function Nonveg() {
  const dispatch = useDispatch();

  // Get cart items from Redux
  const cartItems = useSelector((state) => state.cart.items);

  const [message, setMessage] = useState("");

  const nonVegItems = [
    {
      id: 101,
      name: "Chicken Biryani",
      price: 199,
      image:
        "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/chicken_biryani.jpg",
      description: "Traditional chicken biryani with aromatic spices."
    },
    {
      id: 102,
      name: "Chicken Burger",
      price: 149,
      image:
        "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600",
      description: "Juicy chicken burger with fresh vegetables."
    },
    {
      id: 103,
      name: "Chicken Pizza",
      price: 249,
      image:
        "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600",
      description: "Delicious chicken pizza topped with cheese."
    },
    {
      id: 104,
      name: "Chicken Wings",
      price: 179,
      image:
        "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/fried_chicken_wings_with_bones.jpg",
      description: "Crispy and spicy chicken wings."
    },
    {
      id: 105,
      name: "Grilled Chicken",
      price: 299,
      image:
        "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600",
      description: "Tender grilled chicken with delicious seasoning."
    },
    {
      id: 106,
      name: "Chicken Momos",
      price: 129,
      image:
        "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",
      description: "Steamed chicken momos served with spicy chutney."
    }
  ];

  const handleAdd = (item) => {
    dispatch(addToCart(item));
  };

  const handleRemove = (item) => {
    dispatch(removeFromCart(item));
  };

  return (
    <div className="nonveg-page">
      <ToastContainer position="top-right" autoClose={2000} />
      <h1>Non-Vegetarian Menu</h1>

      <p className="nonveg-subtitle">
        Enjoy our delicious non-vegetarian food!
      </p>

      {message && (
        <div className="nonveg-success-message">
          {message}
        </div>
      )}

      <div className="nonveg-food-container">
        {nonVegItems.map((item) => {
          // Get the current quantity from Redux
          const cartItem = cartItems.find(
            (cartItem) => cartItem.id === item.id
          );

          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div className="nonveg-food-card" key={item.id}>
              <div className="nonveg-image-container">
                <img
                  src={item.image}
                  alt={item.name}
                  className="nonveg-food-image"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add("image-error");
                  }}
                />
              </div>

              <h2>{item.name}</h2>

              <p className="nonveg-description">
                {item.description}
              </p>

              <h3>₹{item.price}</h3>

              {quantity > 0 ? (
                <div className="nonveg-quantity-control">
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
                  className="nonveg-add-button"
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

export default Nonveg;