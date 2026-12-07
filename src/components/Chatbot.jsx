import { useEffect, useRef, useState } from "react";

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
  const [messages, setMessages] = useState([{ sender: "bot", text: "👋 Hi, saya AI Assistant Alya" }]);
  const chatBodyRef = useRef(null);

  // Auto-scroll ke pesan terbaru
  useEffect(() => {
    const body = chatBodyRef.current;
    body?.scrollTo({ top: body.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    const message = input.trim();
    if (!message) return;

    setInput("");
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
  };

  return (
    <>
      <div className="chatbot-btn" onClick={() => setOpen(true)}>
        <i className="bx bx-message-rounded-dots"></i>
      </div>

      <div className="chatbot-container" style={{ display: open ? "flex" : "none" }}>
        <div className="chat-header">
          <h3>Ask Alya AI</h3>
          <span onClick={() => setOpen(false)}>✕</span>
        </div>

        <div className="chat-body" ref={chatBodyRef}>
          {messages.map((msg, i) => (
            <div key={i} className={msg.sender === "user" ? "user-message" : "bot-message"}>
              {msg.text}
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            type="text"
            placeholder="Ask something..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </>
  );
}
