import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { profile, socials } from "../data.js";
import { Icon, NameCursor } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import { Magnetic, SplitText, Tilt, useIntroDone } from "./Motion.jsx";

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

function StackCard({ card, delay, reduceMotion, mouseX, mouseY, depth }) {
  // ikut gerak mouse sedikit (maks ±8px), arah berlawanan biar kerasa ada kedalaman
  const x = useTransform(mouseX, (v) => v * -8 * depth);
  const y = useTransform(mouseY, (v) => v * -8 * depth);
  return (
    <Reveal delay={delay}>
      <motion.div style={reduceMotion ? undefined : { x, y }}>
      <motion.div
        className="stack-card"
        style={{ rotate: card.rotate }}
        animate={{ y: [0, -card.float, 0] }}
        transition={{ duration: card.dur, repeat: Infinity, ease: "easeInOut" }}
      >
        <img src={card.icon} alt="" width="20" height="20" />
        {card.label}
      </motion.div>
      </motion.div>
    </Reveal>
  );
}

export default function Hero() {
  const sceneRef = useRef(null);
  const reduceMotion = false; // full animasi apa pun setting OS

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

  // Posisi mouse di hero, -1..1 (dipakai kartu stack)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const mouseX = useSpring(mx, { stiffness: 80, damping: 18 });
  const mouseY = useSpring(my, { stiffness: 80, damping: 18 });
  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };
  const ready = useIntroDone(); // kalau intro main, judul nunggu intronya selesai (atau di-skip)

  return (
    <section className="hero" id="home" ref={sceneRef} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="hero-inner container">
        <motion.div className="hero-copy" style={s({ y: frontY, opacity: frontOpacity })}>
          <Reveal as="p" className="hero-status">
            <span className="hero-status-dot" aria-hidden="true" />
            {profile.status}
          </Reveal>
          <SplitText
            as="h1"
            className="hero-title"
            text="Developer yang ngerti kebutuhan sistem dan kebutuhan pengguna."
            delay={0.1}
            play={ready}
          />
          <Reveal as="p" className="hero-meta" delay={150}>
            {profile.name} · {profile.role} · {profile.city}
          </Reveal>
          <Reveal as="p" className="hero-desc" delay={300}>
            Mahasiswa S1 Sistem Informasi UKRI yang berfokus pada pengembangan aplikasi web secara fullstack, mulai dari
            backend hingga frontend. Memiliki ketertarikan pada UI/UX Design.
          </Reveal>
          <Reveal className="hero-actions" delay={450}>
            <Magnetic>
              <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn-primary" onClick={trackCVDownload}>
                Download CV
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#work" className="btn btn-outline">
                View portfolio <Icon name="arrow" size={18} />
              </a>
            </Magnetic>
          </Reveal>
          <Reveal className="hero-socials" delay={600}>
            {socials.map((item) => (
              <Magnetic key={item.url} strength={0.4}>
                <a href={item.url} target="_blank" rel="noreferrer" className="icon-btn" aria-label={item.label}>
                  <Icon name={item.icon} />
                </a>
              </Magnetic>
            ))}
          </Reveal>
        </motion.div>

        <div className="hero-visual">
          <div className="photo-zone">
            <motion.div className="card-col" style={s({ y: cardsY })} aria-hidden="true">
              {cardsLeft.map((card, i) => (
                <StackCard key={card.label} card={card} delay={500 + i * 150} reduceMotion={reduceMotion} mouseX={mouseX} mouseY={mouseY} depth={i ? 0.6 : 1} />
              ))}
            </motion.div>

            <motion.div className="hero-photo" style={s({ y: frontY, opacity: frontOpacity })}>
              <Reveal delay={200}>
                <Tilt max={6}>
                <figure className="polaroid">
                  <img src={profile.photo} alt={`Foto ${profile.name}`} />
                  <figcaption>
                    <span>{profile.city}</span>
                  </figcaption>
                </figure>
                </Tilt>
              </Reveal>
              <NameCursor label="hai, aku Alya" className="hero-cursor" />
            </motion.div>

            <motion.div className="card-col" style={s({ y: cardsY })} aria-hidden="true">
              {cardsRight.map((card, i) => (
                <StackCard key={card.label} card={card} delay={575 + i * 150} reduceMotion={reduceMotion} mouseX={mouseX} mouseY={mouseY} depth={i ? 1 : 0.6} />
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

      <motion.a href="#about" className="scroll-cue" style={s({ opacity: cueOpacity })}>
        <span>Scroll down</span>
        <Icon name="chevron" size={18} />
      </motion.a>
    </section>
  );
}
