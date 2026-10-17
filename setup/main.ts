import { createElement } from "react";
import { createRoot } from "react-dom/client";
createRoot(document.getElementById("root")!).render(
  createElement(
    "main",
    { style: { fontFamily: "sans-serif", padding: "2rem" } },
    createElement("h1", null, "Computer setup is ready"),
    createElement(
      "p",
      null,
      "Send HR a screenshot of this page and your passed setup check. Then close this preview and wait for the exam files.",
    ),
  ),
);
