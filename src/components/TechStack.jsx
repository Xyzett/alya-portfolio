import { motion } from "framer-motion";
import { stack } from "../data.js";
import { SplitText } from "./Motion.jsx";

// kartu logo "loncat" masuk satu per satu
const popIn = {
  hidden: { opacity: 0, scale: 0.6, y: 24 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } },
};

const items = stack.flatMap((g) => g.items);

// Tech stack: judul + logo & nama tool, tanpa kalimat. Letaknya setelah kartu project, sebelum galeri.
export default function TechStack() {
  return (
    <section className="section container techstack" id="stack">
      <SplitText text="TECH STACK" className="ts-title" />
      <motion.ul
        className="ts-grid"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.06 }}
      >
        {items.map((item) => (
          <motion.li
            key={item.name}
            className="ts-card"
            variants={popIn}
            whileHover={{ y: -8, rotate: -2 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          >
            <span className="ts-logos">
              {item.logos.map((src) => (
                <img key={src} src={src} alt="" width="56" height="56" loading="lazy" />
              ))}
            </span>
            <span className="ts-name">{item.name}</span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
