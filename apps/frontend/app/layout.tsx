import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoOps AI — Autonomous DevOps & Incident Response",
  description:
    "AutoOps AI continuously monitors infrastructure, detects incidents, generates production-ready fixes, validates them securely, and deploys with confidence.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg text-gray-100 antialiased">{children}</body>
    </html>
  );
}
