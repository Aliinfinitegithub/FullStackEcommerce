// src/components/admin/AdminLayout.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBox, FaUser, FaShoppingCart, FaHome, FaSignOutAlt } from "react-icons/fa";
import "./AdminLayout.css";

function AdminLayout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">🛒 Admin</h2>
        <nav className="menu">
          <Link to="/admin/dashboard"><FaHome /> Dashboard</Link>
          <Link to="/admin/products"><FaBox /> Products</Link>
          <Link to="/admin/orders"><FaShoppingCart /> Orders</Link>
          <Link to="/admin/users"><FaUser /> Users</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        <header className="admin-header">
          <h1>Admin Panel</h1>
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </header>

        <main className="admin-dashboard">{children}</main>
      </div>
    </div>
  );
}

export default AdminLayout;
