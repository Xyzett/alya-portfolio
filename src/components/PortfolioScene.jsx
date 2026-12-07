import { useEffect, useLayoutEffect, useRef } from "react";
import { cubicBezier, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { projects } from "../data.js";

const WORD = "PORTOFOLIO";
const HOLE = 4; // huruf O ke-2 (paling tengah): kamera masuk lewat lubangnya
const DIVE = 1.3; // panjang scroll seluruh efek, dalam tinggi layar (130vh) — samain dengan CSS
const RINGS = 7;

const easeOut = cubicBezier(0.2, 0.7, 0.3, 1);
const easeInOut = cubicBezier(0.45, 0, 0.25, 1);
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const range = (v, a, b) => clamp01((v - a) / (b - a)); // v di [a,b] -> 0..1
const frac = (v) => v - Math.floor(v);

// Jadwal (bagian dari panjang scroll DIVE):
//  0.00-0.30  zoom masuk ke lubang huruf O
//  0.06-0.18  lorong waktu muncul di belakang huruf (kelihatan lewat lubang O)
//  0.16-0.26  hurufnya hilang, tinggal lorong
//  0.20-0.86  lorong waktu: cincin O melesat, garis kecepatan, nama project lewat
//  0.80-0.94  kilat putih, lorong hilang -> kartu project sudah di tempatnya
const P = { zoomEnd: 0.3, tunnelIn: [0.06, 0.18], wordOut: [0.16, 0.26], tunnel: [0.2, 0.86], flash: [0.8, 0.86, 0.94] };

// Satu cincin lorong: membesar dari titik tengah ke luar layar, terus berulang
function Ring({ t, i }) {
  const phase = useTransform(t, (v) => frac(v * 2.2 + i / RINGS));
  const scale = useTransform(phase, (p) => 0.04 * Math.pow(60, p));
  const opacity = useTransform(phase, (p) => Math.min(1, p * 6) * (1 - easeInOut(range(p, 0.6, 1))));
  const rotate = useTransform(phase, (p) => (i % 2 ? 1 : -1) * p * 25);
  return <motion.span className="tt-ring" style={{ scale, opacity, rotate }} />;
}

// Nama project yang "kelewat" di lorong: muncul kecil di tengah, melesat ke pinggir
function Passing({ t, i, name, count }) {
  const start = (i / count) * 0.6;
  const p = useTransform(t, (v) => range(v, start, start + 0.38));
  const angle = (i / count) * Math.PI * 2 + 0.6;
  const x = useTransform(p, (v) => `${Math.cos(angle) * easeInOut(v) * 46}vw`);
  const y = useTransform(p, (v) => `${Math.sin(angle) * easeInOut(v) * 40}vh`);
  const scale = useTransform(p, (v) => 0.3 + Math.pow(v, 2) * 2.4);
  const opacity = useTransform(p, (v) => (v <= 0 || v >= 1 ? 0 : Math.min(1, v * 5) * (1 - range(v, 0.7, 1))));
  return (
    <span className="tt-chip-pos">
      <motion.span className="tt-chip" style={{ x, y, scale, opacity }}>
        {name}
      </motion.span>
    </span>
  );
}

// Judul PORTOFOLIO 3D -> masuk lubang O -> lorong waktu -> kartu project.
// Semua nilai murni dari posisi scroll saat itu -> scroll naik = kebalikan persis.
export default function PortfolioScene({ count }) {
  const sceneRef = useRef(null);
  const blockRef = useRef(null);
  const wordRef = useRef(null);
  const holeRef = useRef(null);
  const baseRef = useRef(null);
  const reduce = useReducedMotion();

  const enter = useMotionValue(0); // 0..1 waktu judul naik ke tengah layar
  const dive = useMotionValue(0); // 0..1 sepanjang efek
  const originX = useMotionValue("50%");
  const originY = useMotionValue("50%");

  // tinggi blok judul -> CSS var (dipasang di section induk supaya .work-body juga bisa pakai)
  useLayoutEffect(() => {
    const scene = sceneRef.current;
    const block = blockRef.current;
    if (!scene || !block) return;
    const setH = () => scene.parentElement.style.setProperty("--pf-h", `${block.offsetHeight}px`);
    setH();
    const ro = new ResizeObserver(setH);
    ro.observe(block);
    return () => ro.disconnect();
  }, []);

  // titik zoom = tengah lubang huruf O (posisi layout asli, bukan kotak yang lagi miring 3D)
  useLayoutEffect(() => {
    const measure = () => {
      const word = wordRef.current;
      const hole = holeRef.current;
      const base = baseRef.current;
      if (!word || !hole || !base) return;
      const ctx = document.createElement("canvas").getContext("2d");
      const cs = getComputedStyle(word);
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = ctx.measureText("O");
      const baseline = hole.offsetTop + base.offsetTop;
      originX.set(`${hole.offsetLeft + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2}px`);
      originY.set(`${baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2}px`);
    };
    measure();
    document.fonts?.ready.then(measure);
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [originX, originY]);

  // progres dihitung langsung dari posisi elemen tiap scroll (tetap pas walau layout geser)
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const scene = sceneRef.current;
      const block = blockRef.current;
      if (!scene || !block) return;
      const vh = innerHeight;
      const stickTop = (vh - block.offsetHeight) / 2;
      // posisi blok kalau nggak nempel (ikut scroll biasa): atas scene + padding atasnya
      const natural = scene.getBoundingClientRect().top + (parseFloat(getComputedStyle(scene).paddingTop) || 0);
      enter.set(clamp01((vh - natural) / (vh - stickTop)));
      dive.set(clamp01((stickTop - natural) / (DIVE * vh)));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    const ro = new ResizeObserver(queue);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      ro.disconnect();
    };
  }, [enter, dive]);

  // --- judul: tegak dari miring 3D, lalu zoom masuk lubang O ---
  const rotateX = useTransform(enter, (e) => 28 * (1 - easeOut(e)));
  const scale = useTransform([enter, dive], ([e, d]) => (0.86 + 0.14 * easeOut(e)) * Math.pow(40, easeInOut(range(d, 0, P.zoomEnd))));
  const opacity = useTransform([enter, dive], ([e, d]) => easeOut(range(e, 0.1, 0.6)) * (1 - range(d, P.wordOut[0], P.wordOut[1])));
  const hintOpacity = useTransform([enter, dive], ([e, d]) => easeOut(range(e, 0.2, 0.7)) * (1 - range(d, 0, 0.06)));

  // --- lorong waktu ---
  const tunnelOpacity = useTransform(dive, (d) => easeOut(range(d, ...P.tunnelIn)) * (1 - range(d, P.flash[1], P.flash[2])));
  const tunnelVisibility = useTransform(tunnelOpacity, (o) => (o > 0.001 ? "visible" : "hidden"));
  const t = useTransform(dive, (d) => range(d, ...P.tunnel)); // 0..1 selama di lorong
  const raysRotate = useTransform(t, (v) => v * 90);
  const raysScale = useTransform(t, (v) => 0.7 + v * 1.3);
  const raysOpacity = useTransform(dive, (d) => easeOut(range(d, P.tunnelIn[0], P.tunnel[0] + 0.1)) * (1 - range(d, P.flash[0], P.flash[1])));
  const coreScale = useTransform(t, (v) => 0.8 + Math.sin(v * Math.PI * 6) * 0.15 + v * 0.8);
  const flash = useTransform(dive, (d) =>
    d < P.flash[0] ? 0 : d < P.flash[1] ? easeOut(range(d, P.flash[0], P.flash[1])) : 1 - easeInOut(range(d, P.flash[1], P.flash[2]))
  );

  return (
    <div className={`pf-scene ${reduce ? "is-static" : ""}`} ref={sceneRef}>
      {!reduce && (
        <motion.div className="tt" aria-hidden="true" style={{ opacity: tunnelOpacity, visibility: tunnelVisibility }}>
          <motion.span className="tt-rays" style={{ rotate: raysRotate, scale: raysScale, opacity: raysOpacity }} />
          {Array.from({ length: RINGS }, (_, i) => (
            <Ring key={i} t={t} i={i} />
          ))}
          <motion.span className="tt-core" style={{ scale: coreScale }} />
          {projects.map((p, i) => (
            <Passing key={p.title} t={t} i={i} name={p.title} count={projects.length} />
          ))}
          <motion.span className="tt-flash" style={{ opacity: flash }} />
        </motion.div>
      )}

      <div className="pf-block" ref={blockRef}>
        <motion.h2
          ref={wordRef}
          className="pf-word"
          aria-label="Portofolio"
          style={reduce ? undefined : { rotateX, scale, opacity, originX, originY }}
        >
          {WORD.split("").map((ch, i) => (
            <span key={i} ref={i === HOLE ? holeRef : undefined} aria-hidden="true">
              {ch}
              {i === HOLE && <span ref={baseRef} className="pf-baseline" />}
            </span>
          ))}
        </motion.h2>
        <motion.p className="pf-hint" style={reduce ? undefined : { opacity: hintOpacity }}>
          {count} project · fullstack & UI/UX <span aria-hidden="true">↓</span>
        </motion.p>
      </div>
    </div>
  );
}
