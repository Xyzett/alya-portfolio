import { motion } from "framer-motion";
import { organizations, projects, stack } from "../data.js";
import { Icon } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import { CountUp, SplitText, fadeUp } from "./Motion.jsx";

// Angka diambil langsung dari data, bukan karangan
const stats = [
  { value: projects.length, label: "project" },
  { value: stack.reduce((n, g) => n + g.items.length, 0), label: "tools" },
  { value: organizations.length, label: "organisasi" },
];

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

      <Reveal className="stack-panel" delay={150}>
        <div className="stack-head">
          <span>Stack</span>
          <span className="mono muted">yang aku pakai</span>
        </div>
        {/* tiap baris muncul gantian */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.05, delayChildren: 0.3 }}
        >
          {stack.map((g) => (
            <div key={g.group} className="stack-group">
              <motion.div className="stack-group-title" variants={fadeUp}>
                <Icon name="chevron" size={12} />
                {g.group}
              </motion.div>
              {g.items.map((item) => (
                <motion.div key={item} className="stack-item" variants={fadeUp} whileHover={{ x: 6 }}>
                  <Icon name="square" size={13} />
                  {item}
                </motion.div>
              ))}
            </div>
          ))}
        </motion.div>
      </Reveal>
    </section>
  );
}
