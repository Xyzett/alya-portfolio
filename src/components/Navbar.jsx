import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useIntroDone } from "./Motion.jsx";

// Urutan menu sesuai permintaan; tujuan link tetap ke section yang sama
const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Projects" },
  { id: "gallery", label: "Gallery" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

// Menandai menu sesuai section yang sedang terlihat di layar
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    // Simpan semua section yang sedang kena garis tengah layar, lalu pilih yang pertama.
    // (Dulu cuma "yang terakhir masuk", jadi menu bisa nyangkut waktu scroll balik ke atas.)
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        const first = ids.find((id) => visible.has(id));
        if (first) setActive(alias[first] ?? first);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

// section yang dipantau buat nentuin menu aktif. "experience" ada di dalam "about",
// jadi ditaruh duluan biar menang waktu daftar pengalaman yang lagi di tengah layar.
const ids = ["home", "experience", "about", "work", "stack", "gallery", "contact"];
// Tech stack nggak punya menu sendiri: lanjutan Projects
const alias = { stack: "work" };

export default function Navbar() {
  const active = useActiveSection(ids);
  const ready = useIntroDone();

  return (
    <motion.header
      className="nav-wrap"
      initial={{ y: -80, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <nav className="nav">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`nav-link ${active === link.id ? "is-active" : ""}`}
            aria-current={active === link.id ? "true" : undefined}
          >
            {/* Kapsul navy yang geser mulus ke menu aktif */}
            {active === link.id && (
              <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <span className="nav-label">{link.label}</span>
          </a>
        ))}
      </nav>
    </motion.header>
  );
}
