import { createRoot } from "react-dom/client";
import AlertProvider from "./provider/AlertProvider.tsx";

import Index from "./app/index.tsx";

import "./style/global.css";

createRoot(document.querySelector("body")!).render(
  <AlertProvider>
    <Index />
  </AlertProvider>
);
