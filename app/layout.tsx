import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClarityAI — Strategy Copilot",
  description: "Weekly, 3-step action plans for small businesses. Stop guessing; start growing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}