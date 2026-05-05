import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { io } from "socket.io-client";
import ChatWindow from "./components/ChatWindow";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";

const socket = io.connect(`${DOMAIN_STATIC_FILE}`); // Kết nối với server socket

const Chat = () => {
  return (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <Typography
        variant="h4"
        sx={{
          textAlign: "center",
          padding: "16px",
          marginTop: "70px",
          backgroundColor: "#1976d2",
          color: "#fff",
        }}
      >
        TƯ VẤN TRỰC TUYẾN
      </Typography>
      <ChatWindow socket={socket} />
    </Box>
  );
};

export default Chat;
