import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { App } from "@/components/root/App/App";
import "@/styles/index.scss";

const page = document.documentElement;
page.classList.add("focus-disabled");
page.addEventListener("pointerdown", () => page.classList.add("focus-disabled"), true);
page.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Tab") {
      page.classList.remove("focus-disabled");
    }
  },
  true,
);

createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
