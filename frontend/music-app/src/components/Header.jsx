// src/components/Header.jsx
import React, { useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaSearch,
  FaUser,
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext"; // ✅ Use hook
import logo from "../assets/logo.png";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(null);

  // ✅ Get cart count from useCart hook
  const { cartCount } = useCart();

  const toggleSubmenu = (key) => {
    setSubmenuOpen((prev) => (prev === key ? null : key));
  };

  return (
    <header>
      <div className="header-area">
        {/* 🔝 Top Header */}
        <div className="header-top">
          <div className="header-top-container">
            <div className="header-info-left">
              <ul>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/privacy">Privacy</Link></li>
                <li><Link to="/faq">FAQ</Link></li>
                <li><Link to="/careers">Careers</Link></li>
              </ul>
            </div>

            <div className="header-info-right">
              <ul className="order-list">
                <li><Link to="/wishlist">My Wishlist</Link></li>
                <li><Link to="/track-order">Track Order</Link></li>
              </ul>
              <ul className="header-social">
                <li><a href="#"><FaFacebook /></a></li>
                <li><a href="#"><FaInstagram /></a></li>
                <li><a href="#"><FaTwitter /></a></li>
                <li><a href="#"><FaLinkedinIn /></a></li>
                <li><a href="#"><FaYoutube /></a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* 🟡 Middle Header */}
        <div className="header-mid">
          <div className="menu-wrapper">
            {/* Logo */}
            <div className="logo">
              <Link to="/">
                <img src={logo} alt="logo" />
              </Link>
            </div>

            {/* Hamburger (mobile) */}
            <button
              className="hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* Navigation */}
            <nav className={`main-menu ${menuOpen ? "open" : ""}`}>
              <ul>
                <li><NavLink to="/" end>Home</NavLink></li>
                <li><NavLink to="/men">Men</NavLink></li>
                <li><NavLink to="/women">Women</NavLink></li>
                <li><NavLink to="/baby-collection">Baby Collection</NavLink></li>

                {/* Pages submenu */}
                <li className={`has-submenu ${submenuOpen === "pages" ? "open" : ""}`}>
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); toggleSubmenu("pages"); }}
                  >
                    Pages
                  </a>
                  <ul className="submenu">
                    <li><NavLink to="/login">Login</NavLink></li>
                    <li><NavLink to="/cart">Cart</NavLink></li>
                    <li><NavLink to="/pro-details">Product Details</NavLink></li>
                    <li><NavLink to="/checkout">Checkout</NavLink></li>
                  </ul>
                </li>

                {/* Blog submenu */}
                <li className={`has-submenu ${submenuOpen === "blog" ? "open" : ""}`}>
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); toggleSubmenu("blog"); }}
                  >
                    Blog
                  </a>
                  <ul className="submenu">
                    <li><NavLink to="/blog">Blog</NavLink></li>
                    <li><NavLink to="/elements">Elements</NavLink></li>
                    <li><NavLink to="/blog-details">Blog Details</NavLink></li>
                  </ul>
                </li>

                <li><NavLink to="/contact">Contact</NavLink></li>
              </ul>
            </nav>

            {/* Right icons */}
            <div className="header-right">
              <ul>
                <li className="nav-search"><a href="#"><FaSearch /></a></li>
                <li><Link to="/login"><FaUser /></Link></li>
                <li className="cart">
                  <Link to="/cart">
                    <FaShoppingCart />
                    {cartCount > 0 && (
                      <span className="cart-count">{cartCount}</span>
                    )}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 🔻 Bottom Banner */}
        <div className="header-bottom">
          <p>
            🚀 <span className="highlight">Sale Up To 50%</span> — Biggest Discounts! 
            Hurry! Limited Period Offer — 
            <Link to="/shop" className="browse-btn">Shop Now</Link>
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
