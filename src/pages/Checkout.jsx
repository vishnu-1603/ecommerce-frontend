import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

const Checkout = () => {
  const { cart, clearCart, totalPrice } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    paymentMethod: "cod"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // Simulate placing order
    clearCart();
    navigate("/order-success");
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-page empty-checkout">
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate("/")}>Go to Home</button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1 className="checkout-title">Checkout</h1>
      <div className="checkout-grid">
        {/* LEFT SIDE - Address & Payment */}
        <div className="checkout-left">
          <form className="address-form" onSubmit={handlePlaceOrder}>
            <section className="section">
              <h2>Shipping Address</h2>
              <div className="form-group">
                <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <textarea name="address" placeholder="Full Address" value={formData.address} onChange={handleChange} required />
              </div>
              <div className="form-row">
                <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} required />
                <input type="text" name="state" placeholder="State" value={formData.state} onChange={handleChange} required />
              </div>
              <div className="form-row">
                <input type="text" name="pincode" placeholder="Pincode" value={formData.pincode} onChange={handleChange} required />
                <input type="text" name="country" placeholder="Country" value={formData.country} onChange={handleChange} required />
              </div>
            </section>

            <section className="section payment-section">
              <h2>Payment Method</h2>
              <div className="payment-options">
                <label className="payment-option">
                  <input type="radio" name="paymentMethod" value="cod" checked={formData.paymentMethod === "cod"} onChange={handleChange} />
                  <span>Cash on Delivery</span>
                </label>
                <label className="payment-option">
                  <input type="radio" name="paymentMethod" value="upi" checked={formData.paymentMethod === "upi"} onChange={handleChange} />
                  <span>UPI</span>
                </label>
                <label className="payment-option">
                  <input type="radio" name="paymentMethod" value="credit" checked={formData.paymentMethod === "credit"} onChange={handleChange} />
                  <span>Credit Card</span>
                </label>
                <label className="payment-option">
                  <input type="radio" name="paymentMethod" value="debit" checked={formData.paymentMethod === "debit"} onChange={handleChange} />
                  <span>Debit Card</span>
                </label>
              </div>
            </section>

            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </form>
        </div>

        {/* RIGHT SIDE - Order Summary */}
        <div className="checkout-right">
          <div className="order-summary-card">
            <h2>Order Summary</h2>
            <div className="summary-items">
              {cart.map((item) => (
                <div key={item.id} className="summary-item">
                  <div className="summary-item-info">
                    <p className="item-name">{item.name}</p>
                    <p className="item-qty">Qty: {item.quantity}</p>
                  </div>
                  <p className="item-price">₹{item.price * item.quantity}</p>
                </div>
              ))}
            </div>
            <div className="summary-calculations">
              <div className="calc-row">
                <span>Items Subtotal</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="calc-row">
                <span>Shipping</span>
                <span className="free">FREE</span>
              </div>
              <div className="calc-row total-row">
                <span>Grand Total</span>
                <span>₹{totalPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;