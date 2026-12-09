// Kumpulan komponen animasi yang dipakai di banyak section.
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useSpring } from "framer-motion";

const ease = [0.2, 0.7, 0.2, 1];

// Apakah intro (tirai pembuka) sedang/akan main. Kelas "intro" dipasang di main.jsx sebelum render.
export const introPlaying = () =>
  typeof document !== "undefined" && document.documentElement.classList.contains("intro");

// Sinyal "intro selesai": hero & navbar baru muncul setelah ini (selesai normal atau di-skip).
const introListeners = new Set();
export function finishIntro() {
  if (!introPlaying()) return;
  document.documentElement.classList.remove("intro");
  introListeners.forEach((fn) => fn());
  // Efek scroll di hero (useScroll) nyimpen hitungan basi selama intro: paksa hitung ulang,
  // kalau nggak, hero kebaca "udah lewat" dan judul + foto nggak muncul sampai di-scroll.
  requestAnimationFrame(() => {
    window.dispatchEvent(new Event("resize"));
    window.dispatchEvent(new Event("scroll"));
  });
}

export function useIntroDone() {
  const [done, setDone] = useState(() => !introPlaying());
  useEffect(() => {
    if (done) return;
    const fn = () => setDone(true);
    introListeners.add(fn);
    if (!introPlaying()) setDone(true);
    return () => introListeners.delete(fn);
  }, [done]);
  return done;
}

/* Judul yang muncul kata per kata dari bawah (seperti keluar dari balik garis) */
// play: kalau diisi true/false, muncul saat play jadi true (dipakai hero yang nunggu intro).
export function SplitText({ as = "h2", text, className = "", delay = 0, amount = 0.5, play }) {
  const Tag = motion[as];
  const words = text.split(" ");
  const trigger =
    play === undefined
      ? { whileInView: "show", viewport: { once: true, amount } }
      : { animate: play ? "show" : "hidden" };
  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="word-mask">
            <motion.span
              className="word"
              variants={{ hidden: { y: "115%" }, show: { y: "0%", transition: { duration: 0.75, ease } } }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

/* Elemen yang "ketarik" sedikit ke arah mouse (tombol, ikon) */
export function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span ref={ref} className="magnetic" style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
}

/* Miring 3D mengikuti posisi mouse */
export function Tilt({ children, className = "", max = 7 }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}

/* Angka yang menghitung naik saat terlihat */
// Angka ngitung dari 0. Mulai setelah `delay` (nunggu kartunya muncul), tiap angka baru meluncur naik.
// Diulang lagi tiap kali di-scroll balik ke sini.
export function CountUp({ to, duration = 0.9, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) {
      setValue(0);
      return;
    }
    const controls = animate(0, to, {
      duration,
      delay,
      ease: [0.25, 0.6, 0.35, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration, delay]);

  return (
    <span ref={ref} className="count-up" aria-label={String(to)}>
      <motion.span
        key={value}
        aria-hidden="true"
        initial={value ? { y: "0.45em", opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        {value}
      </motion.span>
    </span>
  );
}

/* Muncul halus dari bawah saat terlihat (versi framer-motion, dipakai untuk list) */
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
