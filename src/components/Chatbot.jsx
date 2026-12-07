import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons.jsx";

async function askGemini(message) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  const data = await response.json();
  return data.reply;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hai! Aku asisten AI-nya Alya. Mau tanya soal project atau skill-nya?" },
  ]);
  const chatBodyRef = useRef(null);

  // Auto-scroll ke pesan terbaru
  useEffect(() => {
    const body = chatBodyRef.current;
    body?.scrollTo({ top: body.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    const message = input.trim();
    if (!message || loading) return;

    setInput("");
    setLoading(true);
    setMessages((prev) => [...prev, { sender: "user", text: message }, { sender: "bot", text: "•••" }]);

    let reply;
    try {
      reply = await askGemini(message);
    } catch (error) {
      console.error(error);
      reply = "AI sedang sibuk, coba beberapa detik lagi.";
    }

    // Ganti pesan "•••" terakhir dengan jawaban AI
    setMessages((prev) => [...prev.slice(0, -1), { sender: "bot", text: reply }]);
    setLoading(false);
  };

  return (
    <>
      <button
        type="button"
        className="chat-toggle"
        aria-label={open ? "Tutup chat" : "Tanya asisten AI Alya"}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name={open ? "close" : "chat"} size={24} />
      </button>

      {open && (
        <div className="chat-panel" role="dialog" aria-label="Chat dengan asisten AI Alya">
          <div className="chat-head">
            <div>
              <strong>Tanya Alya AI</strong>
              <span className="mono">dijawab pakai Gemini</span>
            </div>
            <button type="button" className="chat-close" aria-label="Tutup chat" onClick={() => setOpen(false)}>
              <Icon name="close" size={18} />
            </button>
          </div>

          <div className="chat-body" ref={chatBodyRef}>
            {messages.map((msg, i) => (
              <div key={i} className={`bubble ${msg.sender === "user" ? "from-user" : "from-bot"}`}>
                {msg.text}
              </div>
            ))}
          </div>

          <form className="chat-input" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Tulis pertanyaan..."
              aria-label="Pertanyaan"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" aria-label="Kirim" disabled={loading}>
              <Icon name="send" size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
