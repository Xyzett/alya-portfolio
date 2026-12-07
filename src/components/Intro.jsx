import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { finishIntro, introPlaying } from "./Motion.jsx";

const ease = [0.2, 0.7, 0.2, 1];
const zoomEase = [0.7, 0, 0.3, 1];
const devicon = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

// Jadwal (detik). Total ±3 detik.
const T = {
  lidOpen: 0.35, // laptop tertutup sebentar, lalu tutupnya kebuka
  lidDur: 0.65,
  screenOn: 0.95, // layar nyala
  welcome: 1.2, // tulisan besar di bawah laptop (tampil ±0,9 detik)
  zoom: 2.1, // layar nge-zoom jadi hero
  zoomDur: 0.6,
  heroIn: 2.45, // hero mulai muncul di balik layar yang lagi nge-zoom
  end: 2.75, // lapisan intro mulai hilang (fade 0.25 detik) -> selesai ±3 detik
};

// Pemanis di pinggir: samar, abu-abu muda. side = kiri/kanan, y = posisi atas (%)
const snippets = [
  { text: 'console.log("Hello, World!")', side: "left", y: 10 },
  { text: 'print("Hello, Alya")', side: "right", y: 22 },
  { text: 'echo "Hello World";', side: "left", y: 76 },
  { text: "<h1>Hello, I'm Alya</h1>", side: "right", y: 88 },
];
const chips = [
  { label: "Laravel", icon: devicon("laravel"), cls: "chip-1" },
  { label: "React", icon: devicon("react"), cls: "chip-2" },
  { label: "MySQL", icon: devicon("mysql"), cls: "chip-3" },
  { label: "Figma", icon: devicon("figma"), cls: "chip-4" },
];

// Tirai pembuka: laptop tertutup -> kebuka -> layar nyala -> WELCOME -> layar nge-zoom jadi hero.
// Sekali per kunjungan (sessionStorage). Klik / Esc / Enter / spasi = skip.
export default function Intro() {
  const [show, setShow] = useState(introPlaying);
  const [zoom, setZoom] = useState(null); // transform laptop saat nge-zoom
  const laptopRef = useRef(null);
  const screenRef = useRef(null);
  const [fast, setFast] = useState(false); // true kalau di-skip: hilangnya lebih cepat

  const skip = useCallback(() => {
    setFast(true);
    finishIntro();
    setShow(false);
  }, []);

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem("introSeen", "1");

    // Hitung zoom: titik tengah layar laptop pindah ke tengah viewport,
    // lalu diperbesar sampai layarnya nutupin seluruh viewport.
    const startZoom = () => {
      const lap = laptopRef.current?.getBoundingClientRect();
      const scr = screenRef.current?.getBoundingClientRect();
      if (!lap || !scr) return;
      const cx = scr.left + scr.width / 2;
      const cy = scr.top + scr.height / 2;
      const scale = Math.max(innerWidth / scr.width, innerHeight / scr.height) * 1.15;
      setZoom({
        originX: `${cx - lap.left}px`,
        originY: `${cy - lap.top}px`,
        x: innerWidth / 2 - cx,
        y: innerHeight / 2 - cy,
        scale,
      });
    };

    const timers = [
      setTimeout(startZoom, T.zoom * 1000),
      setTimeout(finishIntro, T.heroIn * 1000),
      setTimeout(() => setShow(false), T.end * 1000),
    ];
    const onKey = (e) => {
      if (["Escape", "Enter", " "].includes(e.key)) skip();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
    };
  }, [show, skip]);

  const zooming = zoom !== null;

  return (
    <AnimatePresence onExitComplete={finishIntro}>
      {show && (
        <motion.div
          className={`intro${zooming ? " is-zooming" : ""}`}
          aria-hidden="true"
          onClick={skip}
          exit={{ opacity: 0 }}
          transition={{ duration: fast ? 0.2 : 0.25 }}
        >
          {/* pemanis pinggir, hilang duluan pas zoom */}
          <motion.div className="intro-deco" animate={{ opacity: zooming ? 0 : 1 }} transition={{ duration: 0.25 }}>
            {snippets.map((s, i) => (
              <motion.span
                key={s.text}
                className={`intro-snippet ${s.side}`}
                style={{ top: `${s.y}%` }}
                initial={{ opacity: 0, x: s.side === "left" ? -12 : 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease }}
              >
                {s.text}
              </motion.span>
            ))}
            {chips.map((c, i) => (
              <span key={c.label} className={`intro-chip ${c.cls}`}>
                <motion.span
                  className="intro-chip-inner"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: [0, -8, 0] }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.2 + i * 0.08 },
                    y: { duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <img src={c.icon} alt="" width="16" height="16" />
                  {c.label}
                </motion.span>
              </span>
            ))}
          </motion.div>

          <div className="intro-stage">
            <motion.div
              ref={laptopRef}
              className="intro-laptop"
              style={zooming ? { originX: zoom.originX, originY: zoom.originY } : undefined}
              animate={zooming ? { x: zoom.x, y: zoom.y, scale: zoom.scale } : { x: 0, y: 0, scale: 1 }}
              transition={{ duration: T.zoomDur, ease: zoomEase }}
            >
              <div className="lap-hinge">
                <motion.div
                  className="lap-lid"
                  initial={{ rotateX: 86 }}
                  animate={{ rotateX: 0 }}
                  transition={{ duration: T.lidDur, delay: T.lidOpen, ease: [0.3, 0.6, 0.3, 1] }}
                >
                  <motion.div
                    ref={screenRef}
                    className="lap-screen"
                    initial={{ backgroundColor: "#0b1226" }}
                    animate={{ backgroundColor: zooming ? "#f7f8fb" : "#1f3570" }}
                    transition={zooming ? { duration: 0.18 } : { duration: 0.3, delay: T.screenOn }}
                  >
                    <motion.div
                      className="lap-screen-text"
                      initial={{ opacity: 0, y: 6 }}
                      animate={zooming ? { opacity: 0 } : { opacity: 1, y: 0 }}
                      transition={zooming ? { duration: 0.15 } : { duration: 0.4, delay: T.screenOn + 0.1, ease }}
                    >
                      <strong>Alya Fauziah</strong>
                      <span>Fullstack Developer</span>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
              <div className="lap-base" />
            </motion.div>

            <motion.div
              className="intro-welcome"
              initial={{ opacity: 0, y: 16 }}
              animate={zooming ? { opacity: 0, y: 0 } : { opacity: 1, y: 0 }}
              transition={zooming ? { duration: 0.15 } : { duration: 0.5, delay: T.welcome, ease }}
            >
              <h2>WELCOME TO MY PORTFOLIO</h2>
              <p>
                Alya Fauziah <span>·</span> Fullstack Developer
              </p>
            </motion.div>
          </div>

          <motion.span
            className="intro-skip"
            initial={{ opacity: 0 }}
            animate={{ opacity: zooming ? 0 : 1 }}
            transition={{ duration: 0.3, delay: zooming ? 0 : 0.4 }}
          >
            klik di mana aja buat skip
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
