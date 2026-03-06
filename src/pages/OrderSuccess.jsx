import React from "react";
import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {
    const navigate = useNavigate();
    // Generate a fake Order ID
    const orderId = "ORD-" + Math.random().toString(36).substr(2, 9).toUpperCase();

    return (
        <div className="order-success-page">
            <div className="success-container">
                {/* Animated Checkmark Replacement (Simple CSS/SVG) */}
                <div className="success-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                </div>

                <h1 className="success-title">Order Placed Successfully!</h1>
                <p className="order-id">Order ID: <span>{orderId}</span></p>

                <p className="success-message">
                    Thank you for your purchase! We've received your order and will begin processing it right away.
                    You'll receive a confirmation email shortly with your order details.
                </p>

                <div className="success-actions">
                    <button
                        className="continue-shopping-btn"
                        onClick={() => navigate("/")}
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
