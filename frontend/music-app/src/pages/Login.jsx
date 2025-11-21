// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api"; // ✅ Your Axios instance (baseURL etc.)
import jwt_decode from "jwt-decode";
import "./Login.css";

const Login = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // ✅ API request
      const response = await API.post("/auth/login", { email, password });
      const token = response.data?.token;
      if (!token) throw new Error("No token returned from server");

      // ✅ Save token in sessionStorage (instead of localStorage)
      sessionStorage.setItem("token", token);

      // ✅ Decode token
      const decoded = jwt_decode(token);

      // Extract role
      const role =
        decoded.role ||
        decoded.roleName ||
        decoded.userRole ||
        decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] ||
        "Customer";

      // ✅ Store user info in sessionStorage
      const userData = { role, email: decoded.email || email };
      sessionStorage.setItem("user", JSON.stringify(userData));

      // ✅ Update global user state in App.jsx
      setUser(userData);

      // ✅ Redirect user
      if (role.toLowerCase() === "admin") navigate("/admin/dashboard");
      else navigate("/");
    } catch (err) {
      console.error("Login error:", err);
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Invalid credentials. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-bg">
      <div className="login-form-area">
        <div className="login-form">
          <div className="login-heading">
            <span>Login</span>
            <p>Enter your details to access the system</p>
          </div>

          <form onSubmit={handleLogin} autoComplete="off">
            <div className="input-box">
              <div className="single-input-fields">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="off"
                />
              </div>

              <div className="single-input-fields">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                />
              </div>
            </div>

            {error && <p className="error-text">{error}</p>}

            <div className="login-footer">
              <p>
                Don’t have an account?{" "}
                <a href="/signup" className="text-blue-500 underline">
                  Sign Up
                </a>
              </p>
              <button type="submit" className="submit-btn3" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Login;
