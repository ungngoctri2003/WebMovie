import React from "react";
import { Box, Typography, Avatar } from "@mui/material";

const MessageList = ({ messages, user }) => {
  console.log("Check mess: ", messages);
  return (
    <Box
      sx={{
        flex: 1,
        overflowY: "auto",
        marginBottom: "16px",
        padding: "8px",
        backgroundColor: "#f5f5f5",
        borderRadius: "8px",
        maxHeight: "400px", // Adjust chat box height
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)", // Add shadow for aesthetics
      }}
    >
      {messages.map((msg, index) => {
        const isCurrentUser = msg.user.userName === user.userName;
        return (
          <Box
            key={index}
            sx={{
              display: "flex",
              flexDirection: isCurrentUser ? "row-reverse" : "row", // Align based on user
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <Avatar
              src={`${msg.user.avatar}`}
              sx={{
                width: 40,
                height: 40,
                margin: isCurrentUser ? "0 8px 0 0" : "0 0 0 8px", // Space between avatar and message
              }}
            />
            <Box
              sx={{
                backgroundColor: isCurrentUser ? "#1976d2" : "#e1e1e1", // Different colors for user and others
                color: isCurrentUser ? "#fff" : "#333",
                padding: "8px 12px",
                margin: "0 10px",
                borderRadius: "8px",
                maxWidth: "80%", // Limit message width
                wordWrap: "break-word",
                textAlign: isCurrentUser ? "right" : "left", // Align message text
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "14px",
                  marginBottom: "4px",
                  color: isCurrentUser ? "#fff" : "#555",
                }}
              >
                {msg.user.userName}
              </Typography>
              <Typography variant="body1" sx={{ fontSize: "16px" }}>
                {msg.message}
              </Typography>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};

export default MessageList;
