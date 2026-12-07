import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { introPlaying } from "./Motion.jsx";

const name = "Alya Fauziah";

// Tirai pembuka: muncul sekali per kunjungan (sessionStorage), nama selesai muncul ±0,85 detik,
// ditahan sebentar, lalu tirainya naik.
export default function Intro() {
  const [show, setShow] = useState(introPlaying);

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem("introSeen", "1");
    const t = setTimeout(() => setShow(false), 1150);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <AnimatePresence onExitComplete={() => document.documentElement.classList.remove("intro")}>
      {show && (
        <motion.div
          className="intro"
          aria-hidden="true"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="intro-name">
            {name.split("").map((ch, i) => (
              <span key={i} className="word-mask">
                <motion.span
                  className="word"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.5, delay: 0.05 + i * 0.025, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              </span>
            ))}
          </div>
          <motion.div
            className="intro-bar"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
          />
          <motion.p
            className="intro-role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.55 }}
          >
            Fullstack Developer
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
