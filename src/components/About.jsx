import { organizations, stack } from "../data.js";
import { Icon } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section className="section container about" id="about">
      <Reveal className="about-text">
        <p className="eyebrow">// tentang</p>
        <h2>Dari tabel database sampai tombol yang diklik.</h2>
        <p>
          Aku suka bagian di balik layar: ngerancang database, bikin logika di backend, lalu nyambungin semuanya ke
          tampilan yang enak dipakai. Karena bisa desain juga, aku sering bikin rancangan UI-nya sendiri di Figma
          sebelum mulai ngoding.
        </p>
        <p>Di luar kuliah, aku aktif di:</p>
        <ul className="org-list">
          {organizations.map((org) => (
            <li key={org}>{org}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="stack-panel" delay={150}>
        <div className="stack-head">
          <span>Stack</span>
          <span className="mono muted">yang aku pakai</span>
        </div>
        {stack.map((g) => (
          <div key={g.group} className="stack-group">
            <div className="stack-group-title">
              <Icon name="chevron" size={12} />
              {g.group}
            </div>
            {g.items.map((item) => (
              <div key={item} className="stack-item">
                <Icon name="square" size={13} />
                {item}
              </div>
            ))}
          </div>
        ))}
      </Reveal>
    </section>
  );
}
