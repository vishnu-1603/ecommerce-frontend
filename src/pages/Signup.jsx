import React from "react";
import { Link } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  return (
    <div className="signup-page">

      {/* Floating Shapes */}
      <div className="floating-shapes">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
        <div className="shape shape4"></div>
      </div>

      {/* Signup Card */}
      <div className="signup-card">
        <h1 className="signup-title">Create Account</h1>

        <form className="signup-form">
          {/* Name */}
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" required />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" required />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" placeholder="Enter your phone number" required />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" required />
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label>Confirm Password</label>
            <input type="password" placeholder="Confirm your password" required />
          </div>

          {/* Signup Button */}
          <button type="submit" className="signup-btn">Sign Up</button>
        </form>

        {/* Login Link */}
        <p className="login-text">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>

    </div>
  );
};

export default Signup;