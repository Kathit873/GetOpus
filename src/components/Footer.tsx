"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Globe, Mail, MessageSquare } from "lucide-react";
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
        stroke="#E2B842"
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
    return <Globe className="h-3.5 w-3.5 text-[#E2B842]" />;
  }
  if (id === "whatsapp") {
    return <MessageSquare className="h-3.5 w-3.5 text-[#E2B842]" />;
  }
  return <Mail className="h-3.5 w-3.5 text-[#E2B842]" />;
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="on-dark relative border-t border-[#F5F1E8]/12 bg-[#0D0C14]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2B842]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A8A399]">
              {SITE_CONFIG.shortPitch}
            </p>
            <Link
              href="/contact"
              className="cta-wipe mt-7 inline-flex items-center justify-center rounded-[2px] border border-[#F5F1E8]/25 bg-transparent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F1E8] transition-colors hover:text-[#171715] [--cta-wipe-bg:#E2B842]"
            >
              Get a Quote
            </Link>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2B842]">
              Navigation
            </p>
            <ul className="mt-5 space-y-3">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A8A399] transition-colors hover:text-[#F5F1E8]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#faqs"
                  className="text-sm text-[#A8A399] transition-colors hover:text-[#F5F1E8]"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Channels Column */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2B842]">
              Reference &amp; Contact
            </p>
            <ul className="mt-5 divide-y divide-[#F5F1E8]/10 border-y border-[#F5F1E8]/10">
              {SITE_CONFIG.contactChannels.map((channel) => (
                <li
                  key={channel.id}
                  className="flex items-center justify-between gap-3 py-3 text-sm"
                >
                  <span className="flex items-center gap-2 text-[#A8A399]">
                    <FooterChannelIcon id={channel.id} />
                    <span>{channel.label}</span>
                  </span>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#F5F1E8] hover:text-[#E2B842]"
                    >
                      {channel.value}
                    </a>
                  ) : (
                    <span className="truncate text-xs text-[#A8A399]">
                      {channel.value}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Rule */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F5F1E8]/12 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#A8A399]">
            © 2026 {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}). Your On-Demand
            Creative Partner.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#A8A399] transition-colors hover:text-[#F5F1E8]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
