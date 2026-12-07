import { useState } from "react";
import { profile } from "../data.js";
import Reveal from "./Reveal.jsx";

const FORMSPREE_URL = "https://formspree.io/f/mgoqqerp";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Formspree error");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section container" id="contact">
      <Reveal className="contact-card">
        <div className="contact-intro">
          <h2>Ada project yang mau dibikin bareng?</h2>
          <p>Kirim pesan lewat form ini, email langsung, atau tanya dulu ke asisten AI-ku di pojok kanan bawah.</p>
          <a href={`mailto:${profile.email}`} className="contact-email">
            {profile.email}
          </a>
          <span className="contact-city">{profile.city}, Jawa Barat</span>
        </div>

        <form className="contact-form" action={FORMSPREE_URL} method="POST" onSubmit={handleSubmit}>
          <label>
            Nama
            <input type="text" name="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" required />
          </label>
          <label>
            Pesan
            <textarea name="message" rows="4" required></textarea>
          </label>
          <button type="submit" className="btn btn-light" disabled={status === "sending"}>
            {status === "sending" ? "Mengirim..." : "Kirim pesan"}
          </button>
          {status === "sent" && <p className="form-note">Pesan terkirim, makasih! Aku balas secepatnya.</p>}
          {status === "error" && <p className="form-note">Gagal kirim. Cek koneksi internet atau email langsung ya.</p>}
        </form>
      </Reveal>
    </section>
  );
}
