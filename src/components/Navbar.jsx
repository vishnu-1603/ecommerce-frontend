import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

const megaMenuData = {
  Men: ["T-Shirts", "Shirts", "Pants", "Shorts", "Jackets", "Shoes"],
  Kids: ["T-Shirts", "Shirts", "Pants", "Shorts", "Jackets", "Shoes"],
};

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Close mega menu and dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".navbar-item") && !e.target.closest(".profile-container")) {
        setOpenMenu(null);
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setShowProfileDropdown(false);
    navigate("/");
  };

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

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
          {isAuthenticated ? (
            <div className="profile-container" ref={dropdownRef}>
              <button
                className="profile-icon"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              >
                <div className="user-avatar">
                  {user.name?.[0].toUpperCase() || "U"}
                </div>
                <span>Hi, {user.name}</span>
              </button>

              {showProfileDropdown && (
                <div className="profile-dropdown">
                  <Link to="/profile" onClick={() => setShowProfileDropdown(false)}>My Profile</Link>
                  <Link to="/orders" onClick={() => setShowProfileDropdown(false)}>My Orders</Link>
                  <Link to="/profile" onClick={() => setShowProfileDropdown(false)}>Settings</Link>
                  <button onClick={handleLogout} className="logout-action">Logout</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="login-btn">
              Login
            </Link>
          )}

          <Link to="/cart" className="cart-btn">
            Cart
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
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

          {isAuthenticated ? (
            <>
              <li><Link to="/profile" onClick={() => setMobileOpen(false)}>Profile</Link></li>
              <li><Link to="/orders" onClick={() => setMobileOpen(false)}>Orders</Link></li>
              <li><button onClick={handleLogout} className="mobile-logout">Logout</button></li>
            </>
          ) : (
            <li>
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                Login
              </Link>
            </li>
          )}

          <li>
            <Link to="/cart" onClick={() => setMobileOpen(false)}>
              Cart
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;