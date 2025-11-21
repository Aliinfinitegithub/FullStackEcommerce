// src/pages/Cart.jsx
import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import "./Cart.css";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();

  if (cart.length === 0)
    return (
      <div className="cart-empty">
        <h2>Your Cart is Empty</h2>
        <Link to="/" className="btn btn-primary">
          Continue Shopping
        </Link>
      </div>
    );

  return (
    <div className="cart-page">
      {/* Hero Section / Breadcrumb */}
      <div className="hero-area section-bg2">
        <div className="container">
          <div className="hero-caption text-center">
            <h2>Shopping Cart</h2>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Cart
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </div>

      {/* Cart Table */}
      <section className="cart_area">
        <div className="container">
          <div className="cart_inner">
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="media">
                          <img
                            src={item.img || item.imageUrl || "/placeholder.png"}
                            alt={item.name}
                            className="cart-img"
                          />
                          <div className="media-body">
                            <p>{item.name}</p>
                          </div>
                        </div>
                      </td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>
                        <div className="quantity-controls">
                          <button
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, item.qty - 1)}
                            disabled={item.qty <= 1}
                          >
                            −
                          </button>
                          <span className="qty">{item.qty}</span>
                          <button
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, item.qty + 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>${(item.price * item.qty).toFixed(2)}</td>
                      <td>
                        <button
                          className="btn btn-danger remove-btn"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <FaTrash /> Remove
                        </button>
                      </td>
                    </tr>
                  ))}

                  {/* Subtotal Row */}
                  <tr>
                    <td colSpan="3" className="text-right">
                      <strong>Subtotal:</strong>
                    </td>
                    <td colSpan="2">
                      <strong>${cartTotal.toFixed(2)}</strong>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Cart Actions */}
              <div className="cart-actions">
                <button className="btn btn-warning" onClick={clearCart}>
                  Clear Cart
                </button>
                <div className="cart-buttons">
                  <Link to="/" className="btn btn-secondary">
                    Continue Shopping
                  </Link>
                  <Link to="/checkout" className="btn btn-success">
                    Proceed to Checkout
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
