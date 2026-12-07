import { useState } from "react";

const FORMSPREE_URL = "https://formspree.io/f/mgoqqerp";

export default function Contact() {
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        alert("Message Sent Successfully!");
        form.reset();
      } else {
        alert("Oops! There was a problem sending your message.");
      }
    } catch {
      alert("Error sending message. Please check your internet connection.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="section-title">
        <p>CONTACT</p>
        <h2>Let&apos;s Work Together</h2>
      </div>

      <div className="contact-info">
        <div className="info-item">
          <i className="bx bx-envelope"></i>
          <a href="mailto:alyaafauziahhhh@gmail.com">alyaafauziahhhh@gmail.com</a>
        </div>
        <div className="info-item">
          <i className="bx bx-map"></i>
          <span>Bandung, Jawa Barat</span>
        </div>
      </div>

      <form id="contact-form" action={FORMSPREE_URL} method="POST" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Message" required></textarea>
        <button type="submit" disabled={sending}>
          {sending ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
}
