import { useEffect, useRef, useState } from "react";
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

// Satu baris timeline: nomor + logo, nama tempat, periode, judul besar, keterangan + chip
function TimelineItem({ n, active, onHover, logo, initials, org, title, sub, chip, period }) {
  return (
    <motion.li className={`tl-item ${active ? "is-active" : ""}`} variants={fadeUp} onMouseEnter={onHover}>
      <span className="tl-num" aria-hidden="true">
        {n}
      </span>
      <div className="tl-body">
        <div className="tl-head">
          <OrgLogo src={logo} initials={initials} />
          <strong className="tl-org">{org}</strong>
          {period && <span className="tl-period mono">{period}</span>}
        </div>
        {title && <h4 className="tl-title">{title}</h4>}
        {(sub || chip) && (
          <p className="tl-sub">
            {sub && <span>{sub}</span>}
            {sub && chip && <span className="tl-dot" aria-hidden="true" />}
            {chip && <span className="tl-chip">{chip}</span>}
          </p>
        )}
      </div>
    </motion.li>
  );
}

// Item yang paling dekat ke tengah layar = aktif (nyala), sisanya pudar
function Timeline({ title, items }) {
  const ref = useRef(null);
  const [active, setActive] = useState(0); // dari posisi scroll
  const [hovered, setHovered] = useState(null); // dari kursor, menang kalau ada

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const els = ref.current?.querySelectorAll(".tl-item");
      if (!els?.length) return;
      const mid = innerHeight * 0.5;
      let best = 0;
      let bestDist = Infinity;
      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + Math.min(r.height, 120) / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="tl-group">
      <SplitText as="h3" className="tl-heading" text={title} />
      <motion.ol
        ref={ref}
        className="tl"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ staggerChildren: 0.12 }}
        onMouseLeave={() => setHovered(null)}
      >
        {items.map(({ key, ...item }, i) => (
          <TimelineItem key={key} n={i + 1} active={i === (hovered ?? active)} onHover={() => setHovered(i)} {...item} />
        ))}
      </motion.ol>
    </div>
  );
}

const educationItems = education.map((e) => ({
  key: e.school,
  logo: e.logo,
  initials: e.initials,
  org: e.school,
  title: e.title,
  sub: e.place,
  chip: e.level,
  period: e.period,
}));

const experienceItems = internships.map((m) => ({
  key: m.company,
  logo: m.logo,
  initials: m.initials,
  org: m.company,
  // posisi magang belum diisi = judulnya "Internship" dulu
  title: m.role || "Internship",
  sub: m.detail,
  chip: m.role ? "Internship" : "",
  period: m.period,
}));

const organizationItems = organizations.map((o) => ({
  key: o.name,
  logo: o.logo,
  initials: o.initials,
  org: o.name,
  title: o.role,
  sub: "",
  chip: "Organization",
  period: o.period,
}));

export default function About() {
  return (
    <section className="section container about" id="about">
      <div className="about-top">
      <div className="about-lanyard">
        <Lanyard />
      </div>

      <div className="about-main">
      <div className="about-text">
        <SplitText text="Kenalan dulu, aku Alya." />
        <Reveal as="p" delay={150}>
          Saya merupakan mahasiswa S1 Sistem Informasi di Universitas Kebangsaan Republik Indonesia (UKRI), Bandung.
          Memiliki minat pada fullstack web development, mencakup pengembangan frontend, backend, serta pengelolaan
          database.
        </Reveal>
        <Reveal as="p" delay={250}>
          Selain pengembangan aplikasi web, saya juga memiliki kemampuan UI/UX Design menggunakan Figma untuk merancang
          antarmuka yang intuitif, fungsional, dan mudah digunakan.
        </Reveal>

        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} className="stat" delay={350 + i * 120}>
              <strong>
                <CountUp to={s.value} delay={0.55 + i * 0.12} />
              </strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>

      </div>
      </div>

      {/* Pendidikan & organisasi kiri, pengalaman magang kanan */}
      <div className="exp">
        <div className="exp-col">
          <Timeline title="Education" items={educationItems} />
          <Timeline title="Organization" items={organizationItems} />
        </div>
        <div className="exp-col">
          <Timeline title="Experience" items={experienceItems} />
        </div>
      </div>
    </section>
  );
}
