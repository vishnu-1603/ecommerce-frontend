import React from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const featuredProducts = products
    .filter(p => p.category === "men" || p.category === "kids")
    .slice(0, 8);

  return (
    <div className="home-container">

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-text">
          <h1 className="hero-title">Trending Fashion</h1>
          <p className="hero-subtitle">Explore the latest styles for Men & Kids</p>
          <Link to="/men">
            <button className="hero-button">Shop Men</button>
          </Link>
          <Link to="/kids">
            <button className="hero-button hero-button-secondary">Shop Kids</button>
          </Link>
        </div>
        <img
          src="/images/shirt1.jpg"
          alt="fashion"
          className="hero-image"
        />
      </div>

      {/* Categories */}
      <h2 className="section-title">Shop by Category</h2>
      <div className="categories">
        <Link to="/men" className="category-card">
          Men
        </Link>
        <Link to="/kids" className="category-card">
          Kids
        </Link>
      </div>

      {/* Featured Products */}
      <h2 className="section-title">Featured Products</h2>
      <div className="featured-products">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </div>
  );
};

export default Home;