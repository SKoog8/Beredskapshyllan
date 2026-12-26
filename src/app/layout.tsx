import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Typsnitten laddas från sajten själv i stället för från Google, så att de inte blockerar sidan.
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Archivo({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-display", display: "swap" });

const description =
  "Lugna, konkreta guider om hemberedskap: vatten, mat, värme, kommunikation och pengar – så att familjen klarar en vecka när samhället slutar fungera.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hemberedskap: guider och checklista | Beredskapshyllan",
    template: `%s | ${SITE_NAME}`,
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "sv_SE",
    title: "Hemberedskap: guider och checklista | Beredskapshyllan",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen bg-canvas">
        {children}
        {/* Besöksstatistik utan kakor. Slås på under Analytics i Vercel; utan det skickas ingenting. */}
        <Analytics />
      </body>
    </html>
  );
}
