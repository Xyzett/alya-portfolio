import { useEffect, useLayoutEffect, useRef } from "react";
import { cubicBezier, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

const WORD = "PORTOFOLIO";
const HOLE = 4; // huruf O ke-2 (paling tengah): kamera masuk lewat lubangnya
const DIVE = 0.7; // jarak scroll buat "masuk huruf", dalam tinggi layar (70vh) — samain dengan CSS

const easeOut = cubicBezier(0.2, 0.7, 0.3, 1);
const easeInOut = cubicBezier(0.45, 0, 0.25, 1);
const clamp01 = (v) => Math.min(1, Math.max(0, v));

// Judul PORTOFOLIO 3D:
// 1. masuk: tegak dari miring 3D sambil muncul pelan
// 2. nempel di tengah layar, tulisan utuh kebaca
// 3. scroll lanjut: kamera nyelonong lewat lubang huruf O sambil fade, kartu project naik
// Semua nilai murni dari posisi scroll saat itu -> scroll naik = kebalikan persis.
export default function PortfolioScene({ count }) {
  const sceneRef = useRef(null);
  const blockRef = useRef(null);
  const wordRef = useRef(null);
  const holeRef = useRef(null);
  const baseRef = useRef(null);
  const reduce = useReducedMotion();

  const enter = useMotionValue(0); // 0..1 waktu judul naik ke tengah layar
  const dive = useMotionValue(0); // 0..1 waktu masuk ke huruf O
  const originX = useMotionValue("50%");
  const originY = useMotionValue("50%");

  // tinggi blok judul -> CSS var, buat posisi nempel tepat di tengah layar
  useLayoutEffect(() => {
    const scene = sceneRef.current;
    const block = blockRef.current;
    if (!scene || !block) return;
    // dipasang di section induk supaya .work-body (saudaranya) juga bisa pakai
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

  const rotateX = useTransform(enter, (e) => 28 * (1 - easeOut(e)));
  // masuk: 0.86 -> 1. lalu masuk huruf: membesar eksponensial sampai 32x, kartu naik dari bawah
  const scale = useTransform([enter, dive], ([e, d]) => (0.86 + 0.14 * easeOut(e)) * Math.pow(32, easeInOut(clamp01(d / 0.85))));
  // muncul pelan, lalu fade pelan selama masuk huruf -> huruf gede cuma kelewat sekilas & transparan
  const opacity = useTransform([enter, dive], ([e, d]) => easeOut(clamp01((e - 0.1) / 0.5)) * (1 - easeInOut(clamp01((d - 0.1) / 0.65))));
  const hintOpacity = useTransform([enter, dive], ([e, d]) => easeOut(clamp01((e - 0.2) / 0.5)) * (1 - clamp01(d / 0.15)));

  return (
    <div className={`pf-scene ${reduce ? "is-static" : ""}`} ref={sceneRef}>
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
