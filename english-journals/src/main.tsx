import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { App } from "@/components/root/App/App";
import "@/styles/index.scss";

createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
