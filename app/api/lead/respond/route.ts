import { NextRequest } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");
  if (!token) return Response.json({ error: "Missing token" }, { status: 400 });

  const lead = await prisma.lead.findFirst({ where: { responseToken: token } });
  if (!lead) return Response.json({ error: "Not found" }, { status: 404 });

  if (!lead.respondedAt) {
    await prisma.lead.update({ where: { id: lead.id }, data: { status: "RESPONDED", respondedAt: new Date() } });
  }

  const html = `<!doctype html><html><body><h1>Thanks!</h1><p>We've marked your response. Have a great day.</p></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html" } });
}
