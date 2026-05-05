import React, { useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import SendIcon from "@mui/icons-material/Send"; // Send icon

const MessageInput = ({ onSend }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      onSend(message);
      setMessage("");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px",
        borderTop: "1px solid #ddd",
        backgroundColor: "#fff",
        borderRadius: "8px",
        boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
      }}
    >
      <TextField
        fullWidth
        variant="outlined"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message..."
        sx={{
          borderRadius: "20px",
          backgroundColor: "#f5f5f5",
          "& .MuiOutlinedInput-root": {
            borderRadius: "20px",
          },
          "& .MuiInputBase-input": {
            padding: "10px",
            fontSize: "16px",
          },
        }}
      />
      <Button
        variant="contained"
        color="primary"
        onClick={handleSend}
        sx={{
          minWidth: "50px",
          padding: "8px",
          borderRadius: "50%",
          backgroundColor: "#1976d2",
          "&:hover": {
            backgroundColor: "#155A8A",
          },
        }}
      >
        <SendIcon sx={{ color: "#fff" }} />
      </Button>
    </Box>
  );
};

export default MessageInput;
