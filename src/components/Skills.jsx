import { designSkills, devSkills } from "../data.js";

function SkillGrid({ skills }) {
  return (
    <div className="skills-grid">
      {skills.map((skill) => (
        <div className="skill-card" key={skill.name}>
          <img src={skill.icon} alt={skill.name} width={skill.size} height={skill.size} />
          <span>{skill.name}</span>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-title">
        <p>MY SKILLS</p>
        <h2>Tech &amp; Design Stack</h2>
      </div>

      <h3 className="skill-category">Development &amp; Tech</h3>
      <SkillGrid skills={devSkills} />

      <h3 className="skill-category" style={{ marginTop: "60px" }}>
        Design Tools
      </h3>
      <SkillGrid skills={designSkills} />
    </section>
  );
}
