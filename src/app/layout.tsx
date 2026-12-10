import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Syne,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StudioCursor } from "@/components/StudioCursor";
import { SITE_CONFIG } from "@/config/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GetOpus — Your On-Demand Creative Partner",
    template: "%s | GetOpus",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "GetOpus",
    "on-demand creative partner",
    "managed creative services",
    "YouTube video editing",
    "Instagram Reels editing",
    "carousel posts",
    "Instagram Stories design",
    "social media design",
  ],
  openGraph: {
    title: "GetOpus — Your On-Demand Creative Partner",
    description: SITE_CONFIG.description,
    type: "website",
    siteName: "GetOpus",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${syne.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-[#0B0A1F] text-[#F7F7FF] antialiased">
        <StudioCursor />
        <a
          href="#main"
          className="sr-only rounded-full bg-[#5146E5] px-5 py-2.5 text-sm font-semibold text-[#F7F7FF] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
