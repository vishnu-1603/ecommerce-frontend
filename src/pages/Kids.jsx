import React from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Kids.css";


const Kids = () => {
  const kidsProducts = products.filter(
    (product) => product.category === "kids"
  );

  return (
    <div className="kids-page">

      {/* Page Title */}
      <h1 className="page-title">Kids Collection</h1>

      {/* Products Grid */}
      {kidsProducts.length > 0 ? (
        <div className="products-grid">
          {kidsProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="empty-message">No products available</p>
      )}

    </div>
  );
};

export default Kids;