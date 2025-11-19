import React from "react";
import ReactDOM from "react-dom/client";
import { ConfigProvider } from "antd";

import "./App.css";

import { Router } from "./router";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1890ff",
          borderRadius: 6,
        },
      }}
    >
      <Router />
    </ConfigProvider>
  </React.StrictMode>
);
