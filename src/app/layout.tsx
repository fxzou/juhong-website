import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PerfumeCaps - Premium Zinc Alloy Perfume Cap Manufacturer | OEM/ODM Services",
    template: "%s | PerfumeCaps",
  },
  description:
    "Professional zinc alloy perfume cap manufacturer with 15+ years experience. Custom design, OEM/ODM services, ISO certified. Serving 500+ global perfume brands.",
  keywords: [
    "perfume cap manufacturer",
    "zinc alloy perfume caps",
    "custom perfume caps",
    "perfume cap OEM",
    "perfume cap ODM",
    "luxury perfume caps",
    "perfume packaging",
    "perfume bottle caps",
    "metal perfume caps",
    "gold perfume caps",
  ],
  authors: [{ name: "PerfumeCaps" }],
  creator: "PerfumeCaps",
  publisher: "PerfumeCaps",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en",
      "zh-CN": "/zh",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "PerfumeCaps",
    title: "PerfumeCaps - Premium Zinc Alloy Perfume Cap Manufacturer",
    description:
      "Professional zinc alloy perfume cap manufacturer with 15+ years experience. Custom design, OEM/ODM services for global perfume brands.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PerfumeCaps - Premium Perfume Cap Manufacturer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PerfumeCaps - Premium Zinc Alloy Perfume Cap Manufacturer",
    description:
      "Professional zinc alloy perfume cap manufacturer with 15+ years experience. Custom design, OEM/ODM services.",
    images: ["/images/og-image.jpg"],
    creator: "@perfumecaps",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <StructuredData />
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
