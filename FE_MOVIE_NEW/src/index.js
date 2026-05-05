import React from "react";
import ReactDOM from "react-dom/client"; // Thay đổi ở đây
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import "antd/dist/antd.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { store } from "./redux/configStore";
import { Provider } from "react-redux";

// Tạo root và sử dụng createRoot
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);

// Đo lường hiệu suất (nếu cần)
reportWebVitals();
