// src/pages/OrderConfirmation.jsx
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./OrderConfirmation.css";

export default function OrderConfirmation() {
  const location = useLocation();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    // Get order data passed via state (from checkout)
    if (location.state && location.state.order) {
      setOrder(location.state.order);
    }
  }, [location.state]);

  if (!order) {
    return (
      <div className="order-empty">
        <h2>No order found!</h2>
        <Link to="/" className="btn">
          Go to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="order-confirmation-page">
      <div className="hero-area">
        <h2>Thank You for Your Order!</h2>
        <p>Your order <strong>#{order.id}</strong> has been successfully placed.</p>
      </div>

      <section className="order-summary">
        <h3>Order Summary</h3>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {order.products.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.qty}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>${(item.qty * item.price).toFixed(2)}</td>
              </tr>
            ))}
            <tr>
              <td colSpan="3" style={{ textAlign: "right", fontWeight: "bold" }}>
                Total:
              </td>
              <td style={{ fontWeight: "bold" }}>${order.total.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>

        <div className="order-actions">
          <Link to="/" className="btn">
            Continue Shopping
          </Link>
          <Link to="/blog" className="btn secondary">
            Explore Blog
          </Link>
        </div>
      </section>
    </div>
  );
}
