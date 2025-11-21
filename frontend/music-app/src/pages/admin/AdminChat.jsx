// src/pages/admin/AdminChat.jsx
import React, { useState, useEffect, useRef } from "react";
import * as signalR from "@microsoft/signalr";
import "./AdminChat.css";

const AdminChat = () => {
  const [connection, setConnection] = useState(null);
  const [connectedUsers, setConnectedUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState({});
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);
  const admin = "Admin";

  // ✅ Auto-scroll when new messages come
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(scrollToBottom, [messages, selectedUser]);

  // ✅ Ask browser notification permission once
  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  // 🚀 Setup SignalR connection
  useEffect(() => {
    const conn = new signalR.HubConnectionBuilder()
      .withUrl("https://localhost:7073/chatHub")
      .withAutomaticReconnect()
      .build();

    conn
      .start()
      .then(() => {
        console.log("✅ Admin connected to SignalR hub");
        conn.invoke("JoinAsAdmin").catch(console.error);

        // 👥 Receive updated user list
        conn.on("UpdateUserList", (users) => {
          setConnectedUsers(users);
        });

        // 💬 Receive message
        conn.on("ReceiveMessage", (msg) => {
          const { user, message, sessionId, timestamp } = msg;

          setMessages((prev) => ({
            ...prev,
            [user]: [
              ...(prev[user] || []),
              { sender: user, text: message, timestamp },
            ],
          }));

          // 🔔 Play sound + notification for customer messages
          if (user !== admin && user !== "System") {
            const audio = new Audio("/sounds/notification.mp3");
            audio.play().catch(() => {});

            if (Notification.permission === "granted") {
              new Notification(`💬 New message from ${user}`, {
                body: message,
                icon: "/chat-icon.png",
              });
            }

            document.title = "💬 New Customer Message!";
            setTimeout(() => (document.title = "Admin Chat"), 3000);
          }
        });

        // 📜 Load chat history
        conn.on("LoadChatHistory", (history) => {
          const grouped = history.reduce((acc, m) => {
            acc[m.user] = acc[m.user] || [];
            acc[m.user].push({
              sender: m.user,
              text: m.message,
              timestamp: m.timestamp,
            });
            return acc;
          }, {});
          setMessages(grouped);
        });

        setConnection(conn);
      })
      .catch((err) => console.error("SignalR Connection Error:", err));

    return () => {
      conn.stop().catch(console.error);
    };
  }, []);

  // 📤 Send message to user
  const handleSend = async () => {
    if (!selectedUser || !input.trim() || !connection) return;

    await connection.invoke("SendMessageToUser", admin, input, selectedUser);

    setMessages((prev) => ({
      ...prev,
      [selectedUser]: [
        ...(prev[selectedUser] || []),
        { sender: admin, text: input, timestamp: new Date() },
      ],
    }));
    setInput("");
  };

  // 🧹 Clear selected chat
  const handleClearChat = () => {
    if (selectedUser)
      setMessages((prev) => ({ ...prev, [selectedUser]: [] }));
  };

  return (
    <div className="admin-chat-container">
      {/* Sidebar User List */}
      <div className="user-list">
        <h3>Connected Users</h3>
        {connectedUsers.length === 0 ? (
          <p>No active users</p>
        ) : (
          connectedUsers.map((user) => (
            <div
              key={user}
              className={`user-item ${selectedUser === user ? "active" : ""}`}
              onClick={() => setSelectedUser(user)}
            >
              {user}
            </div>
          ))
        )}
      </div>

      {/* Chat Window */}
      <div className="chat-window">
        {selectedUser ? (
          <>
            <div className="chat-header">
              <h3>Chat with {selectedUser}</h3>
              <div>
                <button className="clear-btn" onClick={handleClearChat}>
                  🧹 Clear
                </button>
              </div>
            </div>

            <div className="chat-messages">
              {(messages[selectedUser] || []).map((msg, i) => (
                <div
                  key={i}
                  className={`message ${
                    msg.sender === admin ? "sent" : "received"
                  }`}
                >
                  <strong>{msg.sender}:</strong> {msg.text}
                  <div className="time">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <button onClick={handleSend}>Send</button>
            </div>
          </>
        ) : (
          <div className="no-user-selected">Select a user to start chatting</div>
        )}
      </div>
    </div>
  );
};

export default AdminChat;
