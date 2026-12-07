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

// Kartu stack di kiri & kanan foto (nggak numpuk di atas foto)
const cardsLeft = [
  { label: "Laravel", icon: devicon("laravel/laravel-original.svg"), rotate: -5, float: 6, dur: 5.5 },
  { label: "MySQL", icon: devicon("mysql/mysql-original.svg"), rotate: 4, float: 8, dur: 6 },
];
const cardsRight = [
  { label: "React", icon: devicon("react/react-original.svg"), rotate: 5, float: 8, dur: 6.5 },
  { label: "Figma", icon: devicon("figma/figma-original.svg"), rotate: -4, float: 6, dur: 5 },
];

// progress scroll (0..1) -> nilai. Pakai fungsi, bukan versi array useTransform:
// versi array untuk opacity dijalankan lewat animasi scroll bawaan browser dan hasilnya meleset.
const range = (a, b, from, to) => (v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return from + (to - from) * t;
};

function StackCard({ card, delay, reduceMotion }) {
  return (
    <Reveal delay={delay}>
      <motion.div
        className="stack-card"
        style={{ rotate: card.rotate }}
        animate={reduceMotion ? undefined : { y: [0, -card.float, 0] }}
        transition={{ duration: card.dur, repeat: Infinity, ease: "easeInOut" }}
      >
        <img src={card.icon} alt="" width="20" height="20" />
        {card.label}
      </motion.div>
    </Reveal>
  );
}

export default function Hero() {
  const sceneRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // 0 = hero penuh di layar, 1 = hero sudah lewat ke atas. Balik scroll = balik ke awal.
  const { scrollYProgress: p } = useScroll({ target: sceneRef, offset: ["start start", "end start"] });

  // Paralaks pelan saat hero ditinggalkan. Foto & teks naik paling cepat, kartu sedang,
  // tulisan FULLSTACK (di bawah foto) paling pelan, jadi jaraknya makin renggang dan nggak pernah numpuk.
  const frontY = useTransform(p, range(0, 1, 0, -110));
  const frontOpacity = useTransform(p, range(0.1, 0.75, 1, 0));
  const cardsY = useTransform(p, range(0, 1, 0, -60));
  const outlineY = useTransform(p, range(0, 1, 0, -20));
  const cueOpacity = useTransform(p, range(0, 0.12, 1, 0));

  const s = (style) => (reduceMotion ? undefined : style);

  return (
    <section className="hero" id="home" ref={sceneRef}>
      <div className="hero-inner container">
        <motion.div className="hero-copy" style={s({ y: frontY, opacity: frontOpacity })}>
          <Reveal as="h1" className="hero-title">
            Aku bangun web dari database sampai tampilannya.
          </Reveal>
          <Reveal as="p" className="hero-meta" delay={150}>
            {profile.name} · {profile.role} · {profile.city}
          </Reveal>
          <Reveal as="p" className="hero-desc" delay={300}>
            Mahasiswa Sistem Informasi UKRI. Aku ngerjain backend pakai Laravel dan MySQL, frontend pakai React, dan
            kalau perlu desain UI-nya sendiri di Figma.
          </Reveal>
          <Reveal className="hero-actions" delay={450}>
            <a href="#work" className="btn btn-primary">
              Lihat karya <Icon name="arrow" size={18} />
            </a>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn-outline" onClick={trackCVDownload}>
              Download CV
            </a>
          </Reveal>
          <Reveal className="hero-socials" delay={600}>
            {socials.map((item) => (
              <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="icon-btn" aria-label={item.label}>
                <Icon name={item.icon} />
              </a>
            ))}
          </Reveal>
        </motion.div>

        <div className="hero-visual">
          <div className="photo-zone">
            <motion.div className="card-col" style={s({ y: cardsY })} aria-hidden="true">
              {cardsLeft.map((card, i) => (
                <StackCard key={card.label} card={card} delay={500 + i * 150} reduceMotion={reduceMotion} />
              ))}
            </motion.div>

            <motion.div className="hero-photo" style={s({ y: frontY, opacity: frontOpacity })}>
              <Reveal delay={200}>
                <figure className="polaroid">
                  <img src={profile.photo} alt={`Foto ${profile.name}`} />
                  <figcaption>
                    <span>alya.jpg</span>
                    <span>{profile.city}</span>
                  </figcaption>
                </figure>
              </Reveal>
              <NameCursor label="hai, aku Alya" className="hero-cursor" />
            </motion.div>

            <motion.div className="card-col" style={s({ y: cardsY })} aria-hidden="true">
              {cardsRight.map((card, i) => (
                <StackCard key={card.label} card={card} delay={575 + i * 150} reduceMotion={reduceMotion} />
              ))}
            </motion.div>
          </div>

          <motion.div className="hero-outline-wrap" style={s({ y: outlineY })} aria-hidden="true">
            <Reveal as="span" className="hero-outline" delay={350}>
              FULLSTACK
            </Reveal>
          </motion.div>
        </div>
      </div>

      <motion.a href="#work" className="scroll-cue" style={s({ opacity: cueOpacity })}>
        <span>Scroll down</span>
        <Icon name="chevron" size={18} />
      </motion.a>
    </section>
  );
}
