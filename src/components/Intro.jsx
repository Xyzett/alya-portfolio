import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { INTRO_HOLD, introPlaying } from "./Motion.jsx";

const welcome = "WELCOME TO MY PORTFOLIO";
const ease = [0.2, 0.7, 0.2, 1];

// Potongan kode yang melayang pelan di background.
// left = jarak dari kiri, right = jarak dari kanan (biar nggak kepotong tepi layar).
// wide: cuma tampil di layar lebar, di HP bakal nabrak laptop.
const tokens = [
  { text: "php artisan serve", left: 6, y: 12, d: 0 },
  { text: "</>", right: 16, y: 9, d: 0.4 },
  { text: "SELECT * FROM projects;", right: 8, y: 80, d: 0.2, wide: true },
  { text: "{ }", left: 12, y: 72, d: 0.6 },
  { text: "useState()", right: 6, y: 34, d: 0.3, wide: true },
  { text: "git push origin main", left: 4, y: 42, d: 0.5, wide: true },
  { text: "npm install", left: 30, y: 88, d: 0.1 },
  { text: "Route::get()", left: 40, y: 6, d: 0.7 },
  { text: "<div>", right: 6, y: 60, d: 0.2 },
  { text: "200 OK", left: 20, y: 25, d: 0.8 },
];

// Baris yang "diketik" di layar laptop: [teks, waktu mulai]
const lines = [
  { text: "$ npm run dev", at: 0.75, cls: "cmd" },
  { text: "✓ database connected", at: 1.2 },
  { text: "✓ backend ready", at: 1.5 },
  { text: "✓ frontend ready", at: 1.8 },
];

function Laptop() {
  const draw = (delay) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { pathLength: { duration: 0.9, delay, ease: "easeInOut" }, opacity: { duration: 0.1, delay } },
  });
  return (
    <div className="intro-laptop">
      <svg viewBox="0 0 360 230" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <motion.rect x="40" y="10" width="280" height="186" rx="12" {...draw(0.05)} />
        <motion.rect
          x="52"
          y="22"
          width="256"
          height="162"
          rx="4"
          stroke="none"
          className="intro-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.55 }}
        />
        <motion.path d="M8 200 H352 L338 218 Q335 222 328 222 H32 Q25 222 22 218 Z" {...draw(0.3)} />
        <motion.path d="M150 200 Q154 207 164 207 H196 Q206 207 210 200" {...draw(0.45)} />
      </svg>
      <div className="intro-code">
        {lines.map((l) => (
          <motion.div
            key={l.text}
            className={l.cls}
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 0.35, delay: l.at, ease: "linear" }}
          >
            {l.text}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Tirai pembuka: sekali per kunjungan (sessionStorage). Laptop digambar, layarnya ngetik,
// muncul WELCOME TO MY PORTFOLIO + loading 0-100%, lalu tirainya naik.
export default function Intro() {
  const [show, setShow] = useState(introPlaying);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem("introSeen", "1");
    const counter = animate(0, 100, { duration: INTRO_HOLD - 0.25, ease: "easeInOut", onUpdate: (v) => setPct(Math.round(v)) });
    const t = setTimeout(() => setShow(false), INTRO_HOLD * 1000);
    return () => {
      counter.stop();
      clearTimeout(t);
    };
  }, [show]);

  return (
    <AnimatePresence onExitComplete={() => document.documentElement.classList.remove("intro")}>
      {show && (
        <motion.div
          className="intro"
          aria-hidden="true"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="intro-grid" />
          <div className="intro-glow" />

          {tokens.map((tk, i) => (
            <span
              key={tk.text}
              className={`intro-token${tk.wide ? " is-wide" : ""}`}
              style={{ top: `${tk.y}%`, ...(tk.right != null ? { right: `${tk.right}%` } : { left: `${tk.left}%` }) }}
            >
              <motion.span
                style={{ display: "inline-block" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: -14 }}
                transition={{ opacity: { duration: 0.8, delay: tk.d }, y: { duration: 4 + (i % 3), delay: tk.d, ease: "easeOut" } }}
              >
                {tk.text}
              </motion.span>
            </span>
          ))}

          <div className="intro-center">
            <Laptop />

            <h2 className="intro-welcome" aria-label={welcome}>
              {welcome.split(" ").map((word, wi, arr) => {
                const start = arr.slice(0, wi).join(" ").length + (wi ? 1 : 0);
                return (
                  <span key={wi} className="intro-word">
                    {word.split("").map((ch, ci) => (
                      <span key={ci} className="word-mask">
                        <motion.span
                          className="word"
                          initial={{ y: "110%" }}
                          animate={{ y: "0%" }}
                          transition={{ duration: 0.5, delay: 1.0 + (start + ci) * 0.03, ease }}
                        >
                          {ch}
                        </motion.span>
                      </span>
                    ))}
                  </span>
                );
              })}
            </h2>

            <motion.p
              className="intro-role"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.9, ease }}
            >
              Alya Fauziah <span>·</span> Fullstack Developer
            </motion.p>
          </div>

          <div className="intro-loader">
            <div className="intro-loader-text">
              <span>loading portfolio</span>
              <span>{pct}%</span>
            </div>
            <div className="intro-loader-track">
              <div className="intro-loader-fill" style={{ transform: `scaleX(${pct / 100})` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
