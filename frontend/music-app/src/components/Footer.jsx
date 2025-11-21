import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaYoutube, FaHeart } from "react-icons/fa";
import logo from "../assets/logo2_footer.png"; // adjust path if needed

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-wrapper">
        {/* 🔔 Subscribe Section */}
        <section className="subscribe-area">
          <div className="container subscribe-row">
            <div className="subscribe-caption">
              <h3>Subscribe Newsletter</h3>
              <p>Subscribe newsletter to get 5% on all products.</p>
            </div>

            <div className="subscribe-form">
              <form>
                <input type="email" placeholder="Enter your email" />
                <button type="submit" className="subscribe-btn">
                  Subscribe
                </button>
              </form>
            </div>

            <div className="footer-social">
              <a href="https://facebook.com">
                <FaFacebookF />
              </a>
              <a href="https://instagram.com">
                <FaInstagram />
              </a>
              <a href="https://youtube.com">
                <FaYoutube />
              </a>
            </div>
          </div>
        </section>

        {/* 🔔 Links Section */}
        <div className="container footer-links">
          <div className="footer-col">
            <img src={logo} alt="logo" className="footer-logo" />
          </div>

          <div className="footer-col">
            <h4>Shop Men</h4>
            <ul>
              <li><a href="#">Clothing Fashion</a></li>
              <li><a href="#">Winter</a></li>
              <li><a href="#">Summer</a></li>
              <li><a href="#">Formal</a></li>
              <li><a href="#">Casual</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Shop Women</h4>
            <ul>
              <li><a href="#">Clothing Fashion</a></li>
              <li><a href="#">Winter</a></li>
              <li><a href="#">Summer</a></li>
              <li><a href="#">Formal</a></li>
              <li><a href="#">Casual</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Baby Collection</h4>
            <ul>
              <li><a href="#">Clothing Fashion</a></li>
              <li><a href="#">Winter</a></li>
              <li><a href="#">Summer</a></li>
              <li><a href="#">Formal</a></li>
              <li><a href="#">Casual</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Track Your Order</a></li>
              <li><a href="#">Support</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Career</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>

        {/* 🔔 Bottom Section */}
        <div className="footer-bottom">
          <p>
            Copyright © {year} All rights reserved | Made with{" "}
            <FaHeart className="heart" /> by{" "}
            <a
              href="https://colorlib.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Colorlib
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
