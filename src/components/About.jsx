import { aboutCards } from "../data.js";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="section-title">
        <p>WHO AM I</p>
        <h2>About Me</h2>
      </div>

      <div className="about-container">
        {aboutCards.map((card) => (
          <div className="about-card" key={card.title}>
            <span className="material-icons">{card.icon}</span>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
