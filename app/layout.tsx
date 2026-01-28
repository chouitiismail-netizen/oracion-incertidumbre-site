import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://oracion-incertidumbre-site.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Oraciones para la incertidumbre - Confía en Dios cuando el futuro es incierto",
  description: "Oraciones y reflexiones para confiar en Dios cuando el futuro es incierto, tomar decisiones con paz y soltar el control.",
  keywords: ["oraciones para la incertidumbre", "confiar en dios", "oración para el futuro incierto", "soltar el control", "paz en la incertidumbre"],
  openGraph: {
    title: "Oraciones para la incertidumbre",
    description: "Oraciones y reflexiones para confiar en Dios cuando el futuro es incierto, tomar decisiones con paz y soltar el control.",
    url: baseUrl,
    siteName: "Oraciones para la incertidumbre",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oraciones para la incertidumbre",
    description: "Oraciones y reflexiones para confiar en Dios cuando el futuro es incierto, tomar decisiones con paz y soltar el control.",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  manifest: "/manifest.json",
  other: {
    "theme-color": "#6b7280",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${fraunces.variable} ${inter.variable} antialiased bg-[var(--background)] text-[var(--foreground)]`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
