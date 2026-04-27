import type { Metadata } from "next";
import { Sunflower } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const sunflower = Sunflower({
  weight: ["300", "500", "700"],
  subsets: ["latin"],
  variable: "--font-sunflower",
  display: "swap",
  adjustFontFallback: false,
});

// Geist Mono is not in next/font/google's catalog for Next 14.x,
// so we serve the variable woff2 from app/fonts via next/font/local.
const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "ArmorIQ — Cryptographic firewall for AI agents",
  description:
    "ArmorIQ enforces agent intent cryptographically, blocking unauthorized tool calls before they execute.",
  metadataBase: new URL("https://armoriq.ai"),
  openGraph: {
    title: "ArmorIQ — Cryptographic firewall for AI agents",
    description:
      "Stop AI agents from going rogue. Verify every tool call against a signed intent before it executes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sunflower.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
