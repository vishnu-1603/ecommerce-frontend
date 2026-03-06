import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import products from "../data/products";
import SizeSelector from "../components/SizeSelector";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    }
  }, [id]);

  if (!product) {
    return <div className="loading">Product not found...</div>;
  }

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
          <p className="description">
            {product.description || "High quality apparel crafted with premium materials for maximum comfort and style. Perfect for any occasion."}
          </p>

          {/* Size Selector */}
          {product.sizes && (
            <SizeSelector sizes={product.sizes} onSizeSelect={setSelectedSize} />
          )}

          {/* Buttons */}
          <div className="buttons">
            <button
              className="btn-primary"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
            <button className="btn-secondary">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;