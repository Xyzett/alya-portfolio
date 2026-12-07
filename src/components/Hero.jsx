import { useEffect, useState } from "react";
import { socials, typingTexts } from "../data.js";

function useTypingEffect(texts) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let textIndex = 0;
    let charIndex = 0;
    let timer;

    const type = () => {
      const current = texts[textIndex];
      if (charIndex < current.length) {
        charIndex++;
        setDisplay(current.slice(0, charIndex));
        timer = setTimeout(type, 100);
      } else {
        timer = setTimeout(erase, 1500);
      }
    };

    const erase = () => {
      if (charIndex > 0) {
        charIndex--;
        setDisplay(texts[textIndex].slice(0, charIndex));
        timer = setTimeout(erase, 50);
      } else {
        textIndex = (textIndex + 1) % texts.length;
        timer = setTimeout(type, 500);
      }
    };

    type();
    return () => clearTimeout(timer);
  }, [texts]);

  return display;
}

function trackCVDownload() {
  window.gtag?.("event", "download_cv", {
    event_category: "engagement",
    event_label: "CV Download",
  });
}

const buttonStyle = { textDecoration: "none", display: "inline-block", textAlign: "center" };

export default function Hero() {
  const typing = useTypingEffect(typingTexts);

  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <p className="small-title">HELLO I'M</p>

        <h1>
          Alya <span>Fauziah</span>
        </h1>

        <h3>
          <span id="typing">{typing}</span>
        </h3>

        <p className="desc">
          Information Systems student passionate about frontend development, UI/UX, and building modern digital
          experiences.
        </p>

        <div className="social-icons">
          {socials.map((social) => (
            <a key={social.url} href={social.url} target="_blank" rel="noreferrer">
              <i className={social.icon}></i>
            </a>
          ))}
        </div>

        <div className="hero-btn">
          <a href="#projects" className="btn-primary" style={buttonStyle}>
            Explore Projects
          </a>

          <a
            href="/assets/CV_AlyaFauziah.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
            onClick={trackCVDownload}
            style={buttonStyle}
          >
            Download CV
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="circle"></div>
        <img src="/assets/profile.jpg" alt="profile" />
      </div>
    </section>
  );
}
