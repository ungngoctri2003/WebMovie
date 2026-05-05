import React, { useState, useEffect } from "react";
import { Box, Paper, Typography } from "@mui/material";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

const ChatWindow = ({ socket }) => {
  const [messages, setMessages] = useState([]);
  const [room, setRoom] = useState("defaultRoom");

  // Fetch user from sessionStorage
  const user = JSON.parse(sessionStorage.getItem("USER_LOGIN"));

  // Listen to incoming messages
  useEffect(() => {
    socket.on("receive-message", (data) => {
      setMessages((prevMessages) => [...prevMessages, data]);
    });

    return () => {
      socket.off("receive-message");
    };
  }, [socket]);

  // Join and leave room logic
  useEffect(() => {
    if (user && room) {
      socket.emit("join-room", { user, room });
    }
    return () => {
      if (user && room) {
        socket.emit("leave-room", { user, room });
      }
    };
  }, [user, room, socket]);

  // Handle sending messages
  const handleSendMessage = (message) => {
    if (user && room) {
      const newMessage = { user, message, room };
      socket.emit("send-message", newMessage);
      setMessages((prevMessages) => [...prevMessages, newMessage]);
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        margin: "16px",
        padding: "16px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "16px",
        }}
      ></Box>

      {/* Message List */}
      <MessageList messages={messages} user={user} />

      {/* Message Input */}
      <MessageInput onSend={handleSendMessage} />
    </Paper>
  );
};

export default ChatWindow;
