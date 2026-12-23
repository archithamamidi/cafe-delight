import React from "react";
import { useForm } from "react-hook-form";
import "./Register.css";

function Register() {
  const { register, handleSubmit, reset } = useForm();

  let registerLogics = (userdata) => {
    // get the users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    //add the users to exisintg array
    users.push(userdata);

    //set the data to localstorge.
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!");
    reset();
  };

  return (
    <>
      <div className="register-container">
        <div className="register-box">
          <h1>☕ Cafe Delight</h1>
          <h2>Create Your Account</h2>
          <p className="register-subtitle">
            Join us and enjoy delicious moments!
          </p>

          <form onSubmit={handleSubmit(registerLogics)}>
            <input
              type="text"
              placeholder="Enter User name"
              {...register("name", { required: true })}
            />
            <br></br>

            <input
              type="password"
              placeholder="Enter Password"
              {...register("password", { required: true })}
            />
            <br></br>

            <input
              type="email"
              placeholder="Enter Email Address"
              {...register("email", { required: true })}
            />
            <br></br>

            <input
              type="number"
              placeholder="Phone Number"
              {...register("phone", { required: true })}
            />
            <br></br>

            <button type="submit">Register</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Register;