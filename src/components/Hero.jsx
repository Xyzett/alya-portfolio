import { profile, socials } from "../data.js";
import { Icon, NameCursor } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

function trackCVDownload() {
  window.gtag?.("event", "download_cv", {
    event_category: "engagement",
    event_label: "CV Download",
  });
}

export default function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero-text">
        <Reveal className="terminal-chip">
          <span className="muted">~/alya $</span>
          <span>whoami</span>
          <span className="caret" />
        </Reveal>

        <Reveal as="h1" delay={120}>
          Aku bangun web dari database sampai tampilannya.
        </Reveal>

        <Reveal as="p" className="hero-meta" delay={240}>
          {profile.name} · {profile.role} · {profile.city}
        </Reveal>

        <Reveal as="p" className="hero-desc" delay={340}>
          Mahasiswa Sistem Informasi UKRI. Aku ngerjain backend pakai Laravel dan MySQL, frontend pakai React, dan
          kalau perlu desain UI-nya sendiri di Figma.
        </Reveal>

        <Reveal className="hero-actions" delay={440}>
          <a href="#work" className="btn btn-primary">
            Lihat karya <Icon name="arrow" size={18} />
          </a>
          <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn-outline" onClick={trackCVDownload}>
            Download CV
          </a>
          <span className="divider" />
          {socials.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="icon-btn" aria-label={s.label}>
              <Icon name={s.icon} />
            </a>
          ))}
        </Reveal>
      </div>

      <Reveal className="hero-photo" delay={250}>
        <figure className="polaroid">
          <img src={profile.photo} alt={`Foto ${profile.name}`} />
          <figcaption>
            <span>alya.jpg</span>
            <span>{profile.city}</span>
          </figcaption>
        </figure>
        <NameCursor label="hai, aku Alya" className="hero-cursor" />
      </Reveal>
    </section>
  );
}
