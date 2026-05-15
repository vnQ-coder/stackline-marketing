import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stackline — Open-source Jira alternative. Self-hosted. Free forever.",
  description:
    "Stackline is the free, open-source project tracker built for engineering teams. Scrum boards, sprints, time tracking, real-time collaboration, MCP server, and AI — self-hosted in 2 minutes. No per-seat pricing. Ever.",
  keywords: [
    "open source jira alternative",
    "self hosted project management",
    "agile boards",
    "scrum kanban",
    "sprint planning",
    "developer tools",
    "engineering workflow",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
