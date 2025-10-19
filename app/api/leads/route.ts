import { NextRequest } from "next/server";
import { prisma } from "../../../lib/prisma";
import { z } from "zod";
import { sendEmail } from "../../../lib/email";
import { getBaseUrl } from "../../../lib/url";

const LeadSchema = z.object({
  name: z.string().min(1),
  company: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
});

function buildEmailHtml(name: string, company?: string) {
  return `
  <p>Hi ${name}${company ? ` from ${company}` : ""},</p>
  <p>I would love to connect about how we can help with your current initiatives. If this isn't a good time, no worries.</p>
  <p>Best,<br/>Agent</p>
  `;
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: "Invalid input" }, { status: 400 });
  const { name, company, email, phone } = parsed.data;

  const responseToken = crypto.randomUUID();
  const lead = await prisma.lead.create({
    data: { name, company, email, phone, responseToken, status: "NEW" },
  });

  const subject = `Quick hello${company ? ` from ${company}` : ""}`;
  const html = buildEmailHtml(name, company);
  const resp = await sendEmail({ to: email, subject, html, text: html.replace(/<[^>]+>/g, "") });

  await prisma.emailLog.create({ data: { leadId: lead.id, subject, body: html, providerId: (resp as any).messageId } });
  await prisma.lead.update({ where: { id: lead.id }, data: { status: "EMAILED", emailSentAt: new Date() } });

  const trackingUrl = `${getBaseUrl()}/api/lead/respond?token=${responseToken}`;
  return Response.json({ ok: true, id: lead.id, trackingUrl });
}
