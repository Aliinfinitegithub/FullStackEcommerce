// src/pages/Checkout.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import axios from "axios";
import "./Checkout.css";

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [billing, setBilling] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "Pakistan",
    address1: "",
    address2: "",
    city: "",
    district: "",
    zip: "",
    orderNotes: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("paypal");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Handle billing field changes
  const handleChange = (e) =>
    setBilling({ ...billing, [e.target.name]: e.target.value });

  // Place order
  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    if (!termsAccepted) {
      alert("Please accept the terms & conditions!");
      return;
    }

    setLoading(true);
    try {
      const order = {
        customerName: `${billing.firstName} ${billing.lastName}`.trim() || "Guest",
        customerEmail: billing.email || "guest@example.com",
        customerAddress: `${billing.address1} ${billing.address2}, ${billing.city}, ${billing.district}, ${billing.country} - ${billing.zip}`.trim() || "No Address",
        items: cart.map((item) => ({
          productId: item.id,
          productName: item.name,
          quantity: item.qty,
          price: item.price,
        })),
        paymentMethod,
        orderNotes: billing.orderNotes,
        totalPrice: cartTotal + 5, // subtotal + shipping
      };

      const token = sessionStorage.getItem("token"); // ✅ JWT token
      const response = await axios.post(
        "https://localhost:7073/api/orders/place",
        order,
        {
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }), // add token if exists
          },
        }
      );

      console.log("✅ Order placed:", response.data);

      if (response.data?.id || response.data?.orderId) {
        // ✅ Show success popup
        alert("✅ Order placed successfully!");
        // ✅ Clear cart
        clearCart();
        // ✅ Redirect to order summary page
        navigate("/order-summary", {
          state: { order: response.data },
        });
      } else {
        alert("Order placed, but no order ID returned from server.");
      }
    } catch (error) {
      console.error("❌ Order failed:", error.response?.data || error.message);
      alert("❌ Failed to place order: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      {/* Hero */}
      <div className="checkout-hero">
        <h2>Checkout</h2>
        <nav>
          <ol className="breadcrumb">
            <li><Link to="/">Home</Link></li>
            <li>Checkout</li>
          </ol>
        </nav>
      </div>

      <div className="checkout-container">
        {/* Billing Details */}
        <div className="checkout-left">
          <h3>Billing Details</h3>
          <form>
            <input type="text" name="firstName" placeholder="First Name" value={billing.firstName} onChange={handleChange} />
            <input type="text" name="lastName" placeholder="Last Name" value={billing.lastName} onChange={handleChange} />
            <input type="email" name="email" placeholder="Email" value={billing.email} onChange={handleChange} />
            <select name="country" value={billing.country} onChange={handleChange}>
              <option>Pakistan</option>
              <option>India</option>
              <option>Bangladesh</option>
              <option>USA</option>
            </select>
            <input type="text" name="address1" placeholder="Address Line 1" value={billing.address1} onChange={handleChange} />
            <input type="text" name="address2" placeholder="Address Line 2" value={billing.address2} onChange={handleChange} />
            <input type="text" name="city" placeholder="City" value={billing.city} onChange={handleChange} />
            <input type="text" name="district" placeholder="District" value={billing.district} onChange={handleChange} />
            <input type="text" name="zip" placeholder="Postcode/ZIP" value={billing.zip} onChange={handleChange} />
            <textarea name="orderNotes" placeholder="Order Notes" value={billing.orderNotes} onChange={handleChange}></textarea>
          </form>
        </div>

        {/* Order Summary */}
        <div className="checkout-right">
          <h3>Your Order</h3>

          <div className="order-products">
            {cart.map((item) => (
              <div key={item.id} className="order-product">
                <span>{item.name}</span>
                <span>x {item.qty}</span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="order-totals">
            <div><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            <div><span>Shipping</span><span>$5.00</span></div>
            <div><strong>Total</strong><strong>${(cartTotal + 5).toFixed(2)}</strong></div>
          </div>

          {/* Payment Method */}
          <div className="payment-methods">
            <h4>Payment Method</h4>
            <label>
              <input type="radio" value="check" checked={paymentMethod === "check"} onChange={(e) => setPaymentMethod(e.target.value)} />
              Check Payments
            </label>
            <label>
              <input type="radio" value="paypal" checked={paymentMethod === "paypal"} onChange={(e) => setPaymentMethod(e.target.value)} />
              PayPal
            </label>
          </div>

          {/* Terms */}
          <label className="terms">
            <input type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} />
            I’ve read and accept the <Link to="/terms">terms & conditions</Link>
          </label>

          <button className="btn place-order-btn" onClick={handlePlaceOrder} disabled={loading}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
}
