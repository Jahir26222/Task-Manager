import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { AuthProvider } from "./state/AuthContext";
import { TaskProvider } from "./state/TaskContext";

ReactDOM.createRoot(document.getElementById("root")).render(
    <AuthProvider>
      <TaskProvider>
        <App />
      </TaskProvider>
    </AuthProvider>
);