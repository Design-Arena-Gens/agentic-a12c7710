# Agentic Outreach

Cold email first; auto-call within a day if no response. Built with Next.js 14, Prisma, and Twilio.

## Local setup

```bash
pnpm i # or npm i / yarn
cp .env.example .env
npx prisma migrate dev --name init
pnpm dev
```

## Vercel

- Set `NEXT_PUBLIC_BASE_URL` to your production URL.
- Add a Vercel Cron to hit `/api/scheduler/check` hourly or daily.
- Configure SMTP and Twilio (optional; logs fallback if unset).
