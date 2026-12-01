import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import DonneesProvider from "./context/DonneesProvider.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <DonneesProvider>
      <App />
    </DonneesProvider>
  </StrictMode>
);