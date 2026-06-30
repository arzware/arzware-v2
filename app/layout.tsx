import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f1e8",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://arzware.net"),
  title: "Arzware — Connecting Businesses. Building Futures.",
  description:
    "Arzware is a business development and digital innovation company helping businesses grow through practical digital systems, trusted connections, and supervised youth-powered project experience.",
  applicationName: "Arzware",
  authors: [{ name: "Arzware" }],
  keywords: [
    "Arzware",
    "business development Lebanon",
    "digital innovation",
    "business connections",
    "youth experience",
    "CRM-lite systems",
    "AI agents",
    "automation workflows",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Arzware — Connecting Businesses. Building Futures.",
    description:
      "Business development through digital innovation, trusted business connections, and supervised youth-powered impact.",
    url: "https://arzware.net",
    siteName: "Arzware",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arzware — Connecting Businesses. Building Futures.",
    description:
      "Practical digital systems, trusted connections, and supervised youth-powered project experience for growing businesses.",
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
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
