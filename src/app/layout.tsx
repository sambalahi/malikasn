import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ServiceWorkerRegister } from "@/components/widgets/service-worker-register";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://malika.sn"),
  title: {
    default: "Commune de Malika — Portail officiel",
    template: "%s | Commune de Malika",
  },
  description:
    "Portail officiel de la Commune de Malika (Sénégal). Services aux citoyens, démarches administratives, actualités, projets et transparence municipale. Malika, au service de la population.",
  keywords: [
    "Commune de Malika",
    "Mairie de Malika",
    "Malika Sénégal",
    "Malika Dakar",
    "Keur Massar",
    "services mairie Malika",
    "démarches administratives Malika",
    "actualités Malika",
  ],
  openGraph: {
    type: "website",
    locale: "fr_SN",
    siteName: "Commune de Malika",
    title: "Commune de Malika — Portail officiel",
    description:
      "Un service public local plus proche, plus accessible et plus numérique. Malika, au service de la population.",
    url: "https://malika.sn",
    images: [
      {
        url: "/images/hero-ville.jpg",
        width: 1920,
        height: 1080,
        alt: "Commune de Malika — Portail officiel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commune de Malika — Portail officiel",
    description:
      "Un service public local plus proche, plus accessible et plus numérique. Malika, au service de la population.",
    images: ["/images/hero-ville.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://malika.sn",
  },
};

export const viewport: Viewport = {
  themeColor: "#004D80",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={inter.variable}>
      <head>
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="apple-mobile-web-app-status-bar-style" content="#004D80" />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Aller au contenu principal
        </a>
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}