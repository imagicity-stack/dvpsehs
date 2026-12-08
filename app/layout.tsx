import type { Metadata, Viewport } from "next";
import { Fraunces, Fredoka, Nunito } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChromeGate } from "@/components/layout/ChromeGate";
import { site } from "@/lib/site";

// Elegant high-contrast serif for headlines — the "luxury" voice.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

// Rounded, friendly font for playful accents & UI.
const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

// The genuine Bauhaus 93 — heavy geometric display face, self-hosted and
// reserved exclusively for the "DUNIZ" brand mark.
const bauhaus = localFont({
  src: "./fonts/Bauhaus93.ttf",
  weight: "400",
  variable: "--font-bauhaus",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "pre primary school",
    "pre-school",
    "playschool",
    "early years",
    "nursery",
    "kindergarten",
    "The Elden Heights School",
    "Elden Heights Pre-Primary",
    "Abhishtaa Gauri Foundation",
    "Duniz Eduserv",
  ],
  authors: [{ name: site.society }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/og.svg"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#9B1B1B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${fredoka.variable} ${nunito.variable} ${bauhaus.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-crimson focus:px-5 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <ChromeGate>
          <AnnouncementBar />
          <Header />
        </ChromeGate>
        <main id="main">{children}</main>
        <ChromeGate>
          <Footer />
        </ChromeGate>
      </body>
    </html>
  );
}
