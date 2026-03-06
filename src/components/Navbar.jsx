import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const megaMenuData = {
  Men: ["T-Shirts", "Shirts", "Pants", "Shorts", "Jackets", "Shoes"],
  Kids: ["T-Shirts", "Shirts", "Pants", "Shorts", "Jackets", "Shoes"],
};

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mega menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".navbar-item")) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          ClothStore
        </Link>

        {/* Desktop Menu */}
        <ul className="navbar-menu">
          {Object.keys(megaMenuData).map((category) => (
            <li key={category} className="navbar-item">

              <button
                type="button"
                className="navbar-link"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenu(openMenu === category ? null : category);
                }}
              >
                {category}
              </button>

              {/* Mega Menu */}
              {openMenu === category && (
                <div className="mega-menu">
                  {megaMenuData[category].map((sub) => (
                    <Link
                      key={sub}
                      to={`/${category.toLowerCase()}/${sub
                        .toLowerCase()
                        .replace(" ", "-")}`}
                      className="mega-menu-link"
                      onClick={() => setOpenMenu(null)}
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Search */}
        <div className="navbar-search">
          <input type="text" placeholder="Search clothes..." />
          <button type="button">Search</button>
        </div>

        {/* Right Buttons */}
        <div className="navbar-buttons">
          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/cart" className="cart-btn">
            Cart
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div
          className="mobile-menu-icon"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? "✕" : "☰"}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <ul className="mobile-menu">
          {Object.keys(megaMenuData).map((category) => (
            <li key={category}>
              <Link
                to={`/${category.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
              >
                {category}
              </Link>
            </li>
          ))}

          <li>
            <Link to="/login" onClick={() => setMobileOpen(false)}>
              Login
            </Link>
          </li>

          <li>
            <Link to="/cart" onClick={() => setMobileOpen(false)}>
              Cart
            </Link>
          </li>

          <li className="mobile-search">
            <input type="text" placeholder="Search clothes..." />
            <button type="button">Search</button>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;