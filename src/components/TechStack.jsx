import { motion } from "framer-motion";
import { stack } from "../data.js";
import Reveal from "./Reveal.jsx";
import { SplitText, fadeUp } from "./Motion.jsx";

// kartu logo "loncat" masuk satu per satu
const popIn = {
  hidden: { opacity: 0, scale: 0.6, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 320, damping: 20 } },
};

// Halaman khusus tech stack, jembatan dari About Me ke Portofolio
export default function TechStack() {
  return (
    <section className="section container techstack" id="stack">
      <div className="techstack-text">
        <SplitText text="Dari tabel database sampai tombol yang diklik." />
        <Reveal as="p" delay={150}>
          Ini alat yang aku pakai sehari-hari. Backend dan database jadi fokus utamaku, frontend buat nyambungin ke
          pengguna, dan tools desain buat ngerancang tampilannya dulu sebelum ngoding.
        </Reveal>
        <Reveal as="ul" className="techstack-groups" delay={250}>
          {stack.map((g) => (
            <li key={g.group}>
              <strong>{g.group}</strong>
              <span>{g.items.map((i) => i.name).join(", ")}</span>
            </li>
          ))}
        </Reveal>
        <Reveal delay={350}>
          <a href="#work" className="techstack-next">
            Lihat hasilnya di Portofolio <span aria-hidden="true">↓</span>
          </a>
        </Reveal>
      </div>

      {/* ID card holder: digantung tali, isinya kartu logo tiap tool */}
      <Reveal className="holder-wrap" delay={150}>
        <div className="holder-strap" aria-hidden="true" />
        <motion.div
          className="stack-panel"
          initial={{ rotate: -6 }}
          whileInView={{ rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 60, damping: 6, delay: 0.3 }}
          whileHover={{ rotate: 1.2 }}
        >
          <div className="holder-clip" aria-hidden="true" />
          <div className="stack-head">
            <span>Tech stack</span>
            <span className="mono">yang aku pakai</span>
          </div>
          <motion.div
            className="stack-body"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.06, delayChildren: 0.4 }}
          >
            {stack.map((g) => (
              <div key={g.group} className="stack-group">
                <motion.p className="stack-group-title" variants={fadeUp}>
                  {g.group}
                </motion.p>
                <div className="logo-grid">
                  {g.items.map((item) => (
                    <motion.div
                      key={item.name}
                      className="logo-card"
                      variants={popIn}
                      whileHover={{ y: -6, rotate: -3 }}
                      transition={{ type: "spring", stiffness: 400, damping: 18 }}
                    >
                      <span className="logo-imgs">
                        {item.logos.map((src) => (
                          <img key={src} src={src} alt="" width="32" height="32" loading="lazy" />
                        ))}
                      </span>
                      <span className="logo-name">{item.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </Reveal>
    </section>
  );
}
