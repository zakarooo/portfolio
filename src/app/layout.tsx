import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { WebVitals } from "@/components/ui/WebVitals";
import CustomCursor, { CursorTrail } from "@/components/ui/CustomCursor";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  title: "Hicham Basr — Consultant IA & Automatisation",
  description:
    "Consultant IA & Automatisation, Prompt Engineer, Chef de Projet Digital — 20+ ans à l'intersection de l'audiovisuel, du développement logiciel et de l'intelligence artificielle.",
  keywords: [
    "Hicham Basr",
    "Consultant IA",
    "Automatisation",
    "n8n",
    "Prompt Engineering",
    "FastAPI",
    "Next.js",
    "SaaS",
    "Chef de Projet Digital",
    "Intelligence Artificielle",
    "Développement Logiciel",
    "Agents Autonomes",
  ],
  openGraph: {
    title: "Hicham Basr — Consultant IA & Automatisation",
    description:
      "J'imagine, développe et transforme des idées en plateformes d'intelligence artificielle, SaaS et produits numériques.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white`}
      >
        <CustomCursor />
        <CursorTrail />
        {children}
        <WebVitals />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
