// src/pages/ConfirmOrder.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ConfirmOrder.css";

export default function ConfirmOrder() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    const orderData = {
      id: Math.floor(100000 + Math.random() * 900000), // random order ID
      total: cartTotal,
      products: cart,
      date: new Date().toLocaleString(),
    };

    // Clear the cart after saving order data
    clearCart();

    // Redirect to order confirmation page with state
    navigate("/order-confirmation", { state: { order: orderData } });
  };

  return (
    <div className="confirm-order-page">
      <div className="confirm-order-container">
        <h2>Review Your Order</h2>
        {cart.map((item) => (
          <div className="order-item" key={item.id}>
            <img src={item.imageUrl || item.img} alt={item.name} />
            <div className="item-details">
              <p className="item-name">{item.name}</p>
              <p className="item-qty">Qty: {item.qty}</p>
              <p className="item-price">${(item.price * item.qty).toFixed(2)}</p>
            </div>
          </div>
        ))}
        <div className="order-summary">
          <p>
            <strong>Subtotal:</strong> ${cartTotal.toFixed(2)}
          </p>
          <button className="btn place-order-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
