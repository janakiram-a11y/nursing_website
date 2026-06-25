import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ThemeProvider } from "@/context/ThemeContext";
import "./index.css";

// Ensure any lingering text-to-speech from previous page loads/refreshes is immediately stopped
if ('speechSynthesis' in window) {
  window.speechSynthesis.pause();
  window.speechSynthesis.resume();
  window.speechSynthesis.cancel();
}

console.log("[ASRAM] hostname:", window.location.hostname, "| href:", window.location.href);

// Disable-devtools protection (nursing.asram.edu.in) — commented out for now.
// const hostname = window.location.hostname.toLowerCase();
// const PROTECTED_HOSTS = ["nursing.asram.edu.in"];
// const isProtectedHost = PROTECTED_HOSTS.includes(hostname);
//
// if (isProtectedHost) {
//   const WIDTH_THRESHOLD = 200;
//   const HEIGHT_THRESHOLD = 250;
//
//   let redirectTriggered = false;
//   const redirectToBlockPage = () => {
//     if (redirectTriggered) return;
//     redirectTriggered = true;
//     const blockUrl = `https://theajack.github.io/disable-devtool/404.html?h=${encodeURIComponent(window.location.hostname)}`;
//     window.location.replace(blockUrl);
//   };
//   const checkDevtools = () => {
//     if (redirectTriggered) return;
//     const widthDelta = window.outerWidth - window.innerWidth;
//     const heightDelta = window.outerHeight - window.innerHeight;
//     if (widthDelta > WIDTH_THRESHOLD || heightDelta > HEIGHT_THRESHOLD) {
//       redirectToBlockPage();
//     }
//   };
//   window.addEventListener("resize", checkDevtools);
//   setInterval(checkDevtools, 500);
//   checkDevtools();
//
//   document.addEventListener("contextmenu", (event) => event.preventDefault());
//   document.addEventListener("keydown", (event) => {
//     if (event.key === "F12") event.preventDefault();
//     if ((event.ctrlKey || event.metaKey) && event.shiftKey && ["I", "J", "C"].includes(event.key.toUpperCase())) {
//       event.preventDefault();
//     }
//     if ((event.ctrlKey || event.metaKey) && event.key.toUpperCase() === "U") {
//       event.preventDefault();
//     }
//   });
// }

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </BrowserRouter>
);
