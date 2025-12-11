import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import DataManager from "./dataManager.ts";

const dataManager = new DataManager();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App dataManager={ dataManager } />
  </StrictMode>
);