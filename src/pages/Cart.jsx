import React, { useState } from "react";
import "./Cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Men Cotton Shirt", price: 999, image: "/images/shirt1.jpg", quantity: 1 },
    { id: 2, name: "Boys Casual T-Shirt", price: 499, image: "/images/tshirt1.jpg", quantity: 1 }
  ]);

  const increaseQty = (id) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decreaseQty = (id) => {
    setCartItems(cartItems.map(item =>
      item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  return (
    <div className="cart-page">

      <h1 className="cart-title">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p className="cart-empty">Your cart is empty</p>
      ) : (
        <div className="cart-grid">

          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">

                {/* Item Info */}
                <div className="cart-item-info">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h2>{item.name}</h2>
                    <p className="item-price">₹{item.price}</p>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="quantity-controls">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>

                {/* Remove Item */}
                <button onClick={() => removeItem(item.id)} className="remove-btn">Remove</button>

              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-details">
              <div className="summary-row">
                <span>Items ({cartItems.length})</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="summary-row total-row">
                <span>Total</span>
                <span>₹{totalPrice}</span>
              </div>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>

        </div>
      )}

    </div>
  );
};

export default Cart;