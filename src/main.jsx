import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./style.css";

// Tirai pembuka cuma main sekali per kunjungan, dan nggak main kalau "kurangi animasi" aktif.
// Kelas ini dipakai CSS untuk menunda animasi hero sampai tirainya naik.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && !sessionStorage.getItem("introSeen")) {
  document.documentElement.classList.add("intro");
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
