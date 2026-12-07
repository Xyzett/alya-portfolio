import { useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav>
      <h2 className="logo">Portofolio.</h2>

      <ul id="menu" className={menuOpen ? "active" : ""}>
        {links.map((link) => (
          <li key={link.href}>
            {/* Tutup menu mobile setelah link diklik */}
            <a href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <span className="material-icons menu-btn" onClick={() => setMenuOpen((open) => !open)}>
        menu
      </span>
    </nav>
  );
}
