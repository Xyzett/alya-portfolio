import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { certificates, gallery, projects } from "../data.js";
import { Icon, NameCursor } from "./Icons.jsx";
import Reveal, { useReveal } from "./Reveal.jsx";
import { Tilt } from "./Motion.jsx";
import PortfolioScene from "./PortfolioScene.jsx";
import { Link } from "../router.jsx";

let topZ = 10; // foto yang terakhir digeser selalu di paling atas

function GalleryItem({ item, index, shown }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [z, setZ] = useState(1);
  const [dragging, setDragging] = useState(false);
  const start = useRef(null);

  const onPointerDown = (e) => {
    if (e.pointerType === "touch") return; // di HP biarkan scroll biasa
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
    setZ(++topZ);
    setDragging(true);
  };
  const onPointerMove = (e) => {
    if (!start.current) return;
    setOffset({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
  };
  const onPointerUp = () => {
    start.current = null;
    setDragging(false);
  };

  const style = {
    "--x": `${item.x}%`,
    "--y": `${item.y}%`,
    "--w": `${item.w}%`,
    "--h": `${item.h}px`,
    "--r": dragging ? "0deg" : `${item.rotate}deg`,
    "--dx": `${offset.x}px`,
    "--dy": `${offset.y}px`,
    "--delay": `${index * 90}ms`,
    zIndex: z,
  };

  return (
    <div
      className={`gallery-item ${item.src ? "" : "is-empty"} ${dragging ? "is-dragging" : ""} ${shown ? "is-in" : ""}`}
      style={style}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {item.src ? (
        <img src={item.src} alt={item.alt} draggable={false} />
      ) : (
        <span>
          <Icon name="image" size={24} />
          {item.label}
        </span>
      )}
    </div>
  );
}

function ProjectCard({ project, delay }) {
  return (
    // layout: kartu geser mulus ke posisi barunya waktu tab diganti
    <motion.article
      layout
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
      transition={{ duration: 0.7, delay: delay / 1000, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <Tilt className="project-tilt" max={4}>
      <div className="project-shot">
        <img src={project.image} alt={project.title} loading="lazy" />
      </div>
      <div className="project-body">
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <h3>
          {/* seluruh kartu bisa diklik (link-nya melebar nutupin kartu lewat CSS) */}
          <Link to={`/project/${project.slug}`} className="project-link">
            {project.title}
          </Link>
        </h3>
        <p>{project.summary}</p>
        <div className="project-foot">
          <span className="project-role">
            <span className="mono">ROLE</span> {project.role}
          </span>
          <span className="project-more">
            Lihat detail <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
      </Tilt>
    </motion.article>
  );
}

const tabs = [
  { id: "all", label: "Semua" },
  { id: "fullstack", label: "Fullstack" },
  { id: "uiux", label: "UI/UX" },
  ...(certificates.length ? [{ id: "certs", label: "Sertifikat" }] : []),
];

export default function Work() {
  const [tab, setTab] = useState("all");
  const visible = tab === "all" ? projects : projects.filter((p) => p.type === tab);

  return (
    <section className="work" id="work">
      {/* tulisan PORTOFOLIO 3D, di-scroll masuk ke hurufnya */}
      <PortfolioScene count={projects.length} />

      <div className="section container work-body" id="projects">
        <Reveal className="section-head work-head">
          <div className="tabs" role="tablist">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={`tab ${tab === t.id ? "is-active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {/* kapsul navy yang geser ke tab aktif */}
                {tab === t.id && (
                  <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                <span className="tab-label">{t.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {tab === "certs" ? (
          <div className="cert-grid">
            {certificates.map((c, i) => (
              <Reveal key={c.title} className="cert-card" delay={i * 100}>
                <span className="eyebrow">{c.kind}</span>
                <strong>{c.title}</strong>
                <span className="muted">{c.from}</span>
              </Reveal>
            ))}
          </div>
        ) : (
          <motion.div layout className="project-grid">
            <AnimatePresence mode="popLayout">
              {visible.map((p, i) => (
                <ProjectCard key={p.title} project={p} delay={(i % 2) * 120} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// Galeri foto kegiatan (bisa digeser), section sendiri setelah Tech Stack
export function Gallery() {
  const [galleryRef, galleryShown] = useReveal(0.25);
  return (
    <section className="section container gallery-section" id="gallery" aria-label="Galeri">
      <div className="gallery" ref={galleryRef}>
        {gallery.map((item, i) => (
          <GalleryItem key={i} item={item} index={i} shown={galleryShown} />
        ))}
        <NameCursor label="geser fotonya" className="gallery-cursor" />
      </div>
    </section>
  );
}
