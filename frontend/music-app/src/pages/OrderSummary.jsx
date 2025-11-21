// src/pages/OrderSummary.jsx
import React from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import "./OrderSummary.css";

export default function OrderSummary() {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="order-summary-container">
        <h2>No order details found ❌</h2>
        <p>You may have refreshed the page. Please go to your orders list.</p>
        <Link to="/" className="btn">Go Back Home</Link>
      </div>
    );
  }

  return (
    <div className="order-summary-container">
      <h1>🎉 Order Placed Successfully!</h1>

      {/* User / Customer Info */}
      <div className="order-section">
        <h3>👤 Customer Details</h3>
        <p><strong>Name:</strong> {order.customerName}</p>
        <p><strong>Email:</strong> {order.customerEmail}</p>
        <p><strong>Phone:</strong> {order.customerPhone || "N/A"}</p>
        <p><strong>Address:</strong> {order.customerAddress}</p>
      </div>

      {/* Order Info */}
      <div className="order-section">
        <h3>📦 Order Details</h3>
        <p><strong>Order ID:</strong> {order.id || order.orderId}</p>
        <p><strong>Date:</strong> {new Date(order.createdAt || Date.now()).toLocaleString()}</p>
        <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
        <p><strong>Status:</strong> {order.status || "Processing"}</p>
      </div>

      {/* Price Summary */}
      <div className="order-section">
        <h3>💰 Payment Summary</h3>
        <p><strong>Subtotal:</strong> ${order.subtotal?.toFixed(2) || (order.totalPrice?.toFixed(2) ?? "0.00")}</p>
        <p><strong>Shipping:</strong> ${order.shippingFee?.toFixed(2) || "0.00"}</p>
        <p><strong>Tax:</strong> ${order.tax?.toFixed(2) || "0.00"}</p>
        <p><strong>Total:</strong> <span className="highlight">${order.totalPrice?.toFixed(2)}</span></p>
      </div>

      {/* Items */}
      <div className="order-section">
        <h3>🛒 Items</h3>
        <ul className="items-list">
          {order.items?.map((item, idx) => (
            <li key={idx}>
              {item.productName} × {item.quantity} — ${item.price.toFixed(2)}
            </li>
          ))}
        </ul>
      </div>

      {/* Buttons */}
      <div className="button-group">
        <button onClick={() => navigate("/")} className="btn primary">
          Go to Home
        </button>
        <button onClick={() => navigate("/orders")} className="btn secondary">
          View My Orders
        </button>
      </div>
    </div>
  );
}
