import { NextRequest } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const callStatus = String(formData.get("CallStatus") || "");
  const digits = String(formData.get("Digits") || "");
  const leadId = String(new URL(req.url).searchParams.get("leadId") || "");
  if (leadId) {
    await prisma.callLog.create({ data: { leadId, status: callStatus || (digits ? `dtmf:${digits}` : "unknown") } });
  }
  return new Response("", { status: 204 });
}
