"use client";
import { useState } from "react";

export default function LeadForm() {
  const [status, setStatus] = useState<string>("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Sending...");
    const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const data = await res.json();
    setStatus(data.ok ? "Lead added and email sent." : data.error || "Failed");
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input className="input input-bordered w-full" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
      <input className="input input-bordered w-full" placeholder="Company" value={form.company} onChange={(e)=>setForm({...form,company:e.target.value})} />
      <input className="input input-bordered w-full" placeholder="Email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} />
      <input className="input input-bordered w-full" placeholder="Phone (E.164)" value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} />
      <button className="btn btn-primary" type="submit">Create + Send Cold Email</button>
      {status && <p className="text-sm opacity-80">{status}</p>}
    </form>
  );
}
