import React from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Men.css";

const Men = () => {
  const menProducts = products.filter((product) => product.category === "men");

  return (
    <div className="men-page">

      {/* Page Title */}
      <h1 className="page-title">Men's Collection</h1>

      {/* Products Grid */}
      {menProducts.length > 0 ? (
        <div className="products-grid">
          {menProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="empty-message">No products available</p>
      )}

    </div>
  );
};

export default Men;