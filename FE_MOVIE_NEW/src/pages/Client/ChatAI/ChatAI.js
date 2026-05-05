import React, { useState } from "react";
import { sendMessageToGemini } from "../../../services/GeminiService";
import { useSelector } from "react-redux";
import { Input, Button, Layout, Typography, Avatar, List } from "antd";

const { Content } = Layout;
const { Text } = Typography;

export default function ChatAI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const userLogin = useSelector(
    (state) => state.QuanLyNguoiDungReducer.userLogin
  );

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
      avatar:
        userLogin?.avatar ||
        "http://localhost:8080/public/images/avatar/user-avatar.png",
      name: userLogin?.userName || "Người dùng",
    };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const botResponse = await sendMessageToGemini(input);
      const botMessage = {
        sender: "bot",
        text: botResponse,
        avatar: "http://localhost:8080/public/images/avatar/bot-avatar.png",
        name: "Trợ Lý AI",
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        sender: "bot",
        text: "Có lỗi xảy ra, vui lòng thử lại sau.",
        avatar: "http://localhost:8080/public/images/avatar/bot-avatar.png",
        name: "Trợ Lý AI",
      };
      setMessages((prev) => [...prev, errorMessage]);
    }

    setInput("");
  };

  return (
    <Layout className="pt-20 h-screen dark:bg-gray-600 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">
      <Content className="p-6 flex flex-col gap-6">
        {/* Chat Box */}
        <div className="overflow-y-auto flex-1 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
              <img
                src="http://localhost:8080/public/images/avatar/empty-chat.png"
                alt="No messages"
                className="w-1/6 mb-4"
              />
              <p>Chưa có tin nhắn nào. Hãy bắt đầu cuộc trò chuyện!</p>
            </div>
          ) : (
            <List
              dataSource={messages}
              renderItem={(msg, index) => (
                <List.Item
                  key={index}
                  className={`flex items-start ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <Avatar src={msg.avatar} className="mr-3 shadow-lg" />
                  )}
                  <div
                    className={`p-4 rounded-2xl shadow-lg transition-transform transform hover:scale-105 ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-blue-400 to-blue-600 text-white"
                        : "bg-gray-100 dark:bg-gray-700 text-black dark:text-white"
                    }`}
                  >
                    <Text strong className="dark:text-white">
                      {msg.name}
                    </Text>
                    <div>
                      {msg.text.split("\n").map((line, index) => (
                        <p key={index} className="m-0">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                  {msg.sender === "user" && (
                    <Avatar src={msg.avatar} className="ml-3 shadow-lg" />
                  )}
                </List.Item>
              )}
            />
          )}
        </div>

        {/* Input Box */}
        <div className=" flex items-center">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault(); // Ngăn việc xuống dòng
                handleSendMessage();
              }
            }}
            placeholder="Nhập tin nhắn..."
            className="flex-1 mr-4 bg-white-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            style={{
              border: "none",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
              padding: "8px",
              borderRadius: "20px",
            }}
            prefix={<ion-icon name="chatbubbles"></ion-icon>}
            bordered={false}
            allowClear
            size="large"
          />
          <Button
            type="primary"
            onClick={handleSendMessage}
            size="large"
            shape="circle"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginLeft: "8px",
            }}
            icon={<ion-icon name="send"></ion-icon>}
            className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white font-semibold px-6 py-2 rounded-full shadow-lg transition-transform transform hover:scale-110"
          ></Button>
        </div>
      </Content>
    </Layout>
  );
}
