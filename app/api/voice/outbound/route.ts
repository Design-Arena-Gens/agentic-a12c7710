import { NextRequest } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { getBaseUrl } from "../../../../lib/url";

function twiml(say: string, baseUrl: string, leadId: string) {
  const actionUrl = `${baseUrl}/api/voice/status?leadId=${encodeURIComponent(leadId)}`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<Response>\n  <Say voice="Polly.Joanna">${say}</Say>\n  <Pause length="1"/>\n  <Say voice="Polly.Joanna">If you would like to connect now, press 1.</Say>\n  <Gather input="dtmf" numDigits="1" timeout="5" action="${actionUrl}">\n    <Say>Waiting for a key press.</Say>\n  </Gather>\n  <Say>Goodbye.</Say>\n  <Hangup/>\n</Response>`;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const leadId = searchParams.get("leadId");
  if (!leadId) return new Response("Missing leadId", { status: 400 });
  await prisma.lead.update({ where: { id: leadId }, data: { callMadeAt: new Date(), status: "CALLED" } });

  const baseUrl = getBaseUrl();
  const xml = twiml(
    "Hello, this is a quick follow-up regarding our previous email. If you're interested in a brief chat, we can schedule a time.",
    baseUrl,
    leadId
  );
  return new Response(xml, { headers: { "Content-Type": "text/xml" } });
}
