// App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Context
import { CartProvider } from "./context/CartContext";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import PrivateRoute from "./components/PrivateRoute";
import ChatWidget from "./components/ChatWidget"; // ✅ Widget only

// Public Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Customer Pages
import HeroSection from "./components/HeroSection";
import Men from "./pages/Men";
import Women from "./pages/Women";
import BabyCollection from "./pages/BabyCollection";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import CheckOut from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import OrderSummary from "./pages/OrderSummary";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminUsers from "./pages/admin/AdminUsers";

// Utils
import { getUserFromToken } from "./utils/auth";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const decodedUser = getUserFromToken();
    if (decodedUser && decodedUser.roles?.length > 0) {
      setUser({ role: decodedUser.roles[0], email: decodedUser.email });
    } else {
      setUser(null);
    }
    setLoading(false);
  }, []);

  if (loading) return <p>Loading...</p>;

  const sessionId = 1;

  return (
    <CartProvider>
      <Router>
        {user?.role === "Customer" && <Header />}

        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup />} />

          {/* Customer Routes */}
          <Route
            path="/"
            element={
              <PrivateRoute roles={["Customer"]}>
                <HeroSection />
              </PrivateRoute>
            }
          />
          <Route
            path="/men"
            element={
              <PrivateRoute roles={["Customer"]}>
                <Men />
              </PrivateRoute>
            }
          />
          <Route
            path="/women"
            element={
              <PrivateRoute roles={["Customer"]}>
                <Women />
              </PrivateRoute>
            }
          />
          <Route
            path="/baby-collection"
            element={
              <PrivateRoute roles={["Customer"]}>
                <BabyCollection />
              </PrivateRoute>
            }
          />
          <Route
            path="/contact"
            element={
              <PrivateRoute roles={["Customer"]}>
                <Contact />
              </PrivateRoute>
            }
          />
          <Route
            path="/blog"
            element={
              <PrivateRoute roles={["Customer"]}>
                <Blog />
              </PrivateRoute>
            }
          />
          <Route
            path="/product/:id"
            element={
              <PrivateRoute roles={["Customer"]}>
                <ProductDetails />
              </PrivateRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <PrivateRoute roles={["Customer"]}>
                <Cart />
              </PrivateRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <PrivateRoute roles={["Customer"]}>
                <CheckOut />
              </PrivateRoute>
            }
          />
          <Route
            path="/order-success"
            element={
              <PrivateRoute roles={["Customer"]}>
                <OrderSuccess />
              </PrivateRoute>
            }
          />
          <Route
            path="/order-summary"
            element={
              <PrivateRoute roles={["Customer"]}>
                <OrderSummary />
              </PrivateRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <PrivateRoute roles={["Admin"]}>
                <AdminDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <PrivateRoute roles={["Admin"]}>
                <AdminProducts />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <PrivateRoute roles={["Admin"]}>
                <AdminOrders />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <PrivateRoute roles={["Admin"]}>
                <AdminUsers />
              </PrivateRoute>
            }
          />

          {/* Fallback */}
          <Route
            path="*"
            element={
              user ? (
                <Navigate
                  to={user.role === "Admin" ? "/admin/dashboard" : "/"}
                  replace
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>

        {/* ✅ Chat Widget Only */}
{user && <ChatWidget userRole={user.role} sessionId={sessionId} />}


        {user?.role === "Customer" && <Footer />}
      </Router>
    </CartProvider>
  );
}

export default App;
