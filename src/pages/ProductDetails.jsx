import React, { useState } from "react";
import SizeSelector from "../components/SizeSelector";
import "./ProductDetails.css";

const ProductDetails = () => {
  const product = {
    id: 1,
    name: "Men Cotton Shirt",
    price: 999,
    image: "/images/shirt1.jpg",
    description:
      "Premium cotton shirt with comfortable fit. Perfect for casual and formal wear.",
    sizes: ["S", "M", "L", "XL", "XXL"]
  };

  const [selectedSize, setSelectedSize] = useState("");

  return (
    <div className="product-container">

      <div className="product-grid">

        {/* Product Image */}
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        {/* Product Info */}
        <div className="product-info">
          <h1 className="product-title">{product.name}</h1>
          <p className="price">₹{product.price}</p>
          <p className="description">{product.description}</p>

          {/* Size Selector */}
          <SizeSelector sizes={product.sizes} onSizeSelect={setSelectedSize} />

          {/* Buttons */}
          <div className="buttons">
            <button className="btn-primary">Add to Cart</button>
            <button className="btn-secondary">Buy Now</button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default ProductDetails;