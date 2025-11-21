// src/pages/admin/AdminUsers.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./AdminUsers.css";
import { FaTachometerAlt, FaBoxOpen, FaShoppingCart, FaUsers } from "react-icons/fa";

const API = axios.create({
  baseURL: "https://localhost:7073/api",
});

const AdminUsers = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data || []);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

 const menuItems = [
  { text: "Dashboard", path: "/admin/dashboard", icon: <FaTachometerAlt /> },
  { text: "Manage Products", path: "/admin/products", icon: <FaBoxOpen /> },
  { text: "Manage Orders", path: "/admin/orders", icon: <FaShoppingCart /> },
  { text: "Manage Users", path: "/admin/users", icon: <FaUsers /> },
];

  return (
    <div className="admin-container">
      <div className="sidebar">
        <h2>Admin Panel</h2>
       <ul>
  {menuItems.map((item) => (
    <li
      key={item.text}
      className={location.pathname === item.path ? "active" : ""}
      onClick={() => navigate(item.path)}
    >
      <span className="icon">{item.icon}</span>
      <span className="text">{item.text}</span>
    </li>
  ))}
</ul>
      </div>

      <div className="main-content">
        <div className="topbar">
          <h2>Manage Users</h2>
        </div>

        <table className="users-table">
          <thead>
            <tr>
              <th>User ID</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(u.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} style={{ textAlign: "center" }}>
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
