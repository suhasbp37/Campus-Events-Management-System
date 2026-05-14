import React from "react";
import ReactDOM from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App.jsx";
import "./index.css";
import { AuthProvider } from "./context/AuthContext.jsx";

const theme = createTheme({
  palette: {
    primary: { main: "#0f766e" },
    secondary: { main: "#f97316" },
    background: { default: "#f8f4ef" }
  },
  typography: {
    fontFamily: "Manrope, Segoe UI, sans-serif",
    h1: { fontFamily: "Space Grotesk, Segoe UI, sans-serif" },
    h2: { fontFamily: "Space Grotesk, Segoe UI, sans-serif" },
    h3: { fontFamily: "Space Grotesk, Segoe UI, sans-serif" }
  }
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <App />
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
