import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StudioCursor } from "@/components/StudioCursor";
import { SITE_CONFIG } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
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
      className={`${inter.variable} ${poppins.variable} h-full`}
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
