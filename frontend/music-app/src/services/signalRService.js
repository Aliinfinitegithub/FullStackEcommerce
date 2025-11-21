import * as signalR from "@microsoft/signalr";

let connection = null;

export const startSignalRConnection = async (onMessageReceived) => {
  connection = new signalR.HubConnectionBuilder()
    .withUrl("https://localhost:7034/chatHub") // backend SignalR hub URL
    .withAutomaticReconnect()
    .build();

  connection.on("ReceiveMessage", (user, message) => {
    onMessageReceived(user, message);
  });

  try {
    await connection.start();
    console.log("SignalR connected as Admin");
  } catch (err) {
    console.error("SignalR Connection Error:", err);
  }
};

export const sendMessageToUser = async (user, message) => {
  if (connection && connection.state === "Connected") {
    await connection.invoke("SendMessageToUser", user, message);
  }
};

export const getConnection = () => connection;
