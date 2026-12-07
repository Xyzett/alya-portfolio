import { useState } from "react";
import { motion } from "framer-motion";
import { education, internships, organizations, projects, stack } from "../data.js";
import Reveal from "./Reveal.jsx";
import Lanyard from "./Lanyard.jsx";
import { CountUp, SplitText, fadeUp } from "./Motion.jsx";

// Angka diambil langsung dari data, bukan karangan
const stats = [
  { value: projects.length, label: "project" },
  { value: internships.length, label: "magang" },
  { value: organizations.length, label: "organisasi" },
  { value: stack.reduce((n, g) => n + g.items.length, 0), label: "tools" },
];

// Logo perusahaan/kampus. Kalau file-nya belum ada, tampil inisial.
export function OrgLogo({ src, initials }) {
  const [failed, setFailed] = useState(!src);
  return (
    <span className="exp-logo" aria-hidden="true">
      {failed ? (
        <span className="exp-initials">{initials}</span>
      ) : (
        <img src={src} alt="" width="44" height="44" loading="lazy" onError={() => setFailed(true)} />
      )}
    </span>
  );
}

function ExpItem({ logo, initials, title, detail, period }) {
  return (
    <motion.li className="exp-item" variants={fadeUp} whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
      <OrgLogo src={logo} initials={initials} />
      <div className="exp-text">
        <strong>{title}</strong>
        {detail && <span>{detail}</span>}
      </div>
      {period && <span className="exp-period mono">{period}</span>}
    </motion.li>
  );
}

const groups = [
  {
    title: "Pendidikan",
    items: education.map((e) => ({ key: e.school, logo: e.logo, initials: e.initials, title: e.school, detail: e.detail, period: e.period })),
  },
  {
    title: "Pengalaman magang",
    items: internships.map((m) => ({ key: m.company, logo: m.logo, initials: m.initials, title: m.company, detail: m.detail, period: m.period })),
  },
  {
    title: "Organisasi",
    items: organizations.map((o) => ({ key: o.name, logo: o.logo, initials: o.initials, title: o.name, detail: o.role, period: o.period })),
  },
];

export default function About() {
  return (
    <section className="section container about" id="about">
      <div className="about-lanyard">
        <Lanyard />
      </div>

      <div className="about-main">
      <div className="about-text">
        <SplitText text="Kenalan dulu, aku Alya." />
        <Reveal as="p" delay={150}>
          Mahasiswa S1 Sistem Informasi di Universitas Kebangsaan Republik Indonesia (UKRI), Bandung, sejak 2023.
          Minatku di fullstack development, dan desain UI/UX jadi skill sampinganku.
        </Reveal>
        <Reveal as="p" delay={250}>
          Aku suka bagian di balik layar: ngerancang database, bikin logika di backend, lalu nyambungin semuanya ke
          tampilan yang enak dipakai. Karena bisa desain juga, aku sering bikin rancangan UI-nya sendiri di Figma
          sebelum mulai ngoding.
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

      <div className="exp">
        {groups.map((g) => (
          <div key={g.title} className="exp-group">
            <Reveal as="h3" className="exp-title mono">
              {g.title}
            </Reveal>
            <motion.ul
              className="exp-list"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ staggerChildren: 0.1 }}
            >
              {g.items.map(({ key, ...item }) => (
                <ExpItem key={key} {...item} />
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
