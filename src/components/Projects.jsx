import { projects } from "../data.js";

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <img src={project.image} alt={project.alt} />
      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="project-tech">
          {project.tech.map((t) => (
            <span key={t.name}>
              {t.icon && <img src={t.icon} width="16" alt="" />} {t.name}
            </span>
          ))}
        </div>

        <div className="project-links">
          {project.links.map((link) => (
            <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="btn-sm">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects({ children }) {
  return (
    <section className="projects" id="projects">
      <div className="section-title">
        <p>MY WORK</p>
        <h2>Latest Projects</h2>
      </div>

      <div className="project-container">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      {children}
    </section>
  );
}
