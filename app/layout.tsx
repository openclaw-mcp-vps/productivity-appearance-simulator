import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WorkSim — Simulate Productive Work Activity",
  description: "Generate realistic work activity patterns to appear busy during slow periods. Mouse movement, typing simulation, and app switching for remote workers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="40915cde-d220-4efa-8517-97b86ea9666a"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
