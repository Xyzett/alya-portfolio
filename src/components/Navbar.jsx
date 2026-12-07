import { useEffect, useState } from "react";
import { NameCursor } from "./Icons.jsx";

const links = [
  { id: "home", label: "Home" },
  { id: "work", label: "Karya" },
  { id: "about", label: "Tentang" },
  { id: "contact", label: "Kontak" },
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
        if (first) setActive(first);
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

const ids = links.map((l) => l.id);

export default function Navbar() {
  const active = useActiveSection(ids);

  return (
    <header className="nav-wrap">
      <nav className="nav">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`nav-link ${active === link.id ? "is-active" : ""}`}
            aria-current={active === link.id ? "true" : undefined}
          >
            {link.label}
            {active === link.id && <NameCursor label="Alya" color="var(--accent)" className="nav-cursor" />}
          </a>
        ))}
      </nav>
    </header>
  );
}
