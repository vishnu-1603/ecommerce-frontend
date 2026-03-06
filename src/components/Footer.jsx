import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      {/* Top Section */}
      <div className="footer-top">

        {/* Brand */}
        <div className="footer-brand">
          <h2>ClothStore</h2>
          <p>
            Premium clothing store for Men, Boys, and Kids. Discover trendy fashion
            with high-quality fabrics at affordable prices.
          </p>
        </div>

        {/* Shop Links */}
        <div className="footer-section">
          <h3>Shop</h3>
          <ul>
            <li><Link to="/men">Men</Link></li>
            <li><Link to="/boys">Boys</Link></li>
            <li><Link to="/kids">Kids</Link></li>
          </ul>
        </div>

        {/* Company Links */}
        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe to get the latest offers and updates.</p>
          <div className="newsletter-input">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        © 2026 ClothStore. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;