import React, { useState, useEffect } from "react";
import * as signalR from "@microsoft/signalr";
import { Send, MessageCircle, Trash2 } from "lucide-react";
import "./ChatWidget.css";

export default function ChatWidget({ userRole, sessionId = 1 }) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [connection, setConnection] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [unreadCount, setUnreadCount] = useState(0);
  const [playNotification, setPlayNotification] = useState(false);

  const user = userRole === "Admin" ? "Admin" : "Customer";

  useEffect(() => {
    const conn = new signalR.HubConnectionBuilder()
      .withUrl("https://localhost:7073/chatHub")
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    conn.start()
      .then(async () => {
        console.log("✅ Connected to chatHub");
        await conn.invoke("JoinSession", sessionId);
      })
      .catch((err) => console.error("❌ Connection error:", err));

    conn.on("ReceiveMessage", (data) => {
      if (data.user === "System") return;
      setMessages((prev) => [...prev, data]);

      // 🔔 Notify only if chat is closed and message is from the other side
      if (!isChatOpen && data.user !== user) {
        setUnreadCount((prev) => prev + 1);
        setPlayNotification(true);
        showBrowserNotification(data);
      }
    });

    conn.on("LoadChatHistory", (history) => {
      const filtered = history.filter((msg) => msg.user !== "System");
      setMessages(filtered);
    });

    setConnection(conn);
    return () => conn.stop();
  }, [sessionId, isChatOpen]);

  // 🎵 Play Sound Notification
  useEffect(() => {
    if (playNotification) {
      const sound = document.getElementById("chat-notification-sound");
      if (sound) sound.play();
      setPlayNotification(false);
    }
  }, [playNotification]);

  // 🧩 Browser Notification (top-right popup)
  const showBrowserNotification = (data) => {
    if (!("Notification" in window)) return;
    if (Notification.permission === "granted") {
      new Notification(`New message from ${data.user}`, {
        body: data.message,
        icon: "/chat-icon.png", // optional icon in public/
      });
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission();
    }
  };

  const sendMessage = async () => {
    if (connection && message.trim() !== "") {
      try {
        await connection.invoke("SendMessage", user, message, sessionId);
        setMessage("");
      } catch (err) {
        console.error("❌ SendMessage error:", err);
      }
    }
  };

  const clearChat = () => {
    if (window.confirm("Are you sure you want to clear the chat?")) {
      setMessages([]);
    }
  };

  return (
    <div className="chat-widget-container">
      {/* 🔊 Sound file */}
     <audio id="chat-notification-sound" src="/sounds/notification.mp3" preload="auto"></audio>

      {/* 💬 Floating Chat Icon */}
      <div
        className="chat-icon"
        onClick={() => {
          setIsChatOpen(!isChatOpen);
          setUnreadCount(0); // reset badge
        }}
        title="Chat with Support"
      >
        <MessageCircle size={30} />
        {unreadCount > 0 && (
          <span className="chat-notification-badge">{unreadCount}</span>
        )}
      </div>

      {/* 💬 Chat Window */}
      {isChatOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <span>💬 Customer Support</span>
            <div className="chat-header-actions">
              <button className="clear-btn" onClick={clearChat} title="Clear Chat">
                <Trash2 size={16} />
              </button>
              <button
                className="close-btn"
                onClick={() => setIsChatOpen(false)}
                title="Close Chat"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="chat-body">
            {messages.length === 0 ? (
              <p className="empty-msg">Start the conversation 👋</p>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`chat-msg ${msg.user === user ? "msg-right" : "msg-left"}`}
                >
                  <div className="msg-bubble">{msg.message}</div>
                  <span className="msg-user">{msg.user}</span>
                </div>
              ))
            )}
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="chat-input"
            />
            <button onClick={sendMessage} className="send-btn" title="Send Message">
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
