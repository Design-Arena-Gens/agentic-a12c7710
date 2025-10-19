import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const { messages } = await req.json();
  const last = messages?.[messages.length - 1]?.content || "";
  const reply =
    "I will email your lead and, if no reply within 24h, automatically place a follow-up call via the voice agent. Add a lead in the Admin page.";
  return Response.json({ reply, echo: last });
}
