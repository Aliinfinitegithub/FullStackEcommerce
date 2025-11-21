// src/pages/BabyCollection.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./BabyCollection.css";

export default function BabyCollection() {
  const [products, setProducts] = useState([]);

  // ✅ Filters state
  const [filters, setFilters] = useState({
    category: "Baby",
    type: "",
    size: "",
    color: "",
    minPrice: "",
    maxPrice: "",
  });

  // ✅ Fetch products dynamically with filters
  const fetchProducts = async () => {
    try {
      const params = new URLSearchParams();

      if (filters.category) params.append("category", filters.category);
      if (filters.type) params.append("type", filters.type);
      if (filters.size) params.append("size", filters.size);
      if (filters.color) params.append("color", filters.color);
      if (filters.minPrice) params.append("minPrice", filters.minPrice);
      if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);

      const res = await axios.get(
        `https://localhost:7073/api/Products/filter?${params.toString()}`
      );

      setProducts(res.data || []);
    } catch (error) {
      console.error("Error fetching baby products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  // ✅ Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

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
                    <h2>Baby Collection</h2>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb justify-content-center">
                        <li className="breadcrumb-item">
                          <Link to="/">Home</Link>
                        </li>
                        <li className="breadcrumb-item active">Baby Collection</li>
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

              {/* Type */}
              <div className="filter-box">
                <h4 className="filter-title">Type</h4>
                <select name="type" onChange={handleFilterChange}>
                  <option value="">All Types</option>
                  <option value="Winter">Winter</option>
                  <option value="Summer">Summer</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>

              {/* Size */}
              <div className="filter-box">
                <h4 className="filter-title">Size</h4>
                <select name="size" onChange={handleFilterChange}>
                  <option value="">All Sizes</option>
                  <option value="0-6M">0-6M</option>
                  <option value="6-12M">6-12M</option>
                  <option value="12-18M">12-18M</option>
                  <option value="18-24M">18-24M</option>
                </select>
              </div>

              {/* Color */}
              <div className="filter-box">
                <h4 className="filter-title">Color</h4>
                <select name="color" onChange={handleFilterChange}>
                  <option value="">All Colors</option>
                  <option value="Pink">Pink</option>
                  <option value="Blue">Blue</option>
                  <option value="White">White</option>
                  <option value="Yellow">Yellow</option>
                </select>
              </div>

              {/* Price Filter */}
              <div className="filter-box">
                <h4 className="filter-title">Filter by Price</h4>
                <div className="price-range">
                  <input
                    type="number"
                    name="minPrice"
                    placeholder="Min"
                    onChange={handleFilterChange}
                  />
                  <span>–</span>
                  <input
                    type="number"
                    name="maxPrice"
                    placeholder="Max"
                    onChange={handleFilterChange}
                  />
                </div>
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
                  <p>No Baby Collection products available</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
