import { useEffect, useRef, useState } from "react";
import { education, internships, organizations, profile, projects } from "../data.js";

// Kartu ID yang digantung lanyard. Fisika sederhana (verlet):
// tali = rantai titik yang boleh kendur tapi nggak bisa molor, kartu = batang kaku di ujung tali.
// Kartu bisa ditarik, dilempar, dan diklik buat dibalik.

const SEGMENTS = 14;
const GRAVITY = 0.55; // px per frame²
const DAMPING = 0.985;
const ITERATIONS = 14;

export default function Lanyard() {
  const wrapRef = useRef(null);
  const cardRef = useRef(null);
  const pathRef = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const [ready, setReady] = useState(false);
  const [photo, setPhoto] = useState(profile.aboutPhoto || profile.photo);

  useEffect(() => {
    const wrap = wrapRef.current;
    const card = cardRef.current;
    const path = pathRef.current;
    if (!wrap || !card || !path) return;

    let W = 0, H = 0, cardW = 0, cardH = 0, segLen = 0;
    let anchor = { x: 0, y: 0 };
    let pts = []; // titik tali; titik terakhir = klip di atas kartu
    let bottom = null; // titik bawah kartu
    let started = false;
    let raf = 0;
    let still = 0;
    const drag = { on: false, s: 0, x: 0, y: 0, moved: 0 };

    const P = (x, y) => ({ x, y, px: x, py: y });

    const measure = () => {
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      cardW = card.offsetWidth;
      cardH = card.offsetHeight;
      anchor = { x: W / 2, y: -30 };
      const ropeLen = Math.max(140, Math.min(300, H - cardH - 90));
      segLen = ropeLen / SEGMENTS;
    };

    // posisi awal: semua di atas layar, jatuh pas section kelihatan
    const reset = () => {
      measure();
      pts = [];
      for (let i = 0; i <= SEGMENTS; i++) pts.push(P(anchor.x + i * 6, anchor.y - (SEGMENTS - i) * 4 - 40));
      const top = pts[SEGMENTS];
      bottom = P(top.x + 30, top.y + cardH);
      // dorongan kecil ke samping biar langsung berayun
      top.px -= 6;
      bottom.px -= 10;
    };

    const stick = (a, b, len, wa, wb, slack) => {
      const dx = b.x - a.x, dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 0.0001;
      if (slack && dist <= len) return; // tali boleh kendur
      const diff = (dist - len) / dist / (wa + wb);
      a.x += dx * diff * wa; a.y += dy * diff * wa;
      b.x -= dx * diff * wb; b.y -= dy * diff * wb;
    };

    // tahan titik pegangan di kartu supaya ikut pointer (koreksi paling kecil, kartu tetap bisa muter)
    const pinGrab = () => {
      const top = pts[SEGMENTS];
      const s = drag.s;
      const gx = top.x + (bottom.x - top.x) * s;
      const gy = top.y + (bottom.y - top.y) * s;
      const dx = drag.x - gx, dy = drag.y - gy;
      const k = (1 - s) * (1 - s) + s * s;
      top.x += (dx * (1 - s)) / k; top.y += (dy * (1 - s)) / k;
      bottom.x += (dx * s) / k; bottom.y += (dy * s) / k;
    };

    const step = () => {
      let energy = 0;
      for (const p of [...pts.slice(1), bottom]) {
        const vx = (p.x - p.px) * DAMPING;
        const vy = (p.y - p.py) * DAMPING;
        energy += Math.abs(vx) + Math.abs(vy);
        p.px = p.x; p.py = p.y;
        p.x += vx; p.y += vy + GRAVITY;
      }
      const top = pts[SEGMENTS];
      for (let it = 0; it < ITERATIONS; it++) {
        pts[0].x = anchor.x; pts[0].y = anchor.y;
        for (let i = 0; i < SEGMENTS; i++) stick(pts[i], pts[i + 1], segLen, i === 0 ? 0 : 1, i + 1 === SEGMENTS ? 0.6 : 1, true);
        stick(top, bottom, cardH, 1, 1, false);
        if (drag.on) pinGrab();
      }
      return energy;
    };

    const render = () => {
      const top = pts[SEGMENTS];
      const ang = Math.atan2(-(bottom.x - top.x), bottom.y - top.y);
      card.style.transform = `translate(${top.x - cardW / 2}px, ${top.y}px) rotate(${ang}rad)`;
      // tali: kurva halus lewat titik tengah antar titik
      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < SEGMENTS; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
        d += ` Q ${pts[i].x} ${pts[i].y} ${mx} ${my}`;
      }
      d += ` L ${top.x} ${top.y + 8}`;
      path.setAttribute("d", d);
    };

    const loop = () => {
      const e = step();
      render();
      still = !drag.on && e < 0.05 * (SEGMENTS + 1) ? still + 1 : 0;
      raf = still > 90 ? 0 : requestAnimationFrame(loop); // diam -> berhenti hemat CPU
    };
    const wake = () => {
      still = 0;
      if (!raf && started) raf = requestAnimationFrame(loop);
    };

    // posisi pointer di dalam area lanyard (dibatasi supaya kartu nggak ditarik keluar layar)
    const local = (e) => {
      const r = wrap.getBoundingClientRect();
      const m = Math.min(cardW * 0.35, W / 4);
      const x = Math.min(Math.max(e.clientX - r.left, m - r.left), innerWidth - r.left - m);
      const y = Math.min(Math.max(e.clientY - r.top, 60), H + 120);
      return { x, y };
    };
    const onDown = (e) => {
      if (!started) return;
      e.preventDefault();
      card.setPointerCapture(e.pointerId);
      const p = local(e);
      const top = pts[SEGMENTS];
      const vx = bottom.x - top.x, vy = bottom.y - top.y;
      drag.s = Math.min(0.95, Math.max(0.05, ((p.x - top.x) * vx + (p.y - top.y) * vy) / (vx * vx + vy * vy)));
      Object.assign(drag, { on: true, x: p.x, y: p.y, moved: 0 });
      wrap.classList.add("is-dragging");
      wake();
    };
    const onMove = (e) => {
      if (!drag.on) return;
      const p = local(e);
      drag.moved += Math.hypot(p.x - drag.x, p.y - drag.y);
      drag.x = p.x; drag.y = p.y;
    };
    const onUp = () => {
      if (!drag.on) return;
      drag.on = false;
      wrap.classList.remove("is-dragging");
      if (drag.moved < 6) setFlipped((f) => !f); // klik tanpa geser = balik kartu
      wake();
    };

    card.addEventListener("pointerdown", onDown);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerup", onUp);
    card.addEventListener("pointercancel", onUp);

    // mulai jatuh pas section-nya kelihatan
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          reset();
          setReady(true);
          wake();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(wrap);

    const onResize = () => {
      if (!started) return;
      const old = anchor.x;
      measure();
      const dx = anchor.x - old;
      for (const p of [...pts, bottom]) { p.x += dx; p.px += dx; }
      wake();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      card.removeEventListener("pointerdown", onDown);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerup", onUp);
      card.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const strapText = "ALYA FAUZIAH · FULLSTACK DEVELOPER · ".repeat(6);

  return (
    <div className={`lanyard${ready ? " is-ready" : ""}`} ref={wrapRef}>
      <svg className="lanyard-strap" aria-hidden="true">
        <path id="lanyard-path" ref={pathRef} />
        <text dy="3.5">
          <textPath href="#lanyard-path" startOffset="6">
            {strapText}
          </textPath>
        </text>
      </svg>

      <div className="id-card" ref={cardRef} role="button" tabIndex={0} aria-label="Kartu ID Alya Fauziah, klik buat balik"
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setFlipped((f) => !f))}>
        <span className="id-clip" aria-hidden="true" />
        <div className={`id-inner${flipped ? " is-flipped" : ""}`}>
          {/* depan */}
          <div className="id-face id-front">
            <div className="id-top">
              <span className="id-slot" />
              <span className="mono">ID CARD</span>
              <span className="mono">UKRI · SI</span>
            </div>
            <div className="id-photo">
              <img src={photo} alt="" draggable="false" onError={() => setPhoto(profile.photo)} />
            </div>
            <div className="id-info">
              <strong>{profile.name}</strong>
              <span>{profile.role}</span>
              <span className="mono id-sub">S1 Sistem Informasi · {profile.city}</span>
            </div>
            <div className="id-barcode" aria-hidden="true" />
          </div>

          {/* belakang */}
          <div className="id-face id-back">
            <span className="id-slot" />
            <strong className="id-back-name">{profile.name}</strong>
            <span className="mono id-back-sub">{education[0]?.detail}</span>
            <ul className="id-back-stats">
              <li><b>{projects.length}</b> project</li>
              <li><b>{internships.length}</b> magang</li>
              <li><b>{organizations.length}</b> organisasi</li>
            </ul>
            <span className="mono id-back-mail">{profile.email}</span>
            <span className="mono id-back-hint">klik buat balik</span>
          </div>
        </div>
      </div>

      <p className="lanyard-hint mono">tarik &amp; lempar kartunya · klik buat balik</p>
    </div>
  );
}
