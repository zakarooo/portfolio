import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { content } from "@/content";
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

const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/InstrumentSerif-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/InstrumentSerif-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

const { site } = content;

// Tracker first-party Zak Digital HQ — actif uniquement si NEXT_PUBLIC_ZDZHQ_URL est définie.
const ZDHQ_URL = process.env.NEXT_PUBLIC_ZDZHQ_URL?.replace(/\/$/, "");
const ZDHQ_TRACKER_KEY = "zdh_0a4c77ac19ba6efb21afa711";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.title,
    template: "%s · Basr Hicham",
  },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
  publisher: site.name,
  applicationName: "Portfolio Basr Hicham",
  category: "technology",
  alternates: {
    canonical: "/",
    languages: {
      fr: "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "Basr Hicham — AI Product Builder",
    title: site.seo.title,
    description: site.seo.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Basr Hicham — AI Product Builder, concepteur de solutions IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "256x256" }],
    apple: [{ url: "/icon.png", type: "image/png", sizes: "256x256" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#05080f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.displayName,
  jobTitle: "AI Product Builder — Concepteur de solutions IA",
  description: site.seo.description,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin, site.github],
  knowsAbout: [
    "Intelligence artificielle",
    "Agents IA",
    "Model Context Protocol (MCP)",
    "Mastra",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Neon",
    "Automatisation",
    "Réalisation audiovisuelle",
    "Production audiovisuelle",
  ],
  knowsLanguage: [
    { "@type": "Language", name: "Français", proficiency: "Native" },
    { "@type": "Language", name: "Anglais", proficiency: "B1" },
  ],
  hasCredential: [
    "Google — AI Fundamentals",
    "Google — AI for Research and Insights",
    "Google — AI for Brainstorming and Planning",
    "Google — AI for Writing and Communicating",
  ].map((name) => ({
    "@type": "EducationalOccupationalCredential",
    name,
    credentialCategory: "certificate",
    recognizedBy: { "@type": "Organization", name: "Google" },
  })),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Basr Hicham — AI Product Builder",
  url: site.url,
  inLanguage: "fr-FR",
  author: { "@type": "Person", name: site.name },
};

function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#contenu"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-cyan px-4 py-2 text-sm font-medium text-ink transition-transform focus:translate-y-0"
        >
          Aller au contenu
        </a>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main id="contenu" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        {ZDHQ_URL ? (
          <script defer src={`${ZDHQ_URL}/tracker.js`} data-site={ZDHQ_TRACKER_KEY} />
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
        />
      </body>
    </html>
  );
}
