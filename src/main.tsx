import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// @ts-ignore - Styles are handled by the application's bundler.
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
