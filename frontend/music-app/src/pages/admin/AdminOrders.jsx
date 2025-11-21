import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../../api"; // Axios instance with JWT token
import { FaTachometerAlt, FaBoxOpen, FaShoppingCart, FaUsers, FaChevronDown, FaChevronUp } from "react-icons/fa";
import "./AdminOrders.css";

const AdminOrders = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [expandedOrderIds, setExpandedOrderIds] = useState([]);

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/all");
      console.log("Fetched Orders:", res.data);
      setOrders(res.data || []);
    } catch (err) {
      console.error("Error fetching orders:", err);
      alert("Failed to fetch orders. Make sure you are logged in as Admin.");
    }
  };

  // Delete an order
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await API.delete(`/orders/${id}`);
      fetchOrders();
    } catch (err) {
      console.error("Error deleting order:", err);
      alert("Failed to delete order.");
    }
  };

  // Toggle expand/collapse
  const toggleExpand = (orderId) => {
    setExpandedOrderIds((prev) =>
      prev.includes(orderId) ? prev.filter(id => id !== orderId) : [...prev, orderId]
    );
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Sidebar menu
  const menuItems = [
    { text: "Dashboard", path: "/admin/dashboard", icon: <FaTachometerAlt /> },
    { text: "Manage Products", path: "/admin/products", icon: <FaBoxOpen /> },
    { text: "Manage Orders", path: "/admin/orders", icon: <FaShoppingCart /> },
    { text: "Manage Users", path: "/admin/users", icon: <FaUsers /> },
  ];

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Admin Panel</h2>
        <ul>
          {menuItems.map((item) => (
            <li
              key={item.text}
              className={location.pathname === item.path ? "active" : ""}
              onClick={() => navigate(item.path)}
            >
              <span className="icon">{item.icon}</span>
              <span className="text">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="topbar">
          <h2>Manage Orders</h2>
        </div>

        <table className="orders-table">
          <thead>
            <tr>
              <th></th>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((o) => (
                <React.Fragment key={o.id}>
                  <tr>
                    <td onClick={() => toggleExpand(o.id)} style={{ cursor: "pointer" }}>
                      {expandedOrderIds.includes(o.id) ? <FaChevronUp /> : <FaChevronDown />}
                    </td>
                    <td>{o.id}</td>
                    <td>{o.customerName}</td>
                    <td>${o.totalPrice.toFixed(2)}</td>
                    <td>{o.status}</td>
                    <td>{new Date(o.createdAt).toLocaleString()}</td>
                    <td>
                      <button className="delete-btn" onClick={() => handleDelete(o.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>

                  {/* Collapsible order items */}
                  {expandedOrderIds.includes(o.id) && (
                    <tr className="order-items-row">
                      <td colSpan={7}>
                        <table className="order-items-table">
                          <thead>
                            <tr>
                              <th>Product</th>
                              <th>Quantity</th>
                              <th>Price</th>
                              <th>Subtotal</th>
                            </tr>
                          </thead>
                          <tbody>
                            {o.items.map((item, idx) => (
                              <tr key={idx}>
                                <td>{item.productName}</td>
                                <td>{item.quantity}</td>
                                <td>${item.price.toFixed(2)}</td>
                                <td>${(item.price * item.quantity).toFixed(2)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ textAlign: "center" }}>
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;