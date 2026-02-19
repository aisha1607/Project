import { createRoot } from "react-dom/client";
import "./index.css";
import "./i18n";
import App from "./App.jsx";
import MainContext from "./context/MainContext.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import { OrderProvider } from "./context/orderContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <AuthProvider>
      <OrderProvider>
        <MainContext>
          <App />
        </MainContext>
      </OrderProvider>
    </AuthProvider>
  </ThemeProvider>,
);
