import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { profile, socials } from "../data.js";
import { Icon, NameCursor } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

function trackCVDownload() {
  window.gtag?.("event", "download_cv", {
    event_category: "engagement",
    event_label: "CV Download",
  });
}

const devicon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

// Kartu ngambang di layer tengah. x/y = posisi (%), float = jarak naik-turun, dur = lama 1 putaran.
const floatingCards = [
  { label: "Laravel", icon: devicon("laravel/laravel-original.svg"), x: 47, y: 16, rotate: -6, float: 10, dur: 5.5 },
  { label: "React", icon: devicon("react/react-original.svg"), x: 88, y: 22, rotate: 5, float: 14, dur: 6.5 },
  { label: "MySQL", icon: devicon("mysql/mysql-original.svg"), x: 50, y: 74, rotate: 4, float: 12, dur: 6 },
  { label: "Figma", icon: devicon("figma/figma-original.svg"), x: 9, y: 90, rotate: -4, float: 9, dur: 5 },
];

export default function Hero() {
  const sceneRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // 0 = hero masih penuh di layar, 1 = hero sudah lewat semua ke atas
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end start"] });

  // Makin "belakang" makin lambat: layer belakang ikut turun (terasa pelan),
  // layer depan naik lebih cepat dari scroll dan memudar.
  const backY = useTransform(scrollYProgress, [0, 1], [0, 320]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const frontY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  // Opacity sengaja pakai fungsi: versi array dijalankan framer-motion lewat
  // animasi scroll bawaan browser, dan di hero ini hasilnya meleset (sudah pudar di posisi paling atas).
  const frontOpacity = useTransform(scrollYProgress, (v) => Math.max(0, 1 - v / 0.6));
  const cueOpacity = useTransform(scrollYProgress, (v) => Math.max(0, 1 - v / 0.12));

  const still = reduceMotion ? {} : null; // kalau "kurangi animasi" aktif, semua layer diam

  return (
    <section className="hero-scene" id="home" ref={sceneRef}>
      {/* Layer belakang: dot grid + tulisan outline besar */}
      <motion.div className="hero-layer hero-back" style={still ?? { y: backY }} aria-hidden="true">
        <span className="hero-outline">FULLSTACK</span>
      </motion.div>

      {/* Layer tengah: kartu stack yang ngambang */}
      <motion.div className="hero-layer hero-mid" style={still ?? { y: midY }} aria-hidden="true">
        {floatingCards.map((card, i) => (
          <motion.div
            key={card.label}
            className="float-card"
            style={{ left: `${card.x}%`, top: `${card.y}%`, rotate: card.rotate }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={
              reduceMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: 1, y: [0, -card.float, 0] }
            }
            transition={{
              opacity: { duration: 0.5, delay: 0.5 + i * 0.12 },
              scale: { type: "spring", stiffness: 260, damping: 18, delay: 0.5 + i * 0.12 },
              y: { duration: card.dur, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <img src={card.icon} alt="" width="22" height="22" />
            {card.label}
          </motion.div>
        ))}
      </motion.div>

      {/* Layer depan: terminal, judul, foto (paling cepat + memudar) */}
      <motion.div
        className="hero container"
        style={still ?? { y: frontY, opacity: frontOpacity }}
      >
        <div className="hero-text">
          <Reveal className="terminal-chip">
            <span className="muted">~/alya $</span>
            <span>whoami</span>
            <span className="caret" />
          </Reveal>

          <Reveal as="h1" delay={120}>
            Aku bangun web dari database sampai tampilannya.
          </Reveal>

          <Reveal as="p" className="hero-meta" delay={240}>
            {profile.name} · {profile.role} · {profile.city}
          </Reveal>

          <Reveal as="p" className="hero-desc" delay={340}>
            Mahasiswa Sistem Informasi UKRI. Aku ngerjain backend pakai Laravel dan MySQL, frontend pakai React, dan
            kalau perlu desain UI-nya sendiri di Figma.
          </Reveal>

          <Reveal className="hero-actions" delay={440}>
            <a href="#work" className="btn btn-primary">
              Lihat karya <Icon name="arrow" size={18} />
            </a>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn-outline" onClick={trackCVDownload}>
              Download CV
            </a>
            <span className="divider" />
            {socials.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="icon-btn" aria-label={s.label}>
                <Icon name={s.icon} />
              </a>
            ))}
          </Reveal>
        </div>

        <Reveal className="hero-photo" delay={250}>
          <figure className="polaroid">
            <img src={profile.photo} alt={`Foto ${profile.name}`} />
            <figcaption>
              <span>alya.jpg</span>
              <span>{profile.city}</span>
            </figcaption>
          </figure>
          <NameCursor label="hai, aku Alya" className="hero-cursor" />
        </Reveal>
      </motion.div>

      {/* Tombol Scroll Down yang mantul */}
      <motion.a href="#work" className="scroll-cue" style={{ opacity: cueOpacity }} aria-label="Scroll ke bagian Karya">
        <span>Scroll down</span>
        <Icon name="chevron" size={18} />
      </motion.a>
    </section>
  );
}
