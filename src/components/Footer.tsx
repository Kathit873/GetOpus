"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Globe, Mail, MessageSquare } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG } from "@/config/site";

function FooterChannelIcon({ id }: { id: string }) {
  if (id === "instagram") {
    return (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#786BFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (id === "website") {
    return <Globe className="h-3.5 w-3.5 text-[#786BFF]" />;
  }
  if (id === "whatsapp") {
    return <MessageSquare className="h-3.5 w-3.5 text-[#786BFF]" />;
  }
  return <Mail className="h-3.5 w-3.5 text-[#786BFF]" />;
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#786BFF]/15 bg-[#0B0A1F]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#786BFF]/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="mt-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#786BFF]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A6A5C4]">
              {SITE_CONFIG.shortPitch}
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#786BFF]/35 bg-[#191747]/60 px-5 py-2.5 text-sm font-medium text-[#F7F7FF] transition-all duration-300 hover:border-[#786BFF] hover:bg-[#5146E5]"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#786BFF]">
              Navigation
            </p>
            <ul className="mt-5 space-y-3">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A6A5C4] transition-colors hover:text-[#F7F7FF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#how-it-works"
                  className="text-sm text-[#A6A5C4] transition-colors hover:text-[#F7F7FF]"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/#faqs"
                  className="text-sm text-[#A6A5C4] transition-colors hover:text-[#F7F7FF]"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Channels Column */}
          <div className="lg:col-span-4">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#786BFF]">
              Reference &amp; Contact
            </p>
            <ul className="mt-5 space-y-3">
              {SITE_CONFIG.contactChannels.map((channel) => (
                <li
                  key={channel.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#786BFF]/12 bg-[#11102B]/70 px-4 py-2.5 text-sm"
                >
                  <span className="flex items-center gap-2 text-[#A6A5C4]">
                    <FooterChannelIcon id={channel.id} />
                    <span>{channel.label}</span>
                  </span>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#F7F7FF] hover:text-[#786BFF]"
                    >
                      {channel.value}
                    </a>
                  ) : (
                    <span className="truncate font-[family-name:var(--font-mono)] text-xs text-[#A6A5C4]/85">
                      {channel.value}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Rule */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#786BFF]/12 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#A6A5C4]">
            © 2026 {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}). Your On-Demand
            Creative Partner.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-[#786BFF]/20 bg-[#11102B] px-4 py-2 text-xs font-medium text-[#A6A5C4] transition-all hover:border-[#786BFF]/50 hover:text-[#F7F7FF]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
