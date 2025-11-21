import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getUserFromToken } from "../utils/auth";

/**
 * PrivateRoute protects routes based on authentication & allowed roles.
 *
 * @param {ReactNode} children - The component to render if access allowed
 * @param {string[]} roles - Array of allowed roles (e.g., ["Admin"] or ["Customer"])
 */
const PrivateRoute = ({ children, roles = [] }) => {
  const user = getUserFromToken(); // Decoded user { id, email, roles }
  const location = useLocation();

  // 1️⃣ Not logged in → redirect to login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2️⃣ Logged in but role not allowed → redirect to unauthorized
  const hasRequiredRole =
    roles.length === 0 || roles.some((role) => user.roles?.includes(role));

  if (!hasRequiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  // 3️⃣ Access granted → render protected component
  return children;
};

export default PrivateRoute;
