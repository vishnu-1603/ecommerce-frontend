import React from "react";
import { Link } from "react-router-dom";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">

      {/* Product Image */}
      <div className="product-image">
        <img src={product.image} />
      </div>

      {/* Product Info */}
      <div className="product-info">

        {/* Product Name */}
        <h2>{product.name}</h2>

        {/* Price */}
        <p className="price">₹{product.price}</p>

        {/* Sizes */}
        <div className="product-sizes">
          {product.sizes?.map((size, index) => (
            <span key={index}>{size}</span>
          ))}
        </div>

        {/* Buttons */}
        <div className="product-buttons">
          <button className="add-cart-btn">Add to Cart</button>
          <Link to={`/product/${product.id}`} className="view-btn">View</Link>
        </div>

      </div>

    </div>
  );
};

export default ProductCard;