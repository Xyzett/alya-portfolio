import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./style.css";

// Tirai pembuka main sekali per kunjungan, cuma di halaman utama (setting "kurangi animasi" di OS sengaja diabaikan).
// Kelas ini dipakai CSS untuk menunda animasi hero sampai tirainya naik.
if (location.pathname === "/" && !sessionStorage.getItem("introSeen")) {
  document.documentElement.classList.add("intro");
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
