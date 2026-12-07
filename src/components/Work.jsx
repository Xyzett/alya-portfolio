import { useRef, useState } from "react";
import { certificates, gallery, projects } from "../data.js";
import { Icon, NameCursor } from "./Icons.jsx";

let topZ = 10; // foto yang terakhir digeser selalu di paling atas

function GalleryItem({ item }) {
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
    zIndex: z,
  };

  return (
    <div
      className={`gallery-item ${item.src ? "" : "is-empty"} ${dragging ? "is-dragging" : ""}`}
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

function ProjectCard({ project }) {
  return (
    <article className="project-card">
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
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-foot">
          <span className="muted">Peran: {project.role}</span>
          <div className="project-links">
            {project.links.map((link) => (
              <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                {link.label} <Icon name="external" size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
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
    <section className="section container" id="work">
      <div className="gallery">
        {gallery.map((item, i) => (
          <GalleryItem key={i} item={item} />
        ))}
        <NameCursor label="geser fotonya" className="gallery-cursor" />
      </div>

      <div className="section-head">
        <div>
          <p className="eyebrow">// project</p>
          <h2>Karya</h2>
        </div>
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
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "certs" ? (
        <div className="cert-grid">
          {certificates.map((c) => (
            <div key={c.title} className="cert-card">
              <span className="eyebrow">{c.kind}</span>
              <strong>{c.title}</strong>
              <span className="muted">{c.from}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="project-grid">
          {visible.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      )}
    </section>
  );
}
