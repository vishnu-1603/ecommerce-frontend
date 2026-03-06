import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      {/* 1. Image Section (Top) with white background and centered content */}
      <div className="product-image-section">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
          />
        </Link>
      </div>

      {/* 3. Product Info Section */}
      <div className="product-info-section">
        {/* Product Name */}
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>

        {/* Product Price */}
        <p className="product-price">₹{product.price}</p>

        {/* 4. Buttons Section (Side by side) */}
        <div className="product-buttons-section">
          <button
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
          <Link to={`/product/${product.id}`} className="view-product-btn">
            View
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
