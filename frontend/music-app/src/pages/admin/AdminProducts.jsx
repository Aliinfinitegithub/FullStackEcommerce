import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./AdminProducts.css";
import axios from "axios";
import { FaTachometerAlt, FaBoxOpen, FaShoppingCart, FaUsers } from "react-icons/fa";

const API = axios.create({
  baseURL: "https://localhost:7073/api",
});

const AdminProducts = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryId: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  // Fetch products
  const fetchProducts = async () => {
    try {
      const res = await API.get("/products/get-all");
      setProducts(res.data || []);
    } catch (err) {
      console.error("Error fetching products:", err.response?.data || err.message);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await API.get("/categories/get-all");
      setCategories(res.data || []);
    } catch (err) {
      console.error("Error fetching categories:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Open Add/Edit dialog
  const handleOpen = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        categoryId: product.categoryId,
      });
      setSelectedFile(null);
    } else {
      setEditingProduct(null);
      setFormData({
        name: "",
        description: "",
        price: "",
        stock: "",
        categoryId: "",
      });
      setSelectedFile(null);
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // Save product (Add or Update)
  const handleSave = async () => {
    try {
      const data = new FormData();
      data.append("Name", formData.name);
      data.append("Description", formData.description);
      data.append("Price", formData.price);
      data.append("Stock", formData.stock);
      data.append("CategoryId", Number(formData.categoryId));

      if (selectedFile) {
        data.append("Image", selectedFile);
      }

      if (editingProduct) {
        // Update product
        const res = await API.put(`/products/${editingProduct.id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("✅ Product updated!");
        // Update product in state immediately
        setProducts((prev) =>
          prev.map((p) => (p.id === editingProduct.id ? res.data : p))
        );
      } else {
        // Add new product
        const res = await API.post("/products", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("✅ Product added!");
        // Add new product directly to state
        setProducts((prev) => [...prev, res.data]);
      }

      handleClose();
    } catch (error) {
      console.error("Error saving product:", error.response?.data || error.message);
      alert("❌ Error saving product");
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await API.delete(`/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Error deleting product:", err.response?.data || err.message);
    }
  };

  // Publish product
  const handlePublish = async (id) => {
    try {
      await API.post(`/products/publish/${id}`);
      alert("✅ Product published!");
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status: true } : p))
      );
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("❌ Error publishing product");
    }
  };

  // Preview product
  const handlePreview = (id) => {
    window.open(`/product/${id}`, "_blank");
  };

  const menuItems = [
    { text: "Dashboard", path: "/admin/dashboard", icon: <FaTachometerAlt /> },
    { text: "Manage Products", path: "/admin/products", icon: <FaBoxOpen /> },
    { text: "Manage Orders", path: "/admin/orders", icon: <FaShoppingCart /> },
    { text: "Manage Users", path: "/admin/users", icon: <FaUsers /> },
  ];

  return (
    <div className="admin-container">
      {/* Sidebar */}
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

      {/* Main Content */}
      <div className="main-content">
        <div className="topbar">
          <h2>Manage Products</h2>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <button className="add-btn" onClick={() => handleOpen()}>
          Add Product
        </button>

        {/* Products Table */}
        <div className="table-wrapper">
          <table className="products-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Category</th>
                <th>Image</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? (
                products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.description}</td>
                    <td>${p.price}</td>
                    <td>{p.stock}</td>
                    <td>{categories.find((c) => c.id === p.categoryId)?.name}</td>
                    <td>
                      {p.imageUrl && (
                        <img
                          src={`https://localhost:7073${p.imageUrl}`}
                          alt={p.name}
                        />
                      )}
                    </td>
                    <td>{p.status ? "Published" : "Draft"}</td>
                    <td>
                      <button className="edit-btn" onClick={() => handleOpen(p)}>Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(p.id)}>Delete</button>
                      <button className="preview-btn" onClick={() => handlePreview(p.id)}>Preview</button>
                      {!p.status && <button className="publish-btn" onClick={() => handlePublish(p.id)}>Publish</button>}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} style={{ textAlign: "center" }}>
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Add/Edit Dialog */}
        {open && (
          <div className="product-dialog-overlay" onClick={handleClose}>
            <div className="product-dialog" onClick={(e) => e.stopPropagation()}>
              <h2>{editingProduct ? "Edit Product" : "Add Product"}</h2>
              <form>
                <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} required />
                <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} required />
                <input name="stock" type="number" placeholder="Stock" value={formData.stock} onChange={handleChange} required />
                <select name="categoryId" value={formData.categoryId} onChange={handleChange} required>
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
                <input type="file" name="Image" onChange={handleFileChange} />
              </form>
              <div className="product-dialog-buttons">
                <button className="cancel-btn" onClick={handleClose}>Cancel</button>
                <button className="save-btn" onClick={handleSave}>{editingProduct ? "Update" : "Save"}</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProducts;
