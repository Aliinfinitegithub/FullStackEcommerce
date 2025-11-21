import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./Signup.css";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [adminCode, setAdminCode] = useState(""); // optional admin code
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    // Frontend check: passwords match
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await API.post("/Auth/signup", {
        fullName,
        email,
        password,
        adminCode
      });

      alert("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      const errors = err.response?.data;

      // Handle Identity errors properly
      if (Array.isArray(errors)) {
        alert(errors.map((e) => e.description).join("\n"));
      } else if (typeof errors === "string") {
        alert(errors);
      } else {
        alert("Signup failed. Try again.");
      }

      console.error("Signup error:", err.response?.data || err.message);
    }
  };

  return (
    <main className="signup-bg">
      <div className="signup-form-area">
        <div className="signup-form">
          <div className="signup-heading">
            <span>Sign Up</span>
            <p>Create your account to get started</p>
          </div>

          <form onSubmit={handleSignup}>
            <div className="input-box">
              <div className="single-input-fields">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="single-input-fields">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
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
                />
              </div>

              <div className="single-input-fields">
                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <div className="single-input-fields">
                <label>Admin Code (optional)</label>
                <input
                  type="text"
                  placeholder="Enter admin code if you have one"
                  value={adminCode}
                  onChange={(e) => setAdminCode(e.target.value)}
                />
              </div>
            </div>

            <div className="signup-footer">
              <p>
                Already have an account? <a href="/login">Login</a> here
              </p>
              <button type="submit" className="submit-btn3">
                Sign Up
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Signup;
