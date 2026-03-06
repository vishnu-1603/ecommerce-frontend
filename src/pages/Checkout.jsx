import React, { useState } from "react";
import "./Checkout.css";

const Checkout = () => {

  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", address: "", city: "", pincode: "", payment: "cod"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order Placed Successfully!");
  };

  return (
    <div className="checkout-page">

      <h1>Checkout</h1>

      <div className="checkout-grid">

        {/* Shipping Form */}
        <form onSubmit={handleSubmit} className="checkout-form">

          <h2>Shipping Details</h2>

          <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange} required />
          <textarea name="address" placeholder="Full Address" onChange={handleChange} required />

          <div className="form-grid">
            <input type="text" name="city" placeholder="City" onChange={handleChange} required />
            <input type="text" name="pincode" placeholder="Pincode" onChange={handleChange} required />
          </div>

          <div>
            <h3>Payment Method</h3>
            <select name="payment" onChange={handleChange}>
              <option value="cod">Cash on Delivery</option>
              <option value="upi">UPI</option>
              <option value="card">Credit / Debit Card</option>
            </select>
          </div>

          <button type="submit" className="place-order-btn">Place Order</button>

        </form>

        {/* Order Summary */}
        <div className="order-summary">

          <h2>Order Summary</h2>

          <div className="summary-item">
            <span>Men Cotton Shirt</span>
            <span>₹999</span>
          </div>

          <div className="summary-item">
            <span>Boys Casual T-Shirt</span>
            <span>₹499</span>
          </div>

          <hr />

          <div className="total">
            <span>Total</span>
            <span>₹1498</span>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Checkout;