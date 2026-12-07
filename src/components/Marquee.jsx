import { stack } from "../data.js";

// Pita berjalan berisi semua tools. Isinya diulang 2x supaya loop-nya mulus.
const items = stack.flatMap((g) => g.items.map((i) => i.name));

function Row({ hidden }) {
  return (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="marquee-item">
          {item}
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M7 0l1.6 5.4L14 7l-5.4 1.6L7 14l-1.6-5.4L0 7l5.4-1.6Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-label={`Tools: ${items.join(", ")}`}>
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
