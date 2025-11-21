// src/pages/admin/AdminDashboard.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBox, FaUser, FaShoppingCart, FaHome, FaSignOutAlt } from "react-icons/fa";
import "./AdminDashboard.css";

function AdminDashboard() {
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

        <main className="admin-dashboard">
          <h2>Dashboard Overview</h2>

          <div className="dashboard-cards">
            <div className="card">
              <h3>Total Users</h3>
              <p>1,245</p>
            </div>
            <div className="card">
              <h3>Total Orders</h3>
              <p>532</p>
            </div>
            <div className="card">
              <h3>Total Sales</h3>
              <p>$12,430</p>
            </div>
          </div>

          <section className="recent-orders">
            <h2>Recent Orders</h2>
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Status</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#1001</td>
                  <td>John Doe</td>
                  <td>Shipped</td>
                  <td>$250</td>
                </tr>
                <tr>
                  <td>#1002</td>
                  <td>Jane Smith</td>
                  <td>Pending</td>
                  <td>$120</td>
                </tr>
              </tbody>
            </table>
          </section>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
