import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import UserProvider from "./context/UserContext";
import TransactionProvider from "./context/TransactionContext";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserProvider>
      <TransactionProvider>
        <App />
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#1a1a2e",
              color: "#e2e8f0",
              border: "1px solid #2a2a4e",
              borderRadius: "12px",
              fontSize: "14px",
              fontFamily: "'Poppins', sans-serif",
            },
            success: {
              iconTheme: {
                primary: "#2ecc71",
                secondary: "#1a1a2e",
              },
            },
            error: {
              iconTheme: {
                primary: "#e74c3c",
                secondary: "#1a1a2e",
              },
            },
          }}
        />
      </TransactionProvider>
    </UserProvider>
  </StrictMode>
);
