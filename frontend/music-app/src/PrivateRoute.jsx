// src/PrivateRoute.jsx
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, role }) => {
  // Get token and role from localStorage
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // If not logged in → redirect to login
  if (!token) return <Navigate to="/login" />;

  // // If role is required (e.g., Admin) and user role does not match → redirect to home
  // if (role && userRole !== role) {
  //   return <Navigate to="/" />;
  // }

  // Otherwise, user is authorized → render children
  return children;
};

export default PrivateRoute;
