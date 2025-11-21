// src/pages/Men.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Men.css";

export default function Men() {
  const [products, setProducts] = useState([]);

  // ✅ Fetch products dynamically from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://localhost:7073/api/Products/get-all");

        // ✅ Filter only Men category products (CategoryName or CategoryId)
        const menProducts = res.data.filter(
          (p) => p.categoryName?.toLowerCase() === "men" || p.categoryId === 9
        );

        setProducts(menProducts || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      {/* ---------------- HERO AREA ---------------- */}
      <div className="hero-area section-bg2">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="slider-area">
                <div className="slider-height2 slider-bg4 d-flex align-items-center justify-content-center">
                  <div className="hero-caption hero-caption2">
                    <h2>Men</h2>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb justify-content-center">
                        <li className="breadcrumb-item">
                          <Link to="/">Home</Link>
                        </li>
                        <li className="breadcrumb-item active">Men</li>
                      </ol>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- MAIN CONTENT AREA ---------------- */}
      <div className="container pt-50 pb-50">
        <div className="row">
          {/* LEFT SIDEBAR */}
          <div className="col-xl-3 col-lg-4 col-md-4">
            <aside className="sidebar-filters">
              {/* Categories */}
              <div className="filter-box">
                <h4 className="filter-title">Categories</h4>
                <select>
                  <option>Men</option>
                  <option>Women</option>
                  <option>Kids</option>
                </select>
              </div>

              {/* Type */}
              <div className="filter-box">
                <h4 className="filter-title">Type</h4>
                <select>
                  <option>All Types</option>
                  <option>Shirts</option>
                  <option>Pants</option>
                  <option>Shoes</option>
                  <option>Accessories</option>
                </select>
              </div>

              {/* Size */}
              <div className="filter-box">
                <h4 className="filter-title">Size</h4>
                <select>
                  <option>All Sizes</option>
                  <option>SM</option>
                  <option>M</option>
                  <option>LG</option>
                  <option>XL</option>
                  <option>XXL</option>
                </select>
              </div>

              {/* Color */}
              <div className="filter-box">
                <h4 className="filter-title">Color</h4>
                <select>
                  <option>All Colors</option>
                  <option>Red</option>
                  <option>Green</option>
                  <option>Blue</option>
                  <option>Black</option>
                  <option>White</option>
                </select>
              </div>

              {/* Price Filter */}
              <div className="filter-box">
                <h4 className="filter-title">Filter by Price</h4>
                <div className="price-range">
                  <input type="number" placeholder="Min" />
                  <span>–</span>
                  <input type="number" placeholder="Max" />
                </div>
              </div>

              {/* Brand */}
              <div className="filter-box">
                <h4 className="filter-title">Filter by Brand</h4>
                <label>
                  <input type="checkbox" /> Nike
                </label>
                <label>
                  <input type="checkbox" /> Adidas
                </label>
                <label>
                  <input type="checkbox" /> Puma
                </label>
                <label>
                  <input type="checkbox" /> Zara
                </label>
                <label>
                  <input type="checkbox" /> H&M
                </label>
              </div>
            </aside>
          </div>

          {/* RIGHT CONTENT - PRODUCTS GRID */}
          <div className="col-xl-9 col-lg-8 col-md-8">
            <div className="latest-items latest-items2">
              <div className="row">
                {products.length > 0 ? (
                  products.map((product) => (
                    <div
                      key={product.id}
                      className="col-xl-4 col-lg-6 col-md-6 col-sm-6"
                    >
                      <div className="properties pb-30">
                        <div className="properties-card">
                          <div className="properties-img">
                            {/* ✅ Navigate to details page */}
                            <Link to={`/product/${product.id}`}>
                              <img
                                src={
                                  product.imageUrl
                                    ? `https://localhost:7073${product.imageUrl}`
                                    : "/placeholder.png"
                                }
                                alt={product.name}
                                className="img-fluid"
                              />
                            </Link>
                            <div className="socal_icon">
                              <button className="btn-icon">
                                <i className="ti-shopping-cart"></i>
                              </button>
                              <button className="btn-icon">
                                <i className="ti-heart"></i>
                              </button>
                              <Link to={`/product/${product.id}`}>
                                <i className="ti-zoom-in"></i>
                              </Link>
                            </div>
                          </div>
                          <div className="properties-caption properties-caption2">
                            <h3>
                              <Link to={`/product/${product.id}`}>
                                {product.name}
                              </Link>
                            </h3>
                            <p>{product.description}</p>
                            <div className="properties-footer">
                              <div className="price">
                                <span>
                                  ${product.price.toFixed(2)}{" "}
                                  {product.oldPrice && (
                                    <span>${product.oldPrice.toFixed(2)}</span>
                                  )}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No Men products available</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
