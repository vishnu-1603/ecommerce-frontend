import React, { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import SizeSelector from "../components/SizeSelector";
import "./Boys.css";

const Boys = () => {
  const [selectedSize, setSelectedSize] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("");

  // Filter boys products
  let boysProducts = products.filter(
    (product) => product.category === "boys"
  );

  // Filter by subcategory
  if (selectedSubcategory) {
    boysProducts = boysProducts.filter(
      (product) => product.subcategory === selectedSubcategory
    );
  }

  // Filter by size
  if (selectedSize) {
    boysProducts = boysProducts.filter(
      (product) => product.sizes.includes(selectedSize)
    );
  }

  // Filter by search
  if (searchTerm) {
    boysProducts = boysProducts.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Unique subcategories
  const subcategories = [
    ...new Set(boysProducts.map((p) => p.subcategory).filter(Boolean)),
  ];

  return (
    <div className="boys-page">

      {/* Page Title */}
      <h1 className="page-title">Boys Collection</h1>

      {/* Filters Section */}
      <div className="filters-section">

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="product-search"
        />

        {/* Size Selector */}
        <SizeSelector sizes={["S", "M", "L", "XL", "XXL"]} onSizeSelect={setSelectedSize} />

        {/* Subcategory Filter */}
        {subcategories.length > 0 && (
          <div className="subcategory-filter">
            <h4>Subcategory:</h4>
            <div className="subcategory-buttons">
              <button
                className={!selectedSubcategory ? "selected" : ""}
                onClick={() => setSelectedSubcategory("")}
              >
                All
              </button>
              {subcategories.map((sub) => (
                <button
                  key={sub}
                  className={selectedSubcategory === sub ? "selected" : ""}
                  onClick={() => setSelectedSubcategory(sub)}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="products-grid">
        {boysProducts.length > 0 ? (
          boysProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="no-products">No products found.</p>
        )}
      </div>

    </div>
  );
};

export default Boys;