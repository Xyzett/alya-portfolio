import { motion } from "framer-motion";
import { organizations, projects, stack } from "../data.js";
import Reveal from "./Reveal.jsx";
import { CountUp, SplitText, fadeUp } from "./Motion.jsx";

// Angka diambil langsung dari data, bukan karangan
const stats = [
  { value: projects.length, label: "project" },
  { value: stack.reduce((n, g) => n + g.items.length, 0), label: "tools" },
  { value: organizations.length, label: "organisasi" },
];

// kartu logo "loncat" masuk satu per satu
const popIn = {
  hidden: { opacity: 0, scale: 0.6, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 320, damping: 20 } },
};

export default function About() {
  return (
    <section className="section container about" id="about">
      <div className="about-text">
        <Reveal as="p" className="eyebrow">
          // tentang
        </Reveal>
        <SplitText text="Dari tabel database sampai tombol yang diklik." />
        <Reveal as="p" delay={150}>
          Aku suka bagian di balik layar: ngerancang database, bikin logika di backend, lalu nyambungin semuanya ke
          tampilan yang enak dipakai. Karena bisa desain juga, aku sering bikin rancangan UI-nya sendiri di Figma
          sebelum mulai ngoding.
        </Reveal>
        <Reveal as="p" delay={250}>
          Di luar kuliah, aku aktif di:
        </Reveal>
        <Reveal as="ul" className="org-list" delay={300}>
          {organizations.map((org) => (
            <li key={org}>{org}</li>
          ))}
        </Reveal>

        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} className="stat" delay={350 + i * 120}>
              <strong>
                <CountUp to={s.value} />
              </strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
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
