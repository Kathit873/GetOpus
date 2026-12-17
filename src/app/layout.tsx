import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StudioCursor } from "@/components/StudioCursor";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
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
  metadataBase: new URL("https://www.getopus.in"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "GetOpus | Your On-Demand Creative Partner",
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
    title: "GetOpus | Your On-Demand Creative Partner",
    description: SITE_CONFIG.description,
    url: "https://www.getopus.in",
    type: "website",
    siteName: "GetOpus",
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "GetOpus",
      url: "https://www.getopus.in",
      logo: "https://www.getopus.in/icon-192.png",
      email: "getopus.official@gmail.com",
      sameAs: ["https://instagram.com/getopus.in"],
    },
    {
      "@type": "WebSite",
      name: "GetOpus",
      url: "https://www.getopus.in",
    },
  ],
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
      <body className="flex min-h-full flex-col bg-[var(--bg-obsidian)] text-[var(--text-light)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <ScrollProgressBar />
        <StudioCursor />
        <a
          href="#main"
          className="sr-only bg-[var(--accent-gold)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-dark)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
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
