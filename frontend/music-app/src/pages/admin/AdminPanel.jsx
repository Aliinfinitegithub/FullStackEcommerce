// AdminPanel.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import AdminChat from "../components/AdminChat"; // adjust path if needed

function AdminPanel() {
  const [selectedSession, setSelectedSession] = useState(1);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const sessions = [
    { id: 1, name: "Customer 1" },
    { id: 2, name: "Customer 2" },
  ];

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          background: "#f0f0f0",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <h2>Admin Panel</h2>
        <p>Welcome, Admin! Manage your e-commerce app here.</p>

        <div>
          <Link to="/admin/products" style={{ display: "block", margin: "5px 0" }}>
            Products
          </Link>
          <Link to="/admin/orders" style={{ display: "block", margin: "5px 0" }}>
            Orders
          </Link>
        </div>

        {/* Chat Toggle */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          style={{
            marginTop: "20px",
            padding: "10px",
            background: "#075E54",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {isChatOpen ? "Close Chat" : "Open Chat"}
        </button>

        {/* Session buttons */}
        {isChatOpen && (
          <div style={{ marginTop: "10px" }}>
            <h3>Chat Sessions</h3>
            {sessions.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSession(s.id)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "6px",
                  marginTop: "5px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                  background: selectedSession === s.id ? "#075E54" : "#fff",
                  color: selectedSession === s.id ? "#fff" : "#000",
                  cursor: "pointer",
                }}
              >
                {s.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
        <p>Select a chat session to start replying.</p>

        {/* Floating Chat Window */}
        {isChatOpen && (
          <div style={styles.chatWindow}>
            <AdminChat
              sessionId={selectedSession}
              onClose={() => setIsChatOpen(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  chatWindow: {
    position: "fixed",
    bottom: "80px",
    right: "30px",
    width: "380px",
    zIndex: 999,
    animation: "slideUp 0.3s ease",
  },
};

// Add smooth open animation
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
@keyframes slideUp {
  from { transform: translateY(100%); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
`, styleSheet.cssRules.length);

export default AdminPanel;
