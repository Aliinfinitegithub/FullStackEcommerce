// CustomerChat.jsx
import React, { useState, useEffect, useRef } from "react";
import * as signalR from "@microsoft/signalr";

const CustomerChat = ({ sessionId, customerName, onClose }) => {
  const [connection, setConnection] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    const conn = new signalR.HubConnectionBuilder()
      .withUrl("https://localhost:7073/chatHub")
      .withAutomaticReconnect()
      .build();

    conn.start()
      .then(() => {
        console.log("✅ Connected as Customer");
        conn.invoke("JoinSession", sessionId).catch(console.error);

        conn.on("ReceiveMessage", (msg) => setMessages((prev) => [...prev, msg]));
        conn.on("LoadChatHistory", (history) => setMessages(history));

        setConnection(conn);
      })
      .catch(console.error);

    return () => conn.stop().catch(console.error);
  }, [sessionId]);

  const sendMessage = async () => {
    if (!message.trim() || !connection) return;
    await connection.invoke("SendMessage", customerName, message, sessionId);
    setMessage("");
  };

  const clearChat = () => setMessages([]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h3 style={styles.title}>💬 {customerName}</h3>
          <p style={styles.status}>Online</p>
        </div>
        <div>
          <button style={styles.clearBtn} onClick={clearChat}>🧹 Clear</button>
          <button style={styles.closeBtn} onClick={onClose}>❌</button>
        </div>
      </div>

      <div style={styles.messagesContainer}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              ...styles.message,
              alignSelf: m.user === customerName ? "flex-end" : "flex-start",
              background:
                m.user === customerName ? "#DCF8C6" : "#ffffff",
            }}
          >
            <strong>{m.user}: </strong>
            <span>{m.message}</span>
            <div style={styles.time}>
              {new Date(m.timestamp).toLocaleTimeString()}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div style={styles.inputContainer}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          style={styles.input}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage} style={styles.sendBtn}>
          🚀 Send
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: "100%",
    maxWidth: "450px",
    borderRadius: "12px",
    background: "#f8f9fa",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    background: "#25D366",
    color: "#fff",
    padding: "10px 15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: { margin: 0, fontSize: "1.2rem" },
  status: { margin: 0, fontSize: "0.8rem", opacity: 0.8 },
  clearBtn: {
    background: "#ffcc00",
    border: "none",
    borderRadius: "6px",
    padding: "4px 8px",
    marginRight: "6px",
    cursor: "pointer",
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    color: "#fff",
    fontSize: "1.2rem",
    cursor: "pointer",
  },
  messagesContainer: {
    flex: 1,
    padding: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    overflowY: "auto",
    background: "#E5DDD5",
  },
  message: {
    padding: "8px 12px",
    borderRadius: "10px",
    maxWidth: "75%",
    wordBreak: "break-word",
    fontSize: "0.95rem",
    position: "relative",
  },
  time: {
    fontSize: "0.7rem",
    textAlign: "right",
    color: "#555",
    marginTop: "4px",
  },
  inputContainer: {
    display: "flex",
    padding: "10px",
    borderTop: "1px solid #ccc",
    background: "#fff",
  },
  input: {
    flex: 1,
    border: "1px solid #ddd",
    borderRadius: "20px",
    padding: "8px 12px",
    outline: "none",
  },
  sendBtn: {
    background: "#25D366",
    border: "none",
    color: "#fff",
    padding: "8px 15px",
    borderRadius: "20px",
    marginLeft: "8px",
    cursor: "pointer",
  },
};

export default CustomerChat;
