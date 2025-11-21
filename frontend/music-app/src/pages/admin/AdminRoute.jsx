// src/routes/AdminRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { isAdmin, isLoggedIn } from "../../utils/auth";

/**
 * AdminRoute component
 * Protects routes so only Admin users can access.
 *
 * @param {React.ReactNode} children - Component(s) to render if access is allowed
 */
const AdminRoute = ({ children }) => {
  if (!isLoggedIn()) {
    // User not logged in → redirect to login
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin()) {
    // Logged in but not an Admin → redirect to homepage or unauthorized page
    return <Navigate to="/" replace />;
  }

  // User is logged in and is an Admin → render children
  return children;
};

export default AdminRoute;
