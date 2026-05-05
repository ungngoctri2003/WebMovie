import axios from "axios";

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";
const API_KEY = process.env.REACT_APP_GEMINI_API_KEY; // Lấy API key từ biến môi trường
console.log(API_KEY);
export const sendMessageToGemini = async (message) => {
  if (!message || typeof message !== "string" || message.trim() === "") {
    throw new Error("Tin nhắn không hợp lệ. Vui lòng nhập nội dung.");
  }

  try {
    const response = await axios.post(
      `${GEMINI_API_URL}?key=${API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: message }],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 10000, // Timeout 10 giây
      }
    );

    // Trích xuất nội dung văn bản từ phản hồi
    const content = response.data.candidates[0]?.content;
    if (typeof content === "object" && content.parts) {
      return content.parts.map((part) => part.text).join(" ");
    }

    return content || "Không nhận được phản hồi.";
  } catch (error) {
    if (error.response) {
      console.error(
        `Error ${error.response.status}: ${error.response.data.error.message}`
      );
      throw new Error(
        `Lỗi từ máy chủ: ${
          error.response.data.error.message || "Không xác định"
        }`
      );
    } else if (error.request) {
      console.error("No response received from Gemini API:", error.request);
      throw new Error("Không nhận được phản hồi từ máy chủ. Vui lòng thử lại.");
    } else {
      console.error("Error sending message to Gemini API:", error.message);
      throw new Error("Đã xảy ra lỗi. Vui lòng thử lại sau.");
    }
  }
};
