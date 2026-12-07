import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Lingkaran kecil yang mengikuti mouse dan membesar di atas link / tombol.
// Hanya di perangkat dengan mouse; kursor bawaan tetap ada (nggak disembunyikan).
export default function CursorFollower() {
  const reduce = false; // full animasi apa pun setting OS
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches && !reduce);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      setHover(!!e.target.closest?.("a, button, input, textarea, [data-cursor]"));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: hover ? 1.8 : 1, opacity: visible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        aria-hidden="true"
      />
      <motion.div
        className="cursor-dot"
        style={{ x, y }}
        animate={{ opacity: visible && !hover ? 1 : 0 }}
        aria-hidden="true"
      />
    </>
  );
}
