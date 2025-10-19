"use client";
import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: "Hi! I can engage your leads via email, then auto-call if no reply within a day. Add leads in Admin -> New Lead." },
  ]);
  const [input, setInput] = useState("");

  async function onSend(e: React.FormEvent) {
    e.preventDefault();
    const content = input.trim();
    if (!content) return;
    setMessages((m) => [...m, { role: "user", content }]);
    setInput("");

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [...messages, { role: "user", content }] }),
    });
    const data = await res.json();
    setMessages((m) => [...m, { role: "assistant", content: data.reply || "Okay." }]);
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="space-y-3 mb-4">
        {messages.map((m, i) => (
          <div key={i} className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}>
            <div className="chat-bubble whitespace-pre-wrap">{m.content}</div>
          </div>
        ))}
      </div>
      <form onSubmit={onSend} className="flex gap-2">
        <input className="input input-bordered w-full" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about the agent..." />
        <button className="btn btn-primary" type="submit">Send</button>
      </form>
    </div>
  );
}
