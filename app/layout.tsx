import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Agentic Outreach",
  description: "Cold email + auto-call voice agent",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <div className="min-h-screen bg-base-200 text-base-content">
          <div className="navbar bg-base-100 shadow">
            <div className="container mx-auto px-4">
              <a className="text-xl font-bold">Agentic Outreach</a>
              <div className="ml-auto space-x-4">
                <a className="link" href="/">Chatbot</a>
                <a className="link" href="/admin">Admin</a>
              </div>
            </div>
          </div>
          <main className="container mx-auto px-4 py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
