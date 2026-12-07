import { useEffect } from "react";
import { motion } from "framer-motion";
import { profile, projects } from "../data.js";
import { Icon } from "./Icons.jsx";
import { Link } from "../router.jsx";

const ease = [0.2, 0.7, 0.2, 1];
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

// Penanda bagian yang datanya belum ada
const Later = () => <span className="pd-later">[isi nanti]</span>;

function Block({ title, children, delay }) {
  return (
    <motion.section className="pd-block" {...up(delay)}>
      <h2 className="pd-block-title mono">{title}</h2>
      {children}
    </motion.section>
  );
}

// Halaman detail satu project: /project/:slug
export default function ProjectDetail({ slug }) {
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    const old = document.title;
    document.title = project ? `${project.title} · ${profile.name}` : `Project nggak ketemu · ${profile.name}`;
    return () => {
      document.title = old;
    };
  }, [project]);

  const back = (
    <div className="pd-topbar">
      <Link to="/#projects" className="pd-back">
        <span aria-hidden="true">←</span> Kembali ke Portofolio
      </Link>
    </div>
  );

  if (!project) {
    return (
      <main className="pd">
        {back}
        <div className="container pd-missing">
          <h1>Project nggak ketemu</h1>
        </div>
      </main>
    );
  }

  const d = project.detail || {};
  const shots = [project.image, ...(d.screenshots || [])];

  return (
    <main className="pd">
      {back}

      <div className="container pd-wrap">
        <motion.header className="pd-head" {...up(0)}>
          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
          <h1>{project.title}</h1>
          <p className="pd-role">
            <span className="mono">Peran</span> {project.role}
          </p>
          <div className="pd-links">
            {project.links.map((link) => (
              <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="btn btn-primary">
                {link.label} <Icon name="external" size={16} />
              </a>
            ))}
          </div>
        </motion.header>

        <motion.div className="pd-hero-shot" {...up(0.1)}>
          <img src={project.image} alt={project.title} />
        </motion.div>

        <div className="pd-grid">
          <Block title="Ringkasan" delay={0.15}>
            <p>{project.description}</p>
          </Block>

          <Block title="Masalah" delay={0.2}>
            {d.problem ? <p>{d.problem}</p> : <Later />}
          </Block>

          <Block title="Yang saya bangun / fitur utama" delay={0.25}>
            {d.features?.length ? (
              <ul className="pd-list">
                {d.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            ) : (
              <Later />
            )}
          </Block>

          <Block title="Teknologi yang dipakai" delay={0.3}>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </Block>

          <Block title="Hasil" delay={0.35}>
            {d.result ? <p>{d.result}</p> : <Later />}
          </Block>
        </div>

        <Block title="Screenshot" delay={0.4}>
          <div className="pd-shots">
            {shots.map((src) => (
              <img key={src} src={src} alt={`Screenshot ${project.title}`} loading="lazy" />
            ))}
            {shots.length < 2 && (
              <div className="pd-shot-empty">
                <Later />
              </div>
            )}
          </div>
        </Block>
      </div>
    </main>
  );
}
