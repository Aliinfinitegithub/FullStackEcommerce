// src/pages/Ordersuccess.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Ordersuccess = ({ cartItems, totalPrice }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [orderId, setOrderId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user?.token) {
      navigate("/login");
      return;
    }

    const placeOrder = async () => {
      try {
        if (!cartItems || cartItems.length === 0) {
          setMessage("Your cart is empty.");
          setLoading(false);
          return;
        }

        const orderData = {
          items: cartItems.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
          totalPrice: totalPrice,
        };

        const response = await axios.post(
          "https://localhost:7034/api/orders",
          orderData,
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );

        if (response.data?.success) {
          setMessage("Your order has been placed successfully!");
          setOrderId(response.data.orderId);
        } else {
          setMessage(response.data?.message || "Order could not be confirmed.");
        }
      } catch (error) {
        console.error("Error placing order:", error);
        setMessage(
          error.response?.data?.message ||
            "Something went wrong while placing your order."
        );
      } finally {
        setLoading(false);
      }
    };

    placeOrder();
  }, [cartItems, totalPrice, navigate, user?.token]);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p>Processing your order...</p>
      </div>
    );
  }

  return (
    <div className="order-success-container">
      <div className="card">
        <div className="success-icon">✅</div>
        <h1>Order Successful 🎉</h1>
        <p>{message}</p>

        {orderId && <p className="order-id">Your Order ID: #{orderId}</p>}

        <div className="button-group">
          <button
            onClick={() =>
              user?.role?.toLowerCase() === "admin"
                ? navigate("/admin/dashboard")
                : navigate("/")
            }
            className="btn primary"
          >
            Go to {user?.role === "Admin" ? "Dashboard" : "Home"}
          </button>

          <button onClick={() => navigate("/orders")} className="btn secondary">
            View My Orders
          </button>
        </div>
      </div>
    </div>
  );
};

export default Ordersuccess;
