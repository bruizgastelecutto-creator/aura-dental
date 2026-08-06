import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://auradental.com.ar";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aura Dental | Clínica Odontológica Premium",
    template: "%s | Aura Dental",
  },
  description:
    "Aura Dental: tecnología de última generación, profesionales especializados y atención personalizada. Reservá tu turno online y descubrí una nueva forma de cuidar tu sonrisa.",
  keywords: [
    "clínica odontológica",
    "dentista",
    "ortodoncia",
    "implantes dentales",
    "blanqueamiento dental",
    "Aura Dental",
  ],
  authors: [{ name: "Aura Dental" }],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: "Aura Dental",
    title: "Aura Dental | Tu sonrisa merece la mejor atención",
    description:
      "Tecnología de última generación, profesionales especializados y una atención pensada para que sonrías con confianza.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Aura Dental — Clínica Odontológica Premium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aura Dental | Tu sonrisa merece la mejor atención",
    description:
      "Tecnología de última generación, profesionales especializados y una atención pensada para que sonrías con confianza.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-full bg-white text-ink-900 antialiased selection:bg-turquoise-400">
        {children}
      </body>
    </html>
  );
}
