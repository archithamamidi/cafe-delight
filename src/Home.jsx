import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const categories = [
    {
      id: 1,
      name: "Vegetarian",
      description: "Fresh, tasty and healthy vegetarian dishes.",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
      path: "/veg",
      button: "Explore Veg Menu"
    },
    {
      id: 2,
      name: "Non-Vegetarian",
      description: "Delicious chicken dishes and mouth-watering meals.",
      image:
        "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800",
      path: "/nonveg",
      button: "Explore Non-Veg Menu"
    },
    {
      id: 3,
      name: "Desserts",
      description: "Sweet treats to make your day special.",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
      path: "/desserts",
      button: "Explore Desserts"
    }
  ];

  return (
    <div className="home-page">

      {/* Welcome Section */}
      <section className="home-hero">
        <div className="home-hero-content">
          <p className="home-welcome">WELCOME TO</p>

          <h1>Cafe Delight</h1>

          <h2>Good Food, Great Mood!</h2>

          <p className="home-hero-description">
            Discover delicious food, enjoy your favourite meals
            and satisfy your cravings with Cafe Delight.
          </p>

          <Link to="/veg" className="home-order-button">
            Explore Our Menu
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="home-categories">
        <h1>Explore Our Menu</h1>

        <p className="home-subtitle">
          Choose your favourite category and enjoy delicious food.
        </p>

        <div className="home-category-container">
          {categories.map((category) => (
            <div className="home-category-card" key={category.id}>

              <div className="home-category-image-container">
                <img
                  src={category.image}
                  alt={category.name}
                  className="home-category-image"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add("home-image-error");
                  }}
                />
              </div>

              <h2>{category.name}</h2>

              <p>{category.description}</p>

              <Link
                to={category.path}
                className="home-category-button"
              >
                {category.button}
              </Link>

            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="home-about">
        <h2>Why Choose Cafe Delight?</h2>

        <p>
          At Cafe Delight, we bring together delicious flavours,
          quality food and a wonderful dining experience.
          Whether you love vegetarian dishes, non-vegetarian
          meals or sweet desserts, we have something for everyone.
        </p>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h2>Cafe Delight</h2>
        <p>Good Food, Great Mood!</p>
        <p>© 2026 Cafe Delight. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;