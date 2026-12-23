
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login({ onLogin }) {

  let { register, handleSubmit } = useForm();

  let navigate = useNavigate();

  let loginLogics = (loginData) => {

    const registeredUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    if (validUser) {

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(validUser)
      );

      // Update login status in App.jsx
      onLogin(validUser);

      // Navigate to Veg page
      navigate("/veg");

    } else {

      alert("Login Failed! Please check your email and password.");

    }
  };

  return (
    <>
      <div className="login-container">

        <div className="login-box">

          <h1>☕ Cafe Delight</h1>

          <h2>Welcome Back!</h2>

          <p className="login-subtitle">
            Login to enjoy your favourite food
          </p>

          <form onSubmit={handleSubmit(loginLogics)}>

            <input
              type="email"
              placeholder="Enter Email Address"
              {...register("email", { required: true })}
            />

            <input
              type="password"
              placeholder="Enter Password"
              {...register("password", { required: true })}
            />

            <button type="submit">
              Login
            </button>

          </form>

          <p className="login-footer">
            Delicious moments are waiting for you!
          </p>

        </div>

      </div>
    </>
  );
}

export default Login;
