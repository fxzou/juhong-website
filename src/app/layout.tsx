import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { company } from "@/lib/company";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.brandName} - Zamak Perfume Cap Manufacturer | OEM/ODM Services`,
    template: `%s | ${company.brandName}`,
  },
  description:
    `${company.legalName} is a direct zamak and zinc alloy perfume cap manufacturer founded in ${company.foundingYear}. Custom design, mold development, and OEM/ODM service for global fragrance packaging buyers.`,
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
  authors: [{ name: company.legalName }],
  creator: company.legalName,
  publisher: company.legalName,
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
    siteName: company.brandName,
    title: `${company.brandName} - Zamak Perfume Cap Manufacturer`,
    description:
      "Direct zamak and zinc alloy perfume cap manufacturer with OEM/ODM service, mold development, and export support.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${company.brandName} - Zamak Perfume Cap Manufacturer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.brandName} - Zamak Perfume Cap Manufacturer`,
    description:
      "Direct zamak and zinc alloy perfume cap manufacturer with custom OEM/ODM services.",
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
