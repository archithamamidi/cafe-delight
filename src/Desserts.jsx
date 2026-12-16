import React, { useState } from "react";
import "./Desserts.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "./CartSlice";
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";


function Desserts() {
  const dispatch = useDispatch();

  // Get cart items directly from Redux
  const cartItems = useSelector((state) => state.cart.items);

  const [message, setMessage] = useState("");

  const dessertItems = [
    {
      id: 201,
      name: "Chocolate Cake",
      price: 149,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
      description: "Delicious chocolate cake with rich chocolate cream."
    },
    {
      id: 202,
      name: "Vanilla Ice Cream",
      price: 89,
      image:
        "https://www.habibitreatscafe.com/assets/1Scoop-B1rOJBtu.png",
      description: "Creamy and delicious vanilla ice cream."
    },
    {
      id: 203,
      name: "Chocolate Pancakes",
      price: 129,
      image:
        "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600",
      description: "Soft pancakes topped with delicious chocolate."
    },
    {
      id: 204,
      name: "Chocolate Cookies",
      price: 79,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600",
      description: "Crunchy cookies filled with chocolate chips."
    },
    {
      id: 205,
      name: "Cheesecake",
      price: 169,
      image:
        "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600",
      description: "Smooth and creamy cheesecake with a sweet topping."
    },
    {
      id: 206,
      name: "Cupcakes",
      price: 99,
      image:
        "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600",
      description: "Soft and fluffy cupcakes with creamy frosting."
    }
  ];

  const handleAdd = (item) => {
    dispatch(addToCart(item));
  };

  const handleRemove = (item) => {
    dispatch(removeFromCart(item));
  };

  return (
    <div className="desserts-page">
      <ToastContainer position="top-right" autoClose={2000} />
      <h1>Desserts</h1>

      <p className="desserts-subtitle">
        Enjoy our delicious and sweet desserts!
      </p>

      {message && (
        <div className="desserts-success-message">
          {message}
        </div>
      )}

      <div className="desserts-food-container">
        {dessertItems.map((item) => {
          // Find this dessert in the Redux cart
          const cartItem = cartItems.find(
            (cartItem) => cartItem.id === item.id
          );

          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div className="desserts-food-card" key={item.id}>
              <div className="desserts-image-container">
                <img
                  src={item.image}
                  alt={item.name}
                  className="desserts-food-image"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add("image-error");
                  }}
                />
              </div>

              <h2>{item.name}</h2>

              <p className="desserts-description">
                {item.description}
              </p>

              <h3>₹{item.price}</h3>

              {quantity > 0 ? (
                <div className="desserts-quantity-control">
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
                  className="desserts-add-button"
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

export default Desserts;