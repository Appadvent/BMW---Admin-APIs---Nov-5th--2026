import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "./Providers";
import Navber from "../components/Navber";
import Footer from "../components/Footer";
import ScrollToTop from "../utils/ScrollToTop";
import "animate.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://lampaizderzak.pl").replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LampaIZderzak.pl | Automotive OEM Replacement Parts",
    template: "%s | LampaIZderzak.pl",
  },
  description:
    "Catalogue of genuine OEM replacement bumpers, shells, headlights, lenses, and housings for BMW, Mercedes-Benz, Audi, Range Rover, and Toyota. Guaranteed fitment verification via VIN.",
  keywords: [
    "LampaIZderzak",
    "LampaIZderzak.pl",
    "OEM car parts",
    "BMW OEM bumper assembly",
    "BMW headlights LED Xenon",
    "Mercedes lens and housing",
    "Audi OEM replacement parts",
    "Toyota OEM headlights",
    "VIN verification",
    "automotive body parts OEM",
  ],
  openGraph: {
    title: "LampaIZderzak.pl | Automotive OEM Replacement Parts",
    description:
      "Catalogue of genuine OEM replacement bumpers, shells, headlights, lenses, and housings with VIN compatibility verification.",
    url: SITE_URL,
    siteName: "LampaIZderzak.pl",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/lampa-i-zderzak-logo.png",
        width: 1024,
        height: 1024,
        alt: "LampaIZderzak.pl",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LampaIZderzak.pl | Automotive OEM Replacement Parts",
    description:
      "Genuine OEM bumpers, shells, headlights, lenses, and housings for BMW, Mercedes-Benz, Audi, Range Rover, and Toyota.",
    images: ["/lampa-i-zderzak-logo.png"],
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/png",
      },
      {
        url: "/favicon.ico",
        sizes: "any",
      },
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className={`${inter.className} min-h-screen m-0 overflow-x-hidden`}>
        <Providers>
          <ScrollToTop />
          <Navber />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
