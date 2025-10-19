import { NextRequest } from "next/server";
import { prisma } from "../../../../lib/prisma";
import dayjs from "dayjs";
import { getTwilioClient, getTwilioFromNumber } from "../../../../lib/twilio";
import { getBaseUrl } from "../../../../lib/url";

export async function GET(_req: NextRequest) {
  const cutoff = dayjs().subtract(24, "hour").toDate();
  const leads = await prisma.lead.findMany({
    where: {
      status: "EMAILED",
      emailSentAt: { lte: cutoff },
      respondedAt: null,
      callQueuedAt: null,
    },
    take: 25,
  });

  if (leads.length === 0) return Response.json({ ok: true, queued: 0 });

  const twilio = getTwilioClient();
  const from = getTwilioFromNumber();
  const baseUrl = getBaseUrl();

  let queued = 0;
  for (const lead of leads) {
    if (!twilio || !from || !lead.phone) {
      await prisma.lead.update({ where: { id: lead.id }, data: { callQueuedAt: new Date(), status: "CALL_QUEUED" } });
      queued++;
      continue;
    }

    try {
      const call = await twilio.calls.create({
        to: lead.phone,
        from,
        url: `${baseUrl}/api/voice/outbound?leadId=${lead.id}`,
        statusCallback: `${baseUrl}/api/voice/status?leadId=${lead.id}`,
        statusCallbackMethod: "POST",
      });
      await prisma.callLog.create({ data: { leadId: lead.id, status: "queued", providerId: call.sid } });
      await prisma.lead.update({ where: { id: lead.id }, data: { callQueuedAt: new Date(), status: "CALL_QUEUED" } });
      queued++;
    } catch (e) {
      await prisma.callLog.create({ data: { leadId: lead.id, status: `error:${(e as Error).message}` } });
    }
  }

  return Response.json({ ok: true, queued });
}
