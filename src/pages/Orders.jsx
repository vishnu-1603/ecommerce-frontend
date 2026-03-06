import React from "react";
import { Link } from "react-router-dom";
import "./Orders.css";

const Orders = () => {
    // Mock data for initial empty state
    const orders = [];

    return (
        <div className="orders-page">
            <div className="orders-container">
                <h1 className="orders-title">Your Orders</h1>

                {orders.length === 0 ? (
                    <div className="empty-orders">
                        <p>You haven't placed any orders yet.</p>
                        <Link to="/" className="shop-now-btn">Shop Now</Link>
                    </div>
                ) : (
                    <div className="orders-list">
                        {/* Orders mapping would go here */}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
