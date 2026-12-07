import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const WORD = "PORTOFOLIO";
const HOLE = 4; // huruf O ke-2 (paling tengah): kita "masuk" lewat lubangnya

// nilai scroll 0..1 -> 0..1 dalam rentang [a, b]
const clamp01 = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));

// Tulisan PORTOFOLIO 3D besar di tengah layar. Saat di-scroll, kamera "masuk" ke lubang huruf O,
// hurufnya membesar sampai lewat ke pinggir layar, lalu kartu project muncul setelahnya.
export default function PortfolioScene({ count }) {
  const sceneRef = useRef(null);
  const wordRef = useRef(null);
  const holeRef = useRef(null);
  const baseRef = useRef(null);
  const reduce = useReducedMotion();
  const [origin, setOrigin] = useState({ x: "50%", y: "50%" });

  // Titik pusat zoom = tengah lubang huruf O (dihitung dari ukuran huruf sebenarnya)
  useLayoutEffect(() => {
    const measure = () => {
      const word = wordRef.current;
      const hole = holeRef.current;
      const base = baseRef.current;
      if (!word || !hole || !base) return;
      // pakai posisi layout (offset), bukan getBoundingClientRect: tulisannya lagi miring 3D,
      // jadi kotak di layar nggak sama dengan posisi asli hurufnya
      const holeLeft = hole.offsetLeft;
      const baseline = hole.offsetTop + base.offsetTop;
      const ctx = document.createElement("canvas").getContext("2d");
      const cs = getComputedStyle(word);
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = ctx.measureText("O");
      // tengah bentuk huruf O yang sebenarnya (bukan tengah kotak hurufnya)
      const glyphMidX = holeLeft + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
      const capMid = baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
      setOrigin({ x: `${glyphMidX}px`, y: `${capMid}px` });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress: p } = useScroll({ target: sceneRef, offset: ["start start", "end end"] });

  // 0-0.1: tulisan tegak dari miring 3D; 0.1-0.62: zoom masuk ke huruf O; 0.5-0.62: hilang,
  // dan kartu project langsung naik mulai ±0.55 (lihat .work-body di CSS)
  const rotateX = useTransform(p, (v) => 22 * (1 - clamp01(v, 0, 0.1)));
  const scale = useTransform(p, (v) => 1 + Math.pow(clamp01(v, 0.1, 0.62), 3) * 90);
  const wordOpacity = useTransform(p, (v) => 1 - clamp01(v, 0.5, 0.62));
  const hintOpacity = useTransform(p, (v) => 1 - clamp01(v, 0.05, 0.14));

  return (
    <div className={`pf-scene ${reduce ? "is-static" : ""}`} ref={sceneRef}>
      <div className="pf-sticky">
        <motion.div className="pf-perspective" style={reduce ? undefined : { rotateX }}>
          <motion.h2
            ref={wordRef}
            className="pf-word"
            aria-label="Portofolio"
            style={reduce ? undefined : { scale, opacity: wordOpacity, originX: origin.x, originY: origin.y }}
          >
            {WORD.split("").map((ch, i) => (
              <span key={i} ref={i === HOLE ? holeRef : undefined} aria-hidden="true">
                {ch}
                {i === HOLE && <span ref={baseRef} className="pf-baseline" />}
              </span>
            ))}
          </motion.h2>
        </motion.div>

        <motion.p className="pf-hint" style={reduce ? undefined : { opacity: hintOpacity }}>
          {count} project · fullstack & UI/UX <span aria-hidden="true">↓</span>
        </motion.p>
      </div>
    </div>
  );
}
