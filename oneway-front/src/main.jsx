import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";

import App from "./App";
import GlobalStyle from "./styles/GlobalStyle";
import { theme } from "./styles/theme";

import { AuthProvider } from "./context/AuthContext";
import { PaymentProvider } from "./context/PaymentContext";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <AuthProvider>
        <PaymentProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </PaymentProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
