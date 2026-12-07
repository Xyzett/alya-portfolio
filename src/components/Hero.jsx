import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { profile, socials } from "../data.js";
import { Icon, NameCursor } from "./Icons.jsx";

function trackCVDownload() {
  window.gtag?.("event", "download_cv", {
    event_category: "engagement",
    event_label: "CV Download",
  });
}

const devicon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

// Kartu stack di layer tengah. x/y = posisi akhir (% dari panggung).
const floatingCards = [
  { label: "Laravel", icon: devicon("laravel/laravel-original.svg"), x: 29, y: 42, rotate: -6, float: 10, dur: 5.5 },
  { label: "React", icon: devicon("react/react-original.svg"), x: 71, y: 40, rotate: 5, float: 14, dur: 6.5 },
  { label: "MySQL", icon: devicon("mysql/mysql-original.svg"), x: 26, y: 82, rotate: 4, float: 12, dur: 6 },
  { label: "Figma", icon: devicon("figma/figma-original.svg"), x: 74, y: 84, rotate: -4, float: 9, dur: 5 },
];

// Ubah progress scroll (0..1) jadi nilai: di bawah `a` = from, di atas `b` = to, di antaranya bergeser rata.
// Sengaja pakai fungsi (bukan versi array useTransform): versi array untuk opacity dijalankan
// framer-motion lewat animasi scroll bawaan browser, dan di hero ini hasilnya meleset.
const range = (a, b, from, to) => (v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return from + (to - from) * t;
};

// Efek panggung cuma di layar lebar; di HP / tablet hero tampil biasa (bertumpuk).
function useWideScreen() {
  const query = "(min-width: 1100px) and (min-height: 620px)";
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setWide(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return wide;
}

export default function Hero() {
  const sceneRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const wide = useWideScreen();
  const animated = wide && !reduceMotion;

  // 0 = awal (hero baru dibuka), 1 = panggung selesai, hero mulai lewat ke atas
  const { scrollYProgress: p } = useScroll({ target: sceneRef, offset: ["start start", "end end"] });

  // Frame depan: jendelanya membesar, lalu frame memudar dan hilang
  const windowScale = useTransform(p, range(0, 0.3, 1, 7));
  const frameOpacity = useTransform(p, range(0.12, 0.3, 1, 0));
  const cueOpacity = useTransform(p, range(0, 0.05, 1, 0));

  // Background dot grid ikut nge-zoom
  const bgScale = useTransform(p, range(0, 0.55, 1, 1.35));

  // Belakang: tulisan outline, paling pelan
  const outlineY = useTransform(p, range(0, 1, 0, 60));
  const outlineScale = useTransform(p, range(0, 1, 1, 1.06));

  // Tengah: kartu stack menyebar keluar dari tengah, gerak sedang
  const midScale = useTransform(p, range(0, 0.5, 0.5, 1));
  const midY = useTransform(p, range(0, 1, 0, -40));
  const midOpacity = useTransform(p, range(0.1, 0.3, 0, 1));

  // Depan: foto kecil di tengah -> membesar, turun sedikit kasih ruang buat judul
  const photoScale = useTransform(p, range(0, 0.5, 0.55, 1));
  const photoY = useTransform(p, (v) => `${range(0, 0.5, 0, 14)(v)}vh`);

  // Judul: samar di awal, fade-in jelas di tengah
  const titleOpacity = useTransform(p, range(0.15, 0.42, 0.08, 1));
  const titleFilter = useTransform(p, (v) => `blur(${range(0.15, 0.42, 8, 0)(v)}px)`);
  const titleY = useTransform(p, range(0.15, 0.42, 28, 0));

  // Deskripsi (kiri) dan tombol (kanan) masuk terakhir
  const sideOpacity = useTransform(p, range(0.38, 0.56, 0, 1));
  const leftX = useTransform(p, range(0.38, 0.56, -32, 0));
  const rightX = useTransform(p, range(0.38, 0.56, 32, 0));

  const s = (style) => (animated ? style : undefined); // HP / kurangi animasi: tanpa efek scroll

  return (
    <section className={`hero-scene ${animated ? "is-animated" : "is-static"}`} id="home" ref={sceneRef}>
      <div className="hero-stage">
        {/* Background dot grid (ikut zoom) */}
        <motion.div className="hero-bg" style={s({ scale: bgScale })} aria-hidden="true" />

        {/* Layer belakang: tulisan outline besar, paling pelan */}
        <motion.div className="hero-back" style={s({ y: outlineY, scale: outlineScale })} aria-hidden="true">
          <span className="hero-outline">FULLSTACK</span>
        </motion.div>

        {/* Layer tengah: kartu stack */}
        <motion.div className="hero-mid" style={s({ scale: midScale, y: midY, opacity: midOpacity })} aria-hidden="true">
          {floatingCards.map((card) => (
            <motion.div
              key={card.label}
              className="float-card"
              style={{ left: `${card.x}%`, top: `${card.y}%`, rotate: card.rotate }}
              animate={reduceMotion ? undefined : { y: [0, -card.float, 0] }}
              transition={{ duration: card.dur, repeat: Infinity, ease: "easeInOut" }}
            >
              <img src={card.icon} alt="" width="22" height="22" />
              {card.label}
            </motion.div>
          ))}
        </motion.div>

        {/* Judul: muncul di tengah atas */}
        <motion.h1 className="hero-title" style={s({ opacity: titleOpacity, filter: titleFilter, y: titleY })}>
          Aku bangun web dari database sampai tampilannya.
        </motion.h1>

        {/* Foto: kecil di tengah -> zoom membesar */}
        <motion.div className="hero-photo" style={s({ scale: photoScale, y: photoY })}>
          <figure className="polaroid">
            <img src={profile.photo} alt={`Foto ${profile.name}`} />
            <figcaption>
              <span>alya.jpg</span>
              <span>{profile.city}</span>
            </figcaption>
          </figure>
          <NameCursor label="hai, aku Alya" className="hero-cursor" />
        </motion.div>

        {/* Kiri: nama + deskripsi */}
        <motion.div className="hero-side hero-left" style={s({ opacity: sideOpacity, x: leftX })}>
          <p className="hero-meta">
            {profile.name} · {profile.role} · {profile.city}
          </p>
          <p className="hero-desc">
            Mahasiswa Sistem Informasi UKRI. Aku ngerjain backend pakai Laravel dan MySQL, frontend pakai React, dan
            kalau perlu desain UI-nya sendiri di Figma.
          </p>
        </motion.div>

        {/* Kanan: tombol + sosmed */}
        <motion.div className="hero-side hero-right" style={s({ opacity: sideOpacity, x: rightX })}>
          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              Lihat karya <Icon name="arrow" size={18} />
            </a>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn-outline" onClick={trackCVDownload}>
              Download CV
            </a>
          </div>
          <div className="hero-socials">
            {socials.map((item) => (
              <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="icon-btn" aria-label={item.label}>
                <Icon name={item.icon} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Frame depan: navy, dengan jendela kecil di tengah yang membesar lalu hilang */}
        <motion.div className="hero-frame" style={s({ opacity: frameOpacity })} aria-hidden="true">
          <motion.div className="hero-window" style={s({ scale: windowScale })} />
        </motion.div>

        {/* Tombol Scroll Down */}
        <motion.a
          href="#work"
          className="scroll-cue"
          style={s({ opacity: cueOpacity })}
          aria-label="Scroll ke bawah"
          onClick={(e) => {
            if (!animated) return; // tanpa efek panggung: langsung lompat ke Karya
            e.preventDefault(); // dengan efek: scroll pelan satu layar supaya animasinya kelihatan
            window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" });
          }}
        >
          <span>Scroll down</span>
          <Icon name="chevron" size={18} />
        </motion.a>
      </div>
    </section>
  );
}
