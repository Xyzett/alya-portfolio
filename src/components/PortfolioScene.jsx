import { useEffect, useRef } from "react";
import { cubicBezier, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

const ease = cubicBezier(0.33, 0, 0.2, 1); // easeInOut halus

// Judul PORTOFOLIO 3D. Animasinya murni ikut posisi scroll (tanpa sticky),
// jadi scroll naik = kebalikan persis dari scroll turun, dan nggak ada jeda kosong.
// Zoom dibatasi (maks 1.12x) supaya tulisannya selalu kebaca utuh.
export default function PortfolioScene({ count }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  // 0 = judul baru nongol di bawah layar, 1 = judul sudah lewat atas layar.
  // Dihitung langsung dari posisi elemen tiap scroll (bukan ukuran yang disimpan di awal),
  // jadi tetap pas walau layout geser karena gambar baru ke-load.
  const p = useMotionValue(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const v = (innerHeight - r.top) / (innerHeight + r.height);
      p.set(Math.min(1, Math.max(0, v)));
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
  }, [p]);

  const rotateX = useTransform(p, [0, 0.45], [28, 0], { ease, clamp: true });
  const scale = useTransform(p, [0, 0.45, 0.85], [0.86, 1, 1.12], { ease, clamp: true });
  const y = useTransform(p, [0, 1], [40, -40]);
  // muncul pelan, tetap penuh di tengah, lalu fade-out pelan sebelum keluar layar
  const opacity = useTransform(p, [0.05, 0.3, 0.68, 0.92], [0, 1, 1, 0], { ease, clamp: true });

  return (
    <div className={`pf-scene ${reduce ? "is-static" : ""}`} ref={ref}>
      <motion.div className="pf-inner" style={reduce ? undefined : { rotateX, scale, y, opacity }}>
        <h2 className="pf-word">Portofolio</h2>
        <p className="pf-hint">
          {count} project · fullstack & UI/UX <span aria-hidden="true">↓</span>
        </p>
      </motion.div>
    </div>
  );
}
